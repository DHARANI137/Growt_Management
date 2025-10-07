"""
Rate limiter for ethical web scraping
"""

import asyncio
import time
from typing import Optional
from loguru import logger


class RateLimiter:
    """Rate limiter to ensure polite scraping"""
    
    def __init__(self, rate_limit: float = 2.0, burst_limit: int = 5):
        """
        Initialize rate limiter
        
        Args:
            rate_limit: Minimum seconds between requests
            burst_limit: Maximum requests in burst before enforcing rate limit
        """
        self.rate_limit = rate_limit
        self.burst_limit = burst_limit
        self.last_request_time = 0
        self.request_times = []
        self.consecutive_errors = 0
        self.backoff_multiplier = 1.0
        
        logger.info(f"Rate limiter initialized: {rate_limit}s between requests, burst limit: {burst_limit}")
    
    async def wait(self):
        """Wait appropriate time before next request"""
        current_time = time.time()
        
        # Clean old request times (keep only last minute)
        cutoff_time = current_time - 60
        self.request_times = [t for t in self.request_times if t > cutoff_time]
        
        # Apply backoff for consecutive errors
        effective_rate_limit = self.rate_limit * self.backoff_multiplier
        
        # Check if we need to wait based on rate limit
        time_since_last = current_time - self.last_request_time
        if time_since_last < effective_rate_limit:
            wait_time = effective_rate_limit - time_since_last
            logger.debug(f"Rate limiting: waiting {wait_time:.2f}s")
            await asyncio.sleep(wait_time)
        
        # Check burst limit
        recent_requests = len(self.request_times)
        if recent_requests >= self.burst_limit:
            wait_time = effective_rate_limit
            logger.debug(f"Burst limit reached: waiting {wait_time:.2f}s")
            await asyncio.sleep(wait_time)
        
        # Record this request
        self.last_request_time = time.time()
        self.request_times.append(self.last_request_time)
    
    def on_success(self):
        """Call this after a successful request"""
        self.consecutive_errors = 0
        self.backoff_multiplier = max(1.0, self.backoff_multiplier * 0.9)  # Gradually reduce backoff
    
    def on_error(self, status_code: Optional[int] = None):
        """Call this after a failed request"""
        self.consecutive_errors += 1
        
        # Apply exponential backoff for errors
        if status_code in [429, 503, 504]:  # Rate limited or server overloaded
            self.backoff_multiplier = min(10.0, self.backoff_multiplier * 2.0)
            logger.warning(f"Server overloaded (status {status_code}), increasing backoff to {self.backoff_multiplier}x")
        elif status_code in [500, 502]:  # Server errors
            self.backoff_multiplier = min(5.0, self.backoff_multiplier * 1.5)
            logger.warning(f"Server error (status {status_code}), increasing backoff to {self.backoff_multiplier}x")
        elif self.consecutive_errors >= 3:
            self.backoff_multiplier = min(8.0, self.backoff_multiplier * 1.8)
            logger.warning(f"Multiple consecutive errors ({self.consecutive_errors}), increasing backoff to {self.backoff_multiplier}x")
    
    def should_stop(self) -> bool:
        """Check if we should stop due to too many errors"""
        return self.consecutive_errors >= 10 or self.backoff_multiplier >= 10.0
    
    def get_stats(self) -> dict:
        """Get current rate limiter statistics"""
        return {
            'rate_limit': self.rate_limit,
            'backoff_multiplier': self.backoff_multiplier,
            'consecutive_errors': self.consecutive_errors,
            'requests_last_minute': len(self.request_times),
            'time_since_last_request': time.time() - self.last_request_time
        }