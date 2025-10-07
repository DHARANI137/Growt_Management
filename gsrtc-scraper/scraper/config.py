"""
Configuration management for GSRTC scraper
"""

import os
from typing import List
from dotenv import load_dotenv

load_dotenv()


class Config:
    """Configuration settings for the scraper"""
    
    # Database
    DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://gsrtc_user:gsrtc_pass@localhost:5432/gsrtc_scraper')
    REDIS_URL = os.getenv('REDIS_URL', 'redis://localhost:6379/0')
    
    # API Settings
    API_HOST = os.getenv('API_HOST', '0.0.0.0')
    API_PORT = int(os.getenv('API_PORT', 8000))
    API_WORKERS = int(os.getenv('API_WORKERS', 1))
    
    # Scraping Configuration
    SCRAPER_USER_AGENT = os.getenv('SCRAPER_USER_AGENT', 'PilgrimDashboardBot/1.0 (+mailto:contact@pilgrimdashboard.com)')
    SCRAPER_RATE_LIMIT = float(os.getenv('SCRAPER_RATE_LIMIT', 2.0))
    SCRAPER_MAX_RETRIES = int(os.getenv('SCRAPER_MAX_RETRIES', 3))
    SCRAPER_TIMEOUT = int(os.getenv('SCRAPER_TIMEOUT', 30))
    SCRAPER_BATCH_SIZE = int(os.getenv('SCRAPER_BATCH_SIZE', 10))
    
    # GSRTC URLs
    GSRTC_BASE_URL = os.getenv('GSRTC_BASE_URL', 'https://gsrtc.in/site/')
    GSRTC_BOOKING_URL = os.getenv('GSRTC_BOOKING_URL', 'https://www.gsrtc.in/OPRSWeb/')
    GSRTC_MOBILE_API_URL = os.getenv('GSRTC_MOBILE_API_URL', 'https://gsrtc.in/mobile/api/')
    
    # Browser Settings
    USE_HEADLESS = os.getenv('USE_HEADLESS', 'true').lower() == 'true'
    BROWSER_TIMEOUT = int(os.getenv('BROWSER_TIMEOUT', 30))
    PAGE_LOAD_TIMEOUT = int(os.getenv('PAGE_LOAD_TIMEOUT', 20))
    
    # Scheduling
    SCHEDULE_FULL_CRAWL = os.getenv('SCHEDULE_FULL_CRAWL', '0 2 * * *')
    SCHEDULE_LIVE_UPDATES = os.getenv('SCHEDULE_LIVE_UPDATES', '*/1 * * * *')
    SCHEDULE_SOMNATH_FOCUS = os.getenv('SCHEDULE_SOMNATH_FOCUS', '*/5 * * * *')
    
    # Logging
    LOG_LEVEL = os.getenv('LOG_LEVEL', 'INFO')
    LOG_FILE = os.getenv('LOG_FILE', 'logs/gsrtc_scraper.log')
    LOG_MAX_SIZE = os.getenv('LOG_MAX_SIZE', '100MB')
    LOG_BACKUP_COUNT = int(os.getenv('LOG_BACKUP_COUNT', 5))
    
    # Monitoring
    PROMETHEUS_PORT = int(os.getenv('PROMETHEUS_PORT', 9090))
    METRICS_ENABLED = os.getenv('METRICS_ENABLED', 'true').lower() == 'true'
    
    # CORS
    CORS_ORIGINS = [
        "http://localhost:9002",
        "http://localhost:3000",
        "https://pilgrimdashboard.com"
    ]
    
    # Contact Info
    CONTACT_EMAIL = os.getenv('CONTACT_EMAIL', 'contact@pilgrimdashboard.com')
    CONTACT_NAME = os.getenv('CONTACT_NAME', 'Pilgrim Dashboard Team')
    
    # WebSocket
    WEBSOCKET_KEEPALIVE = int(os.getenv('WEBSOCKET_KEEPALIVE', 30))
    
    @classmethod
    def validate(cls):
        """Validate configuration"""
        required_vars = [
            'DATABASE_URL',
            'GSRTC_BASE_URL',
            'SCRAPER_USER_AGENT'
        ]
        
        missing = []
        for var in required_vars:
            if not getattr(cls, var):
                missing.append(var)
        
        if missing:
            raise ValueError(f"Missing required configuration: {', '.join(missing)}")
        
        return True