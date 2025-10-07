"""
Data models for GSRTC bus routes and related information
"""

from dataclasses import dataclass, field
from typing import List, Dict, Optional, Union
from datetime import datetime
import json


@dataclass
class BusStop:
    """Individual bus stop information"""
    stop_name: str
    scheduled_time: Optional[str] = None
    distance_km: Optional[float] = None
    
    def to_dict(self):
        return {
            "stop_name": self.stop_name,
            "scheduled_time": self.scheduled_time,
            "distance_km": self.distance_km
        }


@dataclass
class Fare:
    """Fare information"""
    amount: Union[int, float]
    currency: str = "INR"
    
    def to_dict(self):
        return {
            "amount": self.amount,
            "currency": self.currency
        }


@dataclass
class LiveLocation:
    """Live GPS location data for a bus"""
    route_id: str
    latitude: float
    longitude: float
    speed_kmph: Optional[float] = None
    heading_deg: Optional[float] = None
    last_location_timestamp: Optional[str] = None
    
    def to_dict(self):
        return {
            "route_id": self.route_id,
            "latitude": self.latitude,
            "longitude": self.longitude,
            "speed_kmph": self.speed_kmph,
            "heading_deg": self.heading_deg,
            "last_location_timestamp": self.last_location_timestamp
        }


@dataclass
class BusRoute:
    """Complete bus route information"""
    # Required fields
    provider: str  # "GSRTC"
    state: str  # "Gujarat"
    route_id: str  # Generated canonical ID
    from_stop: str
    to_stop: str
    
    # Optional core fields
    service_no: Optional[str] = None
    operator_code: Optional[str] = None
    origin_depot: Optional[str] = None
    departure_time: Optional[str] = None  # ISO 8601 local time
    arrival_time: Optional[str] = None    # ISO 8601 local time
    duration_minutes: Optional[int] = None
    
    # Stop information
    stops: List[Union[BusStop, Dict]] = field(default_factory=list)
    
    # Fare information
    fare: Union[Fare, Dict] = field(default_factory=dict)
    
    # Availability and booking
    seat_availability: str = "unknown"  # "available", "few", "full", "unknown"
    bus_type: Optional[str] = None  # "AC_SEATER", "NON_AC_SLEEPER", "VOLVO", etc.
    booking_url: Optional[str] = None
    
    # Metadata
    last_scraped: Optional[str] = None
    raw_html: Optional[str] = None
    raw_json: Optional[str] = None
    
    # Live location (if available)
    live_location: Optional[LiveLocation] = None
    
    def __post_init__(self):
        """Process fields after initialization"""
        # Ensure stops are BusStop objects
        if isinstance(self.stops, list):
            processed_stops = []
            for stop in self.stops:
                if isinstance(stop, dict):
                    processed_stops.append(BusStop(**stop))
                elif isinstance(stop, BusStop):
                    processed_stops.append(stop)
            self.stops = processed_stops
        
        # Ensure fare is Fare object
        if isinstance(self.fare, dict) and self.fare:
            if 'amount' in self.fare:
                self.fare = Fare(**self.fare)
        
        # Set last_scraped if not provided
        if not self.last_scraped:
            self.last_scraped = datetime.now().isoformat()
    
    def is_somnath_route(self) -> bool:
        """Check if this route is related to Somnath"""
        somnath_keywords = ['somnath', 'somanath', 'somnath temple', 'veraval']
        
        # Check from_stop and to_stop
        from_lower = self.from_stop.lower() if self.from_stop else ""
        to_lower = self.to_stop.lower() if self.to_stop else ""
        
        for keyword in somnath_keywords:
            if keyword in from_lower or keyword in to_lower:
                return True
        
        # Check intermediate stops
        for stop in self.stops:
            stop_name = stop.stop_name.lower() if isinstance(stop, BusStop) else stop.get('stop_name', '').lower()
            for keyword in somnath_keywords:
                if keyword in stop_name:
                    return True
        
        return False
    
    def get_next_departure_minutes(self) -> Optional[int]:
        """Get minutes until next departure (if departure_time is today)"""
        if not self.departure_time:
            return None
        
        try:
            # Parse departure time (assuming format like "08:30" or ISO format)
            if 'T' in self.departure_time:
                departure_dt = datetime.fromisoformat(self.departure_time)
            else:
                # Assume time format like "08:30"
                today = datetime.now().date()
                time_parts = self.departure_time.split(':')
                departure_dt = datetime.combine(
                    today, 
                    datetime.min.time().replace(
                        hour=int(time_parts[0]), 
                        minute=int(time_parts[1]) if len(time_parts) > 1 else 0
                    )
                )
            
            now = datetime.now()
            if departure_dt > now:
                return int((departure_dt - now).total_seconds() / 60)
            else:
                return None
        except Exception:
            return None
    
    def to_dict(self):
        """Convert to dictionary for JSON serialization"""
        result = {
            "provider": self.provider,
            "state": self.state,
            "route_id": self.route_id,
            "service_no": self.service_no,
            "operator_code": self.operator_code,
            "from_stop": self.from_stop,
            "to_stop": self.to_stop,
            "origin_depot": self.origin_depot,
            "departure_time": self.departure_time,
            "arrival_time": self.arrival_time,
            "duration_minutes": self.duration_minutes,
            "stops": [stop.to_dict() if isinstance(stop, BusStop) else stop for stop in self.stops],
            "fare": self.fare.to_dict() if isinstance(self.fare, Fare) else self.fare,
            "seat_availability": self.seat_availability,
            "bus_type": self.bus_type,
            "booking_url": self.booking_url,
            "last_scraped": self.last_scraped
        }
        
        if self.live_location:
            result["live_location"] = self.live_location.to_dict()
        
        return result
    
    @classmethod
    def from_dict(cls, data: Dict):
        """Create BusRoute from dictionary"""
        # Handle stops
        stops = []
        for stop_data in data.get('stops', []):
            if isinstance(stop_data, dict):
                stops.append(BusStop(**stop_data))
            else:
                stops.append(stop_data)
        
        # Handle fare
        fare_data = data.get('fare', {})
        if isinstance(fare_data, dict) and fare_data:
            fare = Fare(**fare_data)
        else:
            fare = fare_data
        
        # Handle live location
        live_location = None
        if data.get('live_location'):
            live_location = LiveLocation(**data['live_location'])
        
        return cls(
            provider=data.get('provider', 'GSRTC'),
            state=data.get('state', 'Gujarat'),
            route_id=data['route_id'],
            service_no=data.get('service_no'),
            operator_code=data.get('operator_code'),
            from_stop=data['from_stop'],
            to_stop=data['to_stop'],
            origin_depot=data.get('origin_depot'),
            departure_time=data.get('departure_time'),
            arrival_time=data.get('arrival_time'),
            duration_minutes=data.get('duration_minutes'),
            stops=stops,
            fare=fare,
            seat_availability=data.get('seat_availability', 'unknown'),
            bus_type=data.get('bus_type'),
            booking_url=data.get('booking_url'),
            last_scraped=data.get('last_scraped'),
            raw_html=data.get('raw_html'),
            raw_json=data.get('raw_json'),
            live_location=live_location
        )


