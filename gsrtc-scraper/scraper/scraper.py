"""
GSRTC Bus Schedule Scraper
Main scraping engine with rate limiting and ethical constraints
"""

import asyncio
import time
from datetime import datetime, timedelta
from typing import List, Dict, Optional, Union
import httpx
from bs4 import BeautifulSoup
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
from loguru import logger
import json
import os
from dataclasses import dataclass, asdict
from urllib.parse import urljoin, urlparse
import re

from .config import Config
from .models import BusRoute, LiveLocation
from .rate_limiter import RateLimiter


@dataclass
class ScrapeResult:
    """Result of a scraping operation"""
    success: bool
    data: List[BusRoute]
    errors: List[str]
    scraped_at: datetime
    source_url: str
    method_used: str  # 'xhr', 'html', 'selenium'


class GSRTCScraper:
    """
    Main GSRTC scraper with ethical constraints and multiple strategies
    """
    
    def __init__(self, config: Config):
        self.config = config
        self.rate_limiter = RateLimiter(config.SCRAPER_RATE_LIMIT)
        self.session = httpx.AsyncClient(
            headers={
                'User-Agent': config.SCRAPER_USER_AGENT,
                'Accept': 'application/json, text/html, */*',
                'Accept-Language': 'en-US,en;q=0.9,hi;q=0.8',
                'Accept-Encoding': 'gzip, deflate, br',
                'Connection': 'keep-alive',
                'Upgrade-Insecure-Requests': '1'
            },
            timeout=config.SCRAPER_TIMEOUT
        )
        self.driver = None
        
        # Discovered endpoints (will be populated during exploration)
        self.endpoints = {
            'route_search': None,
            'timetable': None,
            'live_tracking': None,
            'booking_api': None
        }
        
        logger.info(f"GSRTC Scraper initialized with User-Agent: {config.SCRAPER_USER_AGENT}")
    
    async def __aenter__(self):
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        await self.cleanup()
    
    async def cleanup(self):
        """Clean up resources"""
        if self.session:
            await self.session.aclose()
        if self.driver:
            self.driver.quit()
    
    def setup_selenium_driver(self) -> webdriver.Chrome:
        """Setup headless Chrome driver for JavaScript-heavy pages"""
        if self.driver:
            return self.driver
            
        options = Options()
        options.add_argument('--headless')
        options.add_argument('--no-sandbox')
        options.add_argument('--disable-dev-shm-usage')
        options.add_argument('--disable-gpu')
        options.add_argument('--disable-images')
        options.add_argument('--disable-javascript')  # Enable only when needed
        options.add_argument(f'--user-agent={self.config.SCRAPER_USER_AGENT}')
        
        service = Service(ChromeDriverManager().install())
        self.driver = webdriver.Chrome(service=service, options=options)
        self.driver.set_page_load_timeout(self.config.PAGE_LOAD_TIMEOUT)
        
        return self.driver
    
    async def discover_endpoints(self) -> Dict[str, str]:
        """
        Discover available endpoints by exploring the site structure
        This is the first step - understand what's available
        """
        logger.info("Starting endpoint discovery...")
        
        endpoints_found = {}
        
        try:
            # Check main site
            await self.rate_limiter.wait()
            response = await self.session.get(self.config.GSRTC_BASE_URL)
            
            if response.status_code == 200:
                soup = BeautifulSoup(response.text, 'html.parser')
                
                # Look for booking/search forms
                forms = soup.find_all('form')
                for form in forms:
                    action = form.get('action', '')
                    if 'search' in action.lower() or 'book' in action.lower():
                        endpoints_found['booking_form'] = urljoin(self.config.GSRTC_BASE_URL, action)
                
                # Look for API endpoints in JavaScript
                scripts = soup.find_all('script')
                for script in scripts:
                    if script.string:
                        # Look for API URLs in JavaScript
                        api_matches = re.findall(r'[\'\"](/api/[^\'\"]*)[\'\"]', script.string)
                        for match in api_matches:
                            endpoints_found['api_endpoint'] = urljoin(self.config.GSRTC_BASE_URL, match)
                
                # Look for mobile app links (might reveal API structure)
                mobile_links = soup.find_all('a', href=re.compile(r'mobile|app'))
                for link in mobile_links:
                    href = link.get('href', '')
                    if 'api' in href or 'mobile' in href:
                        endpoints_found['mobile_api'] = href
        
        except Exception as e:
            logger.error(f"Error during endpoint discovery: {e}")
        
        # Try common GSRTC patterns
        common_endpoints = [
            '/OPRSWeb/guest/home.do',
            '/OPRSWeb/booking/getAvailableBuses.do',
            '/mobile/api/routes',
            '/api/v1/schedules',
            '/services/busSchedule'
        ]
        
        for endpoint in common_endpoints:
            try:
                await self.rate_limiter.wait()
                url = urljoin(self.config.GSRTC_BASE_URL, endpoint)
                response = await self.session.get(url)
                if response.status_code == 200:
                    endpoints_found[f'endpoint_{endpoint.split("/")[-1]}'] = url
            except Exception as e:
                logger.debug(f"Endpoint {endpoint} not accessible: {e}")
        
        self.endpoints.update(endpoints_found)
        logger.info(f"Discovered endpoints: {list(endpoints_found.keys())}")
        
        return endpoints_found
    
    async def scrape_route_data(self, from_city: str, to_city: str, date: Optional[str] = None) -> ScrapeResult:
        """
        Scrape route data between two cities
        Uses multiple strategies: XHR > HTML > Selenium
        """
        logger.info(f"Scraping routes from {from_city} to {to_city}")
        
        if not date:
            date = datetime.now().strftime('%Y-%m-%d')
        
        # Strategy 1: Try XHR/API endpoints first
        result = await self._try_xhr_scraping(from_city, to_city, date)
        if result.success:
            return result
        
        # Strategy 2: Try HTML form submission
        result = await self._try_html_scraping(from_city, to_city, date)
        if result.success:
            return result
        
        # Strategy 3: Use Selenium for JavaScript-heavy pages
        result = await self._try_selenium_scraping(from_city, to_city, date)
        return result
    
    async def _try_xhr_scraping(self, from_city: str, to_city: str, date: str) -> ScrapeResult:
        """Try to scrape using XHR/API endpoints"""
        routes = []
        errors = []
        
        # Try different API patterns
        api_patterns = [
            f"/OPRSWeb/booking/getAvailableBuses.do?fromStation={from_city}&toStation={to_city}&journeyDate={date}",
            f"/mobile/api/search?from={from_city}&to={to_city}&date={date}",
            f"/api/routes?origin={from_city}&destination={to_city}&travel_date={date}"
        ]
        
        for pattern in api_patterns:
            try:
                await self.rate_limiter.wait()
                url = urljoin(self.config.GSRTC_BASE_URL, pattern)
                
                response = await self.session.get(url)
                if response.status_code == 200:
                    try:
                        data = response.json()
                        if isinstance(data, dict) and ('buses' in data or 'routes' in data):
                            routes.extend(self._parse_json_routes(data, url))
                            logger.success(f"Successfully scraped via XHR: {url}")
                            break
                    except json.JSONDecodeError:
                        # Not JSON, try next pattern
                        continue
                        
            except Exception as e:
                errors.append(f"XHR scraping failed for {pattern}: {str(e)}")
        
        return ScrapeResult(
            success=len(routes) > 0,
            data=routes,
            errors=errors,
            scraped_at=datetime.now(),
            source_url=url if routes else "",
            method_used="xhr"
        )
    
    async def _try_html_scraping(self, from_city: str, to_city: str, date: str) -> ScrapeResult:
        """Try to scrape using HTML form submission and parsing"""
        routes = []
        errors = []
        url = ""
        
        try:
            # First, get the search form
            await self.rate_limiter.wait()
            url = self.config.GSRTC_BASE_URL
            response = await self.session.get(url)
            
            if response.status_code != 200:
                errors.append(f"Failed to load search page: {response.status_code}")
                return ScrapeResult(False, [], errors, datetime.now(), url, "html")
            
            soup = BeautifulSoup(response.text, 'html.parser')
            
            # Look for search form
            search_form = soup.find('form', {'id': re.compile('search|booking', re.I)})
            if not search_form:
                search_form = soup.find('form')
            
            if search_form:
                # Extract form data
                form_data = {}
                for input_tag in search_form.find_all(['input', 'select']):
                    name = input_tag.get('name')
                    if name:
                        if 'from' in name.lower() or 'origin' in name.lower():
                            form_data[name] = from_city
                        elif 'to' in name.lower() or 'destination' in name.lower():
                            form_data[name] = to_city
                        elif 'date' in name.lower() or 'journey' in name.lower():
                            form_data[name] = date
                        else:
                            form_data[name] = input_tag.get('value', '')
                
                # Submit form
                action = search_form.get('action', '')
                method = search_form.get('method', 'POST').upper()
                
                if action:
                    form_url = urljoin(url, action)
                    await self.rate_limiter.wait()
                    
                    if method == 'POST':
                        response = await self.session.post(form_url, data=form_data)
                    else:
                        response = await self.session.get(form_url, params=form_data)
                    
                    if response.status_code == 200:
                        routes.extend(self._parse_html_routes(response.text, form_url))
                        logger.success(f"Successfully scraped via HTML: {form_url}")
        
        except Exception as e:
            errors.append(f"HTML scraping failed: {str(e)}")
        
        return ScrapeResult(
            success=len(routes) > 0,
            data=routes,
            errors=errors,
            scraped_at=datetime.now(),
            source_url=url,
            method_used="html"
        )
    
    async def _try_selenium_scraping(self, from_city: str, to_city: str, date: str) -> ScrapeResult:
        """Try to scrape using Selenium for JavaScript-heavy pages"""
        routes = []
        errors = []
        url = ""
        
        try:
            driver = self.setup_selenium_driver()
            
            # Load the main page
            url = self.config.GSRTC_BASE_URL
            driver.get(url)
            
            # Wait for page to load
            time.sleep(5)
            
            # Try to fill search form
            from_input = None
            to_input = None
            date_input = None
            
            # Look for input fields
            possible_from = ['from', 'origin', 'source', 'fromCity']
            possible_to = ['to', 'destination', 'dest', 'toCity']
            possible_date = ['date', 'journey', 'travel', 'departDate']
            
            for field_name in possible_from:
                try:
                    from_input = driver.find_element('name', field_name)
                    break
                except:
                    continue
            
            for field_name in possible_to:
                try:
                    to_input = driver.find_element('name', field_name)
                    break
                except:
                    continue
            
            for field_name in possible_date:
                try:
                    date_input = driver.find_element('name', field_name)
                    break
                except:
                    continue
            
            # Fill form if found
            if from_input and to_input:
                from_input.clear()
                from_input.send_keys(from_city)
                
                to_input.clear()
                to_input.send_keys(to_city)
                
                if date_input:
                    date_input.clear()
                    date_input.send_keys(date)
                
                # Submit form
                submit_button = driver.find_element('css selector', 'input[type=\"submit\"], button[type=\"submit\"], .search-btn')
                submit_button.click()
                
                # Wait for results
                time.sleep(10)
                
                # Parse results
                page_source = driver.page_source
                routes.extend(self._parse_html_routes(page_source, driver.current_url))
                
                logger.success(f"Successfully scraped via Selenium: {driver.current_url}")
        
        except Exception as e:
            errors.append(f"Selenium scraping failed: {str(e)}")
        
        return ScrapeResult(
            success=len(routes) > 0,
            data=routes,
            errors=errors,
            scraped_at=datetime.now(),
            source_url=url,
            method_used="selenium"
        )
    
    def _parse_json_routes(self, data: Dict, source_url: str) -> List[BusRoute]:
        """Parse routes from JSON API response"""
        routes = []
        
        # Handle different JSON structures
        buses_data = data.get('buses', data.get('routes', data.get('services', [])))
        
        for bus_data in buses_data:
            try:
                route = BusRoute(
                    provider="GSRTC",
                    state="Gujarat",
                    route_id=f"gsrtc-{bus_data.get('id', hash(str(bus_data)))}",
                    service_no=bus_data.get('serviceNo', bus_data.get('busNumber', '')),
                    operator_code=bus_data.get('operatorCode', 'GSRTC'),
                    from_stop=bus_data.get('fromStation', bus_data.get('origin', '')),
                    to_stop=bus_data.get('toStation', bus_data.get('destination', '')),
                    origin_depot=bus_data.get('depot', ''),
                    departure_time=bus_data.get('departureTime', ''),
                    arrival_time=bus_data.get('arrivalTime', ''),
                    duration_minutes=bus_data.get('duration', 0),
                    stops=bus_data.get('stops', []),
                    fare=bus_data.get('fare', {}),
                    seat_availability=bus_data.get('seatAvailability', 'unknown'),
                    bus_type=bus_data.get('busType', 'Regular'),
                    booking_url=bus_data.get('bookingUrl', ''),
                    last_scraped=datetime.now().isoformat(),
                    raw_json=json.dumps(bus_data)
                )
                routes.append(route)
            except Exception as e:
                logger.warning(f"Failed to parse route data: {e}")
                continue
        
        return routes
    
    def _parse_html_routes(self, html_content: str, source_url: str) -> List[BusRoute]:
        """Parse routes from HTML content"""
        routes = []
        soup = BeautifulSoup(html_content, 'html.parser')
        
        # Look for common table/list patterns
        route_containers = soup.find_all(['tr', 'div', 'li'], class_=re.compile('route|bus|service', re.I))
        
        for container in route_containers:
            try:
                # Extract route information from HTML structure
                # This is a generic parser - would need to be customized for GSRTC's specific HTML structure
                
                service_no = self._extract_text(container, ['service', 'bus', 'number'])
                from_stop = self._extract_text(container, ['from', 'origin', 'source'])
                to_stop = self._extract_text(container, ['to', 'destination', 'dest'])
                departure = self._extract_text(container, ['departure', 'depart', 'start'])
                arrival = self._extract_text(container, ['arrival', 'arrive', 'reach'])
                fare = self._extract_text(container, ['fare', 'price', 'cost'])
                
                if from_stop and to_stop and (departure or arrival):
                    route = BusRoute(
                        provider="GSRTC",
                        state="Gujarat",
                        route_id=f"gsrtc-html-{hash(container.get_text())}",
                        service_no=service_no,
                        operator_code="GSRTC",
                        from_stop=from_stop,
                        to_stop=to_stop,
                        departure_time=departure,
                        arrival_time=arrival,
                        fare={'amount': fare, 'currency': 'INR'} if fare else {},
                        last_scraped=datetime.now().isoformat(),
                        raw_html=str(container)
                    )
                    routes.append(route)
            
            except Exception as e:
                logger.debug(f"Failed to parse HTML route: {e}")
                continue
        
        return routes
    
    def _extract_text(self, container, keywords: List[str]) -> str:
        """Extract text from HTML container based on keywords"""
        for keyword in keywords:
            # Look for elements with matching class/id
            element = container.find(attrs={'class': re.compile(keyword, re.I)})
            if not element:
                element = container.find(attrs={'id': re.compile(keyword, re.I)})
            if element:
                return element.get_text(strip=True)
        
        return ""
    
    async def get_somnath_routes(self) -> List[BusRoute]:
        """Get all routes related to Somnath"""
        logger.info("Fetching all Somnath-related routes...")
        
        all_routes = []
        
        # Search for routes TO Somnath
        somnath_variations = ['Somnath', 'Somanath', 'Somnath Temple', 'Veraval']
        major_cities = ['Ahmedabad', 'Surat', 'Rajkot', 'Vadodara', 'Junagadh', 'Dwarka', 'Gandhinagar']
        
        # Routes TO Somnath
        for city in major_cities:
            for somnath_name in somnath_variations:
                try:
                    result = await self.scrape_route_data(city, somnath_name)
                    if result.success:
                        all_routes.extend(result.data)
                except Exception as e:
                    logger.error(f"Error scraping {city} -> {somnath_name}: {e}")
        
        # Routes FROM Somnath
        for city in major_cities:
            for somnath_name in somnath_variations:
                try:
                    result = await self.scrape_route_data(somnath_name, city)
                    if result.success:
                        all_routes.extend(result.data)
                except Exception as e:
                    logger.error(f"Error scraping {somnath_name} -> {city}: {e}")
        
        # Deduplicate routes
        unique_routes = []
        seen_routes = set()
        
        for route in all_routes:
            route_key = f"{route.from_stop}-{route.to_stop}-{route.departure_time}"
            if route_key not in seen_routes:
                seen_routes.add(route_key)
                unique_routes.append(route)
        
        logger.success(f"Found {len(unique_routes)} unique Somnath routes")
        return unique_routes
    
    async def save_sample_data(self, routes: List[BusRoute], filename: str):
        """Save scraped data as sample for testing"""
        os.makedirs('samples', exist_ok=True)
        
        # Save as JSON
        json_data = [asdict(route) for route in routes]
        with open(f'samples/{filename}.json', 'w') as f:
            json.dump(json_data, f, indent=2, default=str)
        
        logger.info(f"Saved {len(routes)} routes to samples/{filename}.json")