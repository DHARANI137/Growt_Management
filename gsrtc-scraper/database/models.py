"""
Database models for GSRTC Bus Schedule Scraper
SQLAlchemy ORM models with SQLite support
"""

import os
from datetime import datetime
from typing import Optional, Dict, Any
from sqlalchemy import Column, Integer, String, DateTime, Float, Text, Boolean, JSON, Index, create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.sql import func

# Database configuration
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./gsrtc.db")

# Create engine with SQLite-specific settings
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {},
    echo=False
)

# Create session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for all models
Base = declarative_base()


class BusRoute(Base):
    """Main table for bus routes and schedules"""
    __tablename__ = "bus_routes"

    id = Column(Integer, primary_key=True, index=True)
    route_id = Column(String(100), unique=True, index=True, nullable=False)
    provider = Column(String(50), default="GSRTC", nullable=False)
    state = Column(String(50), default="Gujarat", nullable=False)
    service_no = Column(String(50), nullable=True)
    operator_code = Column(String(50), nullable=True)
    
    # Route details
    from_stop = Column(String(200), nullable=False, index=True)
    to_stop = Column(String(200), nullable=False, index=True)
    origin_depot = Column(String(200), nullable=True)
    
    # Timing
    departure_time = Column(DateTime, nullable=False)
    arrival_time = Column(DateTime, nullable=False)
    duration_minutes = Column(Integer, nullable=False)
    
    # Pricing and availability
    fare_amount = Column(Float, nullable=True)
    fare_currency = Column(String(10), default="INR")
    seat_availability = Column(String(50), nullable=True)
    bus_type = Column(String(100), nullable=True)
    
    # URLs and metadata
    booking_url = Column(Text, nullable=True)
    stops_json = Column(JSON, nullable=True)
    raw_data = Column(JSON, nullable=True)
    
    # Tracking
    last_scraped = Column(DateTime, default=func.now(), nullable=False)
    is_active = Column(Boolean, default=True)
    
    # Somnath specific flags
    is_somnath_route = Column(Boolean, default=False, index=True)
    somnath_direction = Column(String(20), nullable=True)


def init_db():
    """Initialize database tables"""
    try:
        Base.metadata.create_all(bind=engine)
        print("Database tables created successfully")
        return True
    except Exception as e:
        print(f"Error creating database tables: {e}")
        return False


def get_session():
    """Get a database session"""
    return SessionLocal()
