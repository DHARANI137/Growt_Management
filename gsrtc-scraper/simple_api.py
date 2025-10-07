"""
Simple FastAPI test server for GSRTC scraper
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any
import uvicorn
from datetime import datetime
import json

# Initialize FastAPI app
app = FastAPI(
    title="GSRTC Bus Schedule API",
    description="API for Gujarat State Road Transport Corporation bus schedules",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:9002", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Sample data for testing - Multiple bus times throughout the day
from datetime import timedelta

# Generate multiple departure times for today
base_time = datetime.now().replace(hour=6, minute=0, second=0, microsecond=0)
departure_times = []
for i in range(15):  # Generate 15 different departure times
    departure_times.append(base_time + timedelta(hours=i * 1.5))

sample_routes = [
    {
        "provider": "GSRTC",
        "route_id": "SOM-JUN-001",
        "service_no": "GJ-2345",
        "from_stop": "Somnath",
        "to_stop": "Junagadh",
        "departure_time": departure_times[0].isoformat() + "+05:30",
        "arrival_time": (departure_times[0] + timedelta(hours=1, minutes=45)).isoformat() + "+05:30",
        "fare": {"amount": 120, "currency": "INR"},
        "seat_availability": "available",
        "bus_type": "AC Express",
        "booking_url": "https://gsrtc.in/booking"
    },
    {
        "provider": "GSRTC",
        "route_id": "AHM-SOM-001",
        "service_no": "GJ-1234",
        "from_stop": "Ahmedabad",
        "to_stop": "Somnath",
        "departure_time": departure_times[1].isoformat() + "+05:30",
        "arrival_time": (departure_times[1] + timedelta(hours=8, minutes=30)).isoformat() + "+05:30",
        "fare": {"amount": 450, "currency": "INR"},
        "seat_availability": "few",
        "bus_type": "Volvo AC",
        "booking_url": "https://gsrtc.in/booking"
    },
    {
        "provider": "GSRTC",
        "route_id": "SOM-RAJ-001",
        "service_no": "GJ-3456",
        "from_stop": "Somnath",
        "to_stop": "Rajkot",
        "departure_time": departure_times[2].isoformat() + "+05:30",
        "arrival_time": (departure_times[2] + timedelta(hours=4)).isoformat() + "+05:30",
        "fare": {"amount": 280, "currency": "INR"},
        "seat_availability": "available",
        "bus_type": "Express",
        "booking_url": "https://gsrtc.in/booking"
    },
    {
        "provider": "GSRTC",
        "route_id": "SOM-SUR-001",
        "service_no": "GJ-4567",
        "from_stop": "Somnath",
        "to_stop": "Surat",
        "departure_time": departure_times[3].isoformat() + "+05:30",
        "arrival_time": (departure_times[3] + timedelta(hours=6, minutes=30)).isoformat() + "+05:30",
        "fare": {"amount": 380, "currency": "INR"},
        "seat_availability": "available",
        "bus_type": "Deluxe AC",
        "booking_url": "https://gsrtc.in/booking"
    },
    {
        "provider": "GSRTC",
        "route_id": "VER-SOM-001",
        "service_no": "GJ-5678",
        "from_stop": "Veraval",
        "to_stop": "Somnath",
        "departure_time": departure_times[4].isoformat() + "+05:30",
        "arrival_time": (departure_times[4] + timedelta(minutes=20)).isoformat() + "+05:30",
        "fare": {"amount": 25, "currency": "INR"},
        "seat_availability": "available",
        "bus_type": "Ordinary",
        "booking_url": "https://gsrtc.in/booking"
    },
    {
        "provider": "GSRTC",
        "route_id": "SOM-DIU-001",
        "service_no": "GJ-6789",
        "from_stop": "Somnath",
        "to_stop": "Diu",
        "departure_time": departure_times[5].isoformat() + "+05:30",
        "arrival_time": (departure_times[5] + timedelta(hours=2, minutes=15)).isoformat() + "+05:30",
        "fare": {"amount": 95, "currency": "INR"},
        "seat_availability": "few",
        "bus_type": "Express",
        "booking_url": "https://gsrtc.in/booking"
    },
    {
        "provider": "GSRTC",
        "route_id": "SOM-POR-001",
        "service_no": "GJ-7890",
        "from_stop": "Somnath",
        "to_stop": "Porbandar",
        "departure_time": departure_times[6].isoformat() + "+05:30",
        "arrival_time": (departure_times[6] + timedelta(hours=3)).isoformat() + "+05:30",
        "fare": {"amount": 150, "currency": "INR"},
        "seat_availability": "available",
        "bus_type": "AC Seater",
        "booking_url": "https://gsrtc.in/booking"
    },
    {
        "provider": "GSRTC",
        "route_id": "MUM-SOM-001",
        "service_no": "GJ-8901",
        "from_stop": "Mumbai",
        "to_stop": "Somnath",
        "departure_time": departure_times[7].isoformat() + "+05:30",
        "arrival_time": (departure_times[7] + timedelta(hours=12)).isoformat() + "+05:30",
        "fare": {"amount": 650, "currency": "INR"},
        "seat_availability": "few",
        "bus_type": "Volvo AC Sleeper",
        "booking_url": "https://gsrtc.in/booking"
    },
    {
        "provider": "GSRTC",
        "route_id": "SOM-BHA-001",
        "service_no": "GJ-9012",
        "from_stop": "Somnath",
        "to_stop": "Bhavnagar",
        "departure_time": departure_times[8].isoformat() + "+05:30",
        "arrival_time": (departure_times[8] + timedelta(hours=5)).isoformat() + "+05:30",
        "fare": {"amount": 220, "currency": "INR"},
        "seat_availability": "available",
        "bus_type": "Express",
        "booking_url": "https://gsrtc.in/booking"
    },
    {
        "provider": "GSRTC",
        "route_id": "SOM-VAD-001",
        "service_no": "GJ-0123",
        "from_stop": "Somnath",
        "to_stop": "Vadodara",
        "departure_time": departure_times[9].isoformat() + "+05:30",
        "arrival_time": (departure_times[9] + timedelta(hours=7)).isoformat() + "+05:30",
        "fare": {"amount": 350, "currency": "INR"},
        "seat_availability": "available",
        "bus_type": "Deluxe",
        "booking_url": "https://gsrtc.in/booking"
    },
    {
        "provider": "GSRTC",
        "route_id": "JAM-SOM-001",
        "service_no": "GJ-1357",
        "from_stop": "Jamnagar",
        "to_stop": "Somnath",
        "departure_time": departure_times[10].isoformat() + "+05:30",
        "arrival_time": (departure_times[10] + timedelta(hours=3, minutes=30)).isoformat() + "+05:30",
        "fare": {"amount": 180, "currency": "INR"},
        "seat_availability": "available",
        "bus_type": "AC Express",
        "booking_url": "https://gsrtc.in/booking"
    },
    {
        "provider": "GSRTC",
        "route_id": "SOM-GAN-001",
        "service_no": "GJ-2468",
        "from_stop": "Somnath",
        "to_stop": "Gandhinagar",
        "departure_time": departure_times[11].isoformat() + "+05:30",
        "arrival_time": (departure_times[11] + timedelta(hours=9)).isoformat() + "+05:30",
        "fare": {"amount": 420, "currency": "INR"},
        "seat_availability": "few",
        "bus_type": "Volvo AC",
        "booking_url": "https://gsrtc.in/booking"
    }
]

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "GSRTC Bus Schedule API", 
        "version": "1.0.0",
        "timestamp": datetime.now().isoformat(),
        "status": "running"
    }

@app.get("/api/v1/routes")
async def get_routes(
    state: str = "Gujarat",
    from_stop: str = None,
    to_stop: str = None,
    limit: int = 50
):
    """Get bus routes with optional filtering"""
    routes = sample_routes.copy()
    
    if from_stop:
        routes = [r for r in routes if from_stop.lower() in r["from_stop"].lower()]
    
    if to_stop:
        routes = [r for r in routes if to_stop.lower() in r["to_stop"].lower()]
    
    return {
        "routes": routes[:limit],
        "total": len(routes),
        "filters": {
            "state": state,
            "from_stop": from_stop,
            "to_stop": to_stop
        }
    }

@app.get("/api/v1/somnath")
async def get_somnath_routes():
    """Get all Somnath-related routes"""
    somnath_routes = [
        r for r in sample_routes 
        if "somnath" in r["from_stop"].lower() or "somnath" in r["to_stop"].lower()
    ]
    
    return {
        "routes": somnath_routes,
        "total": len(somnath_routes),
        "message": "Routes involving Somnath temple"
    }

@app.get("/api/v1/panel/somnath")
async def get_somnath_panel():
    """Get dashboard panel data for Somnath routes"""
    somnath_routes = [
        r for r in sample_routes 
        if "somnath" in r["from_stop"].lower() or "somnath" in r["to_stop"].lower()
    ]
    
    # Get upcoming departures
    now = datetime.now()
    upcoming = []
    
    for route in somnath_routes:
        try:
            departure_time = datetime.fromisoformat(route["departure_time"].replace("+05:30", ""))
            if departure_time > now:
                # Format time for display
                time_str = departure_time.strftime("%H:%M:%S")
                
                upcoming.append({
                    "route_id": route["route_id"],
                    "departure_time": time_str,
                    "bus_type": route["bus_type"],
                    "booking_url": route["booking_url"]
                })
        except Exception as e:
            print(f"Error processing route {route.get('route_id', 'unknown')}: {e}")
            continue
    
    # Sort by departure time and take top 10
    upcoming.sort(key=lambda x: x["departure_time"])
    
    return {
        "success": True,
        "data": {
            "source": "Somnath Temple",
            "destination": "Various Destinations",
            "next_departures": upcoming[:10]  # Limit to 10 as requested
        },
        "message": "Bus timings retrieved successfully"
    }

@app.get("/api/v1/route/{route_id}")
async def get_route_detail(route_id: str):
    """Get detailed information for a specific route"""
    route = next((r for r in sample_routes if r["route_id"] == route_id), None)
    
    if not route:
        raise HTTPException(status_code=404, detail="Route not found")
    
    return route

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "service": "GSRTC Bus Schedule API"
    }

if __name__ == "__main__":
    print("🚌 Starting GSRTC Bus Schedule API Server")
    print("📍 Server will be available at: http://localhost:8000")
    print("📚 API documentation at: http://localhost:8000/docs")
    print("🔍 Health check at: http://localhost:8000/health")
    
    uvicorn.run(
        "simple_api:app",
        host="127.0.0.1",
        port=8000,
        reload=True,
        log_level="info"
    )