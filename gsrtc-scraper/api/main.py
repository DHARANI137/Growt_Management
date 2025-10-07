"""
FastAPI application for GSRTC Bus Schedule API
Provides REST endpoints and WebSocket for real-time bus data
"""

from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect, Depends, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from typing import List, Optional, Dict, Any
import asyncio
import json
from datetime import datetime, timedelta
from loguru import logger

from scraper.config import Config
from scraper.models import BusRoute, PilgrimDashboardPanel, ScrapeMetrics
from database.crud import DatabaseManager
from .websocket_manager import WebSocketManager

# Initialize FastAPI app
app = FastAPI(
    title="GSRTC Bus Schedule API",
    description="Real-time bus schedule and live tracking API for Gujarat State Road Transport Corporation",
    version="1.0.0",
    contact={
        "name": Config.CONTACT_NAME,
        "email": Config.CONTACT_EMAIL,
    },
    license_info={
        "name": "MIT",
    },
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=Config.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

# Initialize managers
db_manager = DatabaseManager()
ws_manager = WebSocketManager()


@app.on_event("startup")
async def startup():
    """Initialize database and background tasks"""
    logger.info("Starting GSRTC Bus Schedule API")
    await db_manager.initialize()
    
    # Start background task for WebSocket updates
    asyncio.create_task(background_websocket_updates())


@app.on_event("shutdown")
async def shutdown():
    """Cleanup on shutdown"""
    logger.info("Shutting down GSRTC Bus Schedule API")
    await db_manager.close()


# Health check endpoint
@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "service": "GSRTC Bus Schedule API",
        "version": "1.0.0"
    }


