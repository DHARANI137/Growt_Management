"""
Database CRUD operations for GSRTC bus data
"""

from sqlalchemy import create_engine, and_, or_, desc, func
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from typing import List, Tuple, Optional, Dict, Any
from datetime import datetime, timedelta
import re
from loguru import logger

from scraper.config import Config
from scraper.models import BusRoute, LiveLocation, ScrapeMetrics
from .models import Base, BusRouteDB, LiveLocationDB, ScrapeMetricsDB, ScrapeLogDB


class DatabaseManager:
    """Manage database operations for GSRTC data"""
    
    def __init__(self):
        # Convert PostgreSQL URL to async version
        async_db_url = Config.DATABASE_URL.replace('postgresql://', 'postgresql+asyncpg://')
        
        self.engine = create_async_engine(
            async_db_url,
            echo=False,  # Set to True for SQL debugging
            pool_size=10,
            max_overflow=20
        )
        
        self.async_session = async_sessionmaker(
            self.engine,
            class_=AsyncSession,
            expire_on_commit=False
        )
        
        self.somnath_keywords = [
            'somnath', 'somanath', 'somnath temple', 
            'veraval', 'somnath (veraval)'
        ]
    
    async def initialize(self):
        """Initialize database tables"""
        async with self.engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        logger.info("Database initialized successfully")
    
    async def close(self):
        """Close database connections"""
        await self.engine.dispose()
        logger.info("Database connections closed")
    
    def _is_somnath_related(self, from_stop: str, to_stop: str, stops: List = None) -> bool:
        """Check if route is related to Somnath"""
        text_to_check = f"{from_stop} {to_stop}".lower()
        
        # Check stops if provided
        if stops:
            for stop in stops:
                if isinstance(stop, dict):
                    text_to_check += f" {stop.get('stop_name', '')}"
                else:
                    text_to_check += f" {stop}"
        
        # Check for Somnath keywords
        for keyword in self.somnath_keywords:
            if keyword in text_to_check:
                return True
        
        return False
    
    async def save_routes(self, routes: List[BusRoute]) -> int:
        """Save bus routes to database"""
        saved_count = 0
        
        async with self.async_session() as session:
            try:
                for route in routes:
                    # Check if route already exists
                    existing = await session.get(BusRouteDB, {'route_id': route.route_id})
                    
                    if existing:
                        # Update existing route
                        existing.service_no = route.service_no
                        existing.from_stop = route.from_stop
                        existing.to_stop = route.to_stop
                        existing.departure_time = route.departure_time
                        existing.arrival_time = route.arrival_time
                        existing.duration_minutes = route.duration_minutes
                        existing.stops = [stop.to_dict() if hasattr(stop, 'to_dict') else stop for stop in route.stops]
                        existing.fare = route.fare.to_dict() if hasattr(route.fare, 'to_dict') else route.fare
                        existing.seat_availability = route.seat_availability
                        existing.bus_type = route.bus_type
                        existing.booking_url = route.booking_url
                        existing.last_scraped = datetime.now()
                        existing.is_somnath_route = self._is_somnath_related(
                            route.from_stop, route.to_stop, route.stops
                        )
                        existing.updated_at = datetime.now()
                    else:
                        # Create new route
                        db_route = BusRouteDB(
                            provider=route.provider,
                            state=route.state,
                            route_id=route.route_id,
                            service_no=route.service_no,
                            operator_code=route.operator_code,
                            from_stop=route.from_stop,
                            to_stop=route.to_stop,
                            origin_depot=route.origin_depot,
                            departure_time=route.departure_time,
                            arrival_time=route.arrival_time,
                            duration_minutes=route.duration_minutes,
                            stops=[stop.to_dict() if hasattr(stop, 'to_dict') else stop for stop in route.stops],
                            fare=route.fare.to_dict() if hasattr(route.fare, 'to_dict') else route.fare,
                            seat_availability=route.seat_availability,
                            bus_type=route.bus_type,
                            booking_url=route.booking_url,
                            raw_html=route.raw_html,
                            raw_json=route.raw_json,
                            is_somnath_route=self._is_somnath_related(
                                route.from_stop, route.to_stop, route.stops
                            )
                        )
                        session.add(db_route)
                    
                    saved_count += 1
                
                await session.commit()
                logger.info(f"Saved {saved_count} routes to database")
                
            except Exception as e:
                await session.rollback()
                logger.error(f"Error saving routes: {e}")
                raise
        
        return saved_count
    
    async def get_routes(
        self,
        state: Optional[str] = None,
        from_stop: Optional[str] = None,
        to_stop: Optional[str] = None,
        date: Optional[str] = None,
        page: int = 1,
        limit: int = 50
    ) -> Tuple[List[BusRoute], int]:
        """Get routes with filtering and pagination"""
        async with self.async_session() as session:
            query = session.query(BusRouteDB)
            
            # Apply filters
            if state:
                query = query.filter(BusRouteDB.state.ilike(f"%{state}%"))
            
            if from_stop:
                query = query.filter(BusRouteDB.from_stop.ilike(f"%{from_stop}%"))
            
            if to_stop:
                query = query.filter(BusRouteDB.to_stop.ilike(f"%{to_stop}%"))
            
            if date:
                # Filter by departure date (assuming departure_time contains date)
                query = query.filter(BusRouteDB.departure_time.contains(date))
            
            # Get total count
            total_count = await query.count()
            
            # Apply pagination
            offset = (page - 1) * limit
            db_routes = await query.order_by(BusRouteDB.departure_time).offset(offset).limit(limit).all()
            
            # Convert to BusRoute objects
            routes = []
            for db_route in db_routes:
                route = self._db_route_to_model(db_route)
                routes.append(route)
            
            return routes, total_count
    
    async def get_route_by_id(self, route_id: str) -> Optional[BusRoute]:
        """Get a specific route by ID"""
        async with self.async_session() as session:
            db_route = await session.get(BusRouteDB, {'route_id': route_id})
            if db_route:
                return self._db_route_to_model(db_route)
            return None
    
    async def get_somnath_routes(self, page: int = 1, limit: int = 50) -> Tuple[List[BusRoute], int]:
        """Get all Somnath-related routes"""
        async with self.async_session() as session:
            query = session.query(BusRouteDB).filter(BusRouteDB.is_somnath_route == True)
            
            # Get total count
            total_count = await query.count()
            
            # Apply pagination
            offset = (page - 1) * limit
            db_routes = await query.order_by(BusRouteDB.departure_time).offset(offset).limit(limit).all()
            
            # Convert to BusRoute objects
            routes = [self._db_route_to_model(db_route) for db_route in db_routes]
            
            return routes, total_count
    
    async def get_upcoming_somnath_departures(self, limit: int = 3) -> List[BusRoute]:
        """Get upcoming departures from Somnath (next few departures)"""
        async with self.async_session() as session:
            # This is a simplified version - in reality, you'd need more complex time filtering
            query = session.query(BusRouteDB).filter(
                and_(
                    BusRouteDB.is_somnath_route == True,
                    or_(
                        BusRouteDB.from_stop.ilike("%somnath%"),
                        BusRouteDB.from_stop.ilike("%veraval%")
                    )
                )
            ).order_by(BusRouteDB.departure_time).limit(limit)
            
            db_routes = await query.all()
            return [self._db_route_to_model(db_route) for db_route in db_routes]
    
    async def save_live_location(self, live_location: LiveLocation) -> bool:
        """Save live GPS location data"""
        async with self.async_session() as session:
            try:
                db_location = LiveLocationDB(
                    route_id=live_location.route_id,
                    latitude=live_location.latitude,
                    longitude=live_location.longitude,
                    speed_kmph=live_location.speed_kmph,
                    heading_deg=live_location.heading_deg,
                    location_timestamp=datetime.fromisoformat(live_location.last_location_timestamp) 
                        if live_location.last_location_timestamp else datetime.now()
                )
                
                session.add(db_location)
                await session.commit()
                return True
                
            except Exception as e:
                await session.rollback()
                logger.error(f"Error saving live location: {e}")
                return False
    
    async def get_live_location(self, route_id: str) -> Optional[LiveLocation]:
        """Get latest live location for a route"""
        async with self.async_session() as session:
            db_location = await session.query(LiveLocationDB).filter(
                LiveLocationDB.route_id == route_id
            ).order_by(desc(LiveLocationDB.location_timestamp)).first()
            
            if db_location:
                return LiveLocation(
                    route_id=db_location.route_id,
                    latitude=db_location.latitude,
                    longitude=db_location.longitude,
                    speed_kmph=db_location.speed_kmph,
                    heading_deg=db_location.heading_deg,
                    last_location_timestamp=db_location.location_timestamp.isoformat()
                )
            return None
    
    async def get_all_live_locations(self) -> List[LiveLocation]:
        """Get all recent live locations"""
        async with self.async_session() as session:
            # Get most recent location for each route
            subquery = session.query(
                LiveLocationDB.route_id,
                func.max(LiveLocationDB.location_timestamp).label('max_time')
            ).group_by(LiveLocationDB.route_id).subquery()
            
            db_locations = await session.query(LiveLocationDB).join(
                subquery,
                and_(
                    LiveLocationDB.route_id == subquery.c.route_id,
                    LiveLocationDB.location_timestamp == subquery.c.max_time
                )
            ).all()
            
            locations = []
            for db_location in db_locations:
                location = LiveLocation(
                    route_id=db_location.route_id,
                    latitude=db_location.latitude,
                    longitude=db_location.longitude,
                    speed_kmph=db_location.speed_kmph,
                    heading_deg=db_location.heading_deg,
                    last_location_timestamp=db_location.location_timestamp.isoformat()
                )
                locations.append(location)
            
            return locations
    
    async def get_recent_somnath_updates(self, minutes: int = 5) -> List[BusRoute]:
        """Get Somnath routes updated in the last N minutes"""
        cutoff_time = datetime.now() - timedelta(minutes=minutes)
        
        async with self.async_session() as session:
            db_routes = await session.query(BusRouteDB).filter(
                and_(
                    BusRouteDB.is_somnath_route == True,
                    BusRouteDB.last_scraped >= cutoff_time
                )
            ).all()
            
            return [self._db_route_to_model(db_route) for db_route in db_routes]
    
    async def save_scrape_metrics(self, metrics: ScrapeMetrics) -> bool:
        """Save scraping performance metrics"""
        async with self.async_session() as session:
            try:
                db_metrics = ScrapeMetricsDB(
                    total_routes_scraped=metrics.total_routes_scraped,
                    somnath_routes_found=metrics.somnath_routes_found,
                    successful_requests=metrics.successful_requests,
                    failed_requests=metrics.failed_requests,
                    average_response_time=metrics.average_response_time,
                    errors_4xx=metrics.errors_4xx,
                    errors_5xx=metrics.errors_5xx,
                    last_successful_scrape=datetime.fromisoformat(metrics.last_successful_scrape) 
                        if metrics.last_successful_scrape else None
                )
                
                session.add(db_metrics)
                await session.commit()
                return True
                
            except Exception as e:
                await session.rollback()
                logger.error(f"Error saving metrics: {e}")
                return False
    
    async def get_scrape_metrics(self) -> Optional[ScrapeMetrics]:
        """Get latest scraping metrics"""
        async with self.async_session() as session:
            db_metrics = await session.query(ScrapeMetricsDB).order_by(
                desc(ScrapeMetricsDB.metric_date)
            ).first()
            
            if db_metrics:
                return ScrapeMetrics(
                    total_routes_scraped=db_metrics.total_routes_scraped,
                    somnath_routes_found=db_metrics.somnath_routes_found,
                    successful_requests=db_metrics.successful_requests,
                    failed_requests=db_metrics.failed_requests,
                    average_response_time=db_metrics.average_response_time,
                    errors_4xx=db_metrics.errors_4xx,
                    errors_5xx=db_metrics.errors_5xx,
                    last_successful_scrape=db_metrics.last_successful_scrape.isoformat() 
                        if db_metrics.last_successful_scrape else None
                )
            return None
    
    def _db_route_to_model(self, db_route: BusRouteDB) -> BusRoute:
        """Convert database model to BusRoute"""
        return BusRoute(
            provider=db_route.provider,
            state=db_route.state,
            route_id=db_route.route_id,
            service_no=db_route.service_no,
            operator_code=db_route.operator_code,
            from_stop=db_route.from_stop,
            to_stop=db_route.to_stop,
            origin_depot=db_route.origin_depot,
            departure_time=db_route.departure_time,
            arrival_time=db_route.arrival_time,
            duration_minutes=db_route.duration_minutes,
            stops=db_route.stops or [],
            fare=db_route.fare or {},
            seat_availability=db_route.seat_availability,
            bus_type=db_route.bus_type,
            booking_url=db_route.booking_url,
            last_scraped=db_route.last_scraped.isoformat() if db_route.last_scraped else None,
            raw_html=db_route.raw_html,
            raw_json=db_route.raw_json
        )