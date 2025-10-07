import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';

// Helper function to transform bus type from sample data format to frontend format
function transformBusType(busType: string): string {
  const typeMap: { [key: string]: string } = {
    'AC_SEATER': 'AC Seater',
    'VOLVO_AC': 'Volvo AC',
    'NON_AC_SEATER': 'Non-AC Seater',
    'SLEEPER': 'Sleeper',
    'SEMI_SLEEPER': 'Semi-Sleeper'
  };
  
  return typeMap[busType] || busType;
}

// API route to serve Somnath bus data - serves sample routes when scraper is unavailable
export async function GET(request: NextRequest) {
  try {
    // Try to read the sample routes file
    const sampleDataPath = path.join(process.cwd(), 'gsrtc-scraper', 'samples', 'sample_routes.json');
    
    let sampleRoutes = [];
    if (fs.existsSync(sampleDataPath)) {
      const sampleData = fs.readFileSync(sampleDataPath, 'utf8');
      sampleRoutes = JSON.parse(sampleData);
    }

    // Convert sample routes to the format expected by frontend components
    const nextDepartures = sampleRoutes.map((route: any) => ({
      route_id: route.service_no || route.route_id,
      departure_time: route.departure_time ? new Date(route.departure_time).toTimeString().slice(0, 5) : "00:00",
      bus_type: transformBusType(route.bus_type || "Regular"),
      booking_url: route.booking_url || "#"
    }));

    // Return data in the format expected by GSRTCApiResponse interface
    const response = {
      success: true,
      data: {
        source: "Various Gujarat Cities",
        destination: "Somnath",
        next_departures: nextDepartures
      },
      message: "Sample data served - scraper unavailable"
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error serving Somnath bus data:', error);
    
    // Enhanced fallback data with comprehensive Gujarat bus network
    const fallbackResponse = {
      success: true,
      data: {
        source: "Gujarat Cities",
        destination: "Somnath Temple",
        next_departures: [
          // Temple Shuttles (Most Frequent)
          { route_id: "GJ-SH-01", departure_time: "05:45", bus_type: "Temple Shuttle", booking_url: "https://gsrtc.in/booking" },
          { route_id: "GJ-SH-02", departure_time: "06:15", bus_type: "Temple Shuttle", booking_url: "https://gsrtc.in/booking" },
          { route_id: "GJ-SH-03", departure_time: "07:00", bus_type: "AC Temple Shuttle", booking_url: "https://gsrtc.in/booking" },
          
          // Major Gujarat Cities
          { route_id: "GJ-1234", departure_time: "06:00", bus_type: "Volvo AC Sleeper", booking_url: "https://gsrtc.in/booking" }, // Ahmedabad
          { route_id: "GJ-2345", departure_time: "08:30", bus_type: "AC Seater", booking_url: "https://gsrtc.in/booking" }, // Rajkot
          { route_id: "GJ-3456", departure_time: "09:15", bus_type: "Express AC", booking_url: "https://gsrtc.in/booking" }, // Surat
          { route_id: "GJ-4420", departure_time: "10:30", bus_type: "Volvo Multi-Axle", booking_url: "https://gsrtc.in/booking" }, // Vadodara
          { route_id: "GJ-5590", departure_time: "11:00", bus_type: "AC Sleeper", booking_url: "https://gsrtc.in/booking" }, // Bhavnagar
          
          // Regional Connections
          { route_id: "GJ-6789", departure_time: "12:15", bus_type: "Express", booking_url: "https://gsrtc.in/booking" }, // Junagadh
          { route_id: "GJ-7801", departure_time: "13:45", bus_type: "AC Seater", booking_url: "https://gsrtc.in/booking" }, // Porbandar
          { route_id: "GJ-8901", departure_time: "14:30", bus_type: "Ordinary", booking_url: "https://gsrtc.in/booking" }, // Diu
          { route_id: "GJ-9012", departure_time: "15:00", bus_type: "Express AC", booking_url: "https://gsrtc.in/booking" }, // Dwarka
          
          // Evening & Night Services
          { route_id: "GJ-0123", departure_time: "16:20", bus_type: "Volvo AC", booking_url: "https://gsrtc.in/booking" }, // Gandhinagar
          { route_id: "GJ-1357", departure_time: "17:45", bus_type: "AC Sleeper", booking_url: "https://gsrtc.in/booking" }, // Mehsana
          { route_id: "GJ-3579", departure_time: "20:00", bus_type: "Sleeper Deluxe", booking_url: "https://gsrtc.in/booking" }, // Mumbai Express
          { route_id: "GJ-4680", departure_time: "21:30", bus_type: "Volvo Sleeper", booking_url: "https://gsrtc.in/booking" }, // Pune Express
          { route_id: "GJ-5791", departure_time: "22:45", bus_type: "AC Sleeper", booking_url: "https://gsrtc.in/booking" }, // Delhi Express
          { route_id: "GJ-6802", departure_time: "23:30", bus_type: "Night Express", booking_url: "https://gsrtc.in/booking" },
          { route_id: "GJ-7913", departure_time: "04:30", bus_type: "Early Morning", booking_url: "https://gsrtc.in/booking" }
        ]
      },
      message: "Enhanced dummy data for Sacred Routes - Comprehensive Gujarat bus network"
    };
    
    return NextResponse.json(fallbackResponse);
  }
}