# Route endpoints
@app.get("/api/v1/routes", response_model=Dict[str, Any])
async def get_routes(
    state: Optional[str] = Query("Gujarat", description="State filter"),
    from_stop: Optional[str] = Query(None, description="Origin stop/city"),
    to_stop: Optional[str] = Query(None, description="Destination stop/city"),
    date: Optional[str] = Query(None, description="Travel date (YYYY-MM-DD)"),
    page: int = Query(1, ge=1, description="Page number"),
    limit: int = Query(50, ge=1, le=200, description="Items per page")
):
    """Get bus routes with filtering and pagination"""
    try:
        routes, total_count = await db_manager.get_routes(
            state=state,
            from_stop=from_stop,
            to_stop=to_stop,
            date=date,
            page=page,
            limit=limit
        )
        
        return {
            "routes": [route.to_dict() for route in routes],
            "pagination": {
                "page": page,
                "limit": limit,
                "total": total_count,
                "pages": (total_count + limit - 1) // limit
            },
            "filters": {
                "state": state,
                "from_stop": from_stop,
                "to_stop": to_stop,
                "date": date
            }
        }
    except Exception as e:
        logger.error(f"Error fetching routes: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


@app.get("/api/v1/route/{route_id}", response_model=Dict[str, Any])
async def get_route_detail(route_id: str):
    """Get detailed information for a specific route"""
    try:
        route = await db_manager.get_route_by_id(route_id)
        if not route:
            raise HTTPException(status_code=404, detail="Route not found")
        
        return {
            "route": route.to_dict(),
            "last_updated": route.last_scraped
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching route {route_id}: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


@app.get("/api/v1/somnath", response_model=Dict[str, Any])
async def get_somnath_routes(
    page: int = Query(1, ge=1, description="Page number"),
    limit: int = Query(50, ge=1, le=200, description="Items per page")
):
    """Get all Somnath-related routes (paginated)"""
    try:
        routes, total_count = await db_manager.get_somnath_routes(page=page, limit=limit)
        
        return {
            "routes": [route.to_dict() for route in routes],
            "pagination": {
                "page": page,
                "limit": limit,
                "total": total_count,
                "pages": (total_count + limit - 1) // limit
            },
            "summary": {
                "total_somnath_routes": total_count,
                "last_updated": datetime.now().isoformat()
            }
        }
    except Exception as e:
        logger.error(f"Error fetching Somnath routes: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


@app.get("/api/v1/live", response_model=Dict[str, Any])
async def get_live_location(
    route_id: Optional[str] = Query(None, description="Specific route ID")
):
    """Get live location data (if available)"""
    try:
        if route_id:
            live_data = await db_manager.get_live_location(route_id)
            if not live_data:
                raise HTTPException(status_code=404, detail="No live data found for route")
            return {"live_location": live_data.to_dict()}
        else:
            # Get all live locations
            live_locations = await db_manager.get_all_live_locations()
            return {
                "live_locations": [loc.to_dict() for loc in live_locations],
                "count": len(live_locations)
            }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching live data: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


@app.get("/api/v1/panel/somnath", response_model=Dict[str, Any])
async def get_somnath_panel():
    """Get Somnath panel data for Pilgrim Dashboard (top-3 upcoming departures + live status)"""
    try:
        # Get next 3 departures from Somnath
        upcoming_routes = await db_manager.get_upcoming_somnath_departures(limit=3)
        
        panel_data = []
        for route in upcoming_routes:
            minutes_to_departure = route.get_next_departure_minutes()
            
            # Check for live ETA if available
            live_eta = None
            if route.live_location:
                # This would require additional logic to calculate ETA from GPS
                live_eta = None  # Placeholder
            
            panel_item = PilgrimDashboardPanel(
                route_id=route.route_id,
                from_stop=route.from_stop,
                to_stop=route.to_stop,
                next_departure_iso=route.departure_time,
                minutes_to_departure=minutes_to_departure,
                live_eta_minutes=live_eta,
                seats_available=route.seat_availability,
                bus_type=route.bus_type or "Regular",
                fare_amount=route.fare.get('amount') if isinstance(route.fare, dict) else None,
                booking_url=route.booking_url
            )
            panel_data.append(panel_item.to_dict())
        
        return {
            "panel_data": panel_data,
            "summary": {
                "total_upcoming": len(panel_data),
                "next_departure": panel_data[0]['next_departure_iso'] if panel_data else None,
                "last_updated": datetime.now().isoformat()
            }
        }
    except Exception as e:
        logger.error(f"Error generating Somnath panel: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


@app.get("/api/v1/metrics", response_model=Dict[str, Any])
async def get_metrics():
    """Get scraping metrics and performance stats"""
    try:
        metrics = await db_manager.get_scrape_metrics()
        return {
            "metrics": metrics.to_dict() if metrics else {},
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        logger.error(f"Error fetching metrics: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


# WebSocket endpoint for real-time updates
@app.websocket("/ws/live")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket endpoint for real-time Somnath route updates"""
    await ws_manager.connect(websocket)
    try:
        while True:
            # Keep connection alive
            await asyncio.sleep(Config.WEBSOCKET_KEEPALIVE)
            await websocket.send_text(json.dumps({
                "type": "ping",
                "timestamp": datetime.now().isoformat()
            }))
    except WebSocketDisconnect:
        ws_manager.disconnect(websocket)
    except Exception as e:
        logger.error(f"WebSocket error: {e}")
        ws_manager.disconnect(websocket)


async def background_websocket_updates():
    """Background task to send updates to WebSocket clients"""
    while True:
        try:
            # Get latest Somnath updates
            somnath_routes = await db_manager.get_recent_somnath_updates(minutes=5)
            
            if somnath_routes:
                update_data = {
                    "type": "somnath_update",
                    "routes": [route.to_dict() for route in somnath_routes],
                    "timestamp": datetime.now().isoformat()
                }
                
                await ws_manager.broadcast(json.dumps(update_data))
            
            # Wait before next update
            await asyncio.sleep(60)  # Send updates every minute
            
        except Exception as e:
            logger.error(f"Error in WebSocket background updates: {e}")
            await asyncio.sleep(30)  # Wait before retrying


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=Config.API_HOST,
        port=Config.API_PORT,
        workers=Config.API_WORKERS,
        reload=True
    )