@dataclass 
class ScrapeMetrics:
    """Metrics for monitoring scraping performance"""
    total_routes_scraped: int = 0
    somnath_routes_found: int = 0
    successful_requests: int = 0
    failed_requests: int = 0
    average_response_time: float = 0.0
    last_successful_scrape: Optional[str] = None
    errors_4xx: int = 0
    errors_5xx: int = 0
    
    def to_dict(self):
        return {
            "total_routes_scraped": self.total_routes_scraped,
            "somnath_routes_found": self.somnath_routes_found,
            "successful_requests": self.successful_requests,
            "failed_requests": self.failed_requests,
            "average_response_time": self.average_response_time,
            "last_successful_scrape": self.last_successful_scrape,
            "errors_4xx": self.errors_4xx,
            "errors_5xx": self.errors_5xx
        }


@dataclass
class PilgrimDashboardPanel:
    """Data structure for Pilgrim Dashboard integration"""
    route_id: str
    from_stop: str
    to_stop: str
    next_departure_iso: Optional[str]
    minutes_to_departure: Optional[int]
    live_eta_minutes: Optional[int]  # If GPS tracking available
    seats_available: str
    bus_type: str
    fare_amount: Optional[float]
    booking_url: Optional[str]
    
    def to_dict(self):
        return {
            "route_id": self.route_id,
            "from_stop": self.from_stop,
            "to_stop": self.to_stop,
            "next_departure_iso": self.next_departure_iso,
            "minutes_to_departure": self.minutes_to_departure,
            "live_eta_minutes": self.live_eta_minutes,
            "seats_available": self.seats_available,
            "bus_type": self.bus_type,
            "fare_amount": self.fare_amount,
            "booking_url": self.booking_url
        }