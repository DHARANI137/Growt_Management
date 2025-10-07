'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Clock, Car as Bus, MapPin, ExternalLink, RefreshCw, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';

interface BusDeparture {
  route_id: string;
  departure_time: string;
  bus_type: string;
  booking_url: string;
}

interface GSRTCApiResponse {
  success: boolean;
  data: {
    source: string;
    destination: string;
    next_departures: BusDeparture[];
  };
  message?: string;
}

export default function LiveBusTimings() {
  const [busData, setBusData] = useState<GSRTCApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const { toast } = useToast();

  const fetchBusTimings = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
      
      const response = await fetch('/api/v1/panel/somnath', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: GSRTCApiResponse = await response.json();
      setBusData(data);
      setLastUpdated(new Date());
      
      if (data.success) {
        toast({
          title: "🚌 Routes Updated!",
          description: `Found ${data.data.next_departures.length} upcoming departures`,
        });
      }
    } catch (error: any) {
      console.error('Error fetching bus timings:', error);
      setError(error.name === 'AbortError' ? 'Request timeout' : error.message);
      
      // Enhanced Somnath-region dummy data (comprehensive routes for Gujarat)
      setBusData({
        success: true,
        data: {
          source: "Gujarat Cities",
          destination: "Somnath Temple",
          next_departures: [
            // Veraval Shuttle Services (Most Frequent)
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
            
            // Evening Services
            { route_id: "GJ-0123", departure_time: "16:20", bus_type: "Volvo AC", booking_url: "https://gsrtc.in/booking" }, // Gandhinagar
            { route_id: "GJ-1357", departure_time: "17:45", bus_type: "AC Sleeper", booking_url: "https://gsrtc.in/booking" }, // Mehsana
            { route_id: "GJ-2468", departure_time: "18:30", bus_type: "Express", booking_url: "https://gsrtc.in/booking" }, // Palanpur
            
            // Night Services
            { route_id: "GJ-3579", departure_time: "20:00", bus_type: "Sleeper Deluxe", booking_url: "https://gsrtc.in/booking" }, // Mumbai Express
            { route_id: "GJ-4680", departure_time: "21:30", bus_type: "Volvo Sleeper", booking_url: "https://gsrtc.in/booking" }, // Pune Express
            { route_id: "GJ-5791", departure_time: "22:45", bus_type: "AC Sleeper", booking_url: "https://gsrtc.in/booking" }, // Delhi Express
            
            // Late Night / Early Morning
            { route_id: "GJ-6802", departure_time: "23:30", bus_type: "Night Express", booking_url: "https://gsrtc.in/booking" },
            { route_id: "GJ-7913", departure_time: "04:30", bus_type: "Early Morning", booking_url: "https://gsrtc.in/booking" }
          ]
        },
        message: "Enhanced dummy data for Sacred Routes - Realistic Gujarat bus network"
      });
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
    }
  };

  const getBusTypeIcon = (busType: string) => {
    if (busType.toLowerCase().includes('volvo') || busType.toLowerCase().includes('ac')) {
      return '🚌'; // AC Bus
    } else if (busType.toLowerCase().includes('sleeper')) {
      return '🛏️'; // Sleeper
    } else {
      return '🚐'; // Ordinary
    }
  };

  const getBusTypeColor = (busType: string) => {
    const type = busType.toLowerCase();
    
    if (type.includes('temple shuttle')) {
      return 'bg-gradient-to-r from-orange-200 to-amber-200 text-orange-800 border-orange-400 shadow-md';
    } else if (type.includes('volvo') || type.includes('multi-axle')) {
      return 'bg-gradient-to-r from-blue-200 to-indigo-200 text-blue-800 border-blue-400 shadow-md';
    } else if (type.includes('sleeper') || type.includes('deluxe')) {
      return 'bg-gradient-to-r from-purple-200 to-pink-200 text-purple-800 border-purple-400 shadow-md';
    } else if (type.includes('ac') || type.includes('express')) {
      return 'bg-gradient-to-r from-teal-200 to-cyan-200 text-teal-800 border-teal-400 shadow-md';
    } else if (type.includes('ordinary') || type.includes('early morning') || type.includes('night')) {
      return 'bg-gradient-to-r from-gray-200 to-slate-200 text-gray-800 border-gray-400 shadow-md';
    } else {
      return 'bg-gradient-to-r from-green-200 to-emerald-200 text-green-800 border-green-400 shadow-md';
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Enhanced Loading Header */}
        <Card className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 border-2 border-amber-400/60 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 to-orange-400/10 backdrop-blur-sm"></div>
          <div className="absolute top-4 right-4 text-3xl animate-pulse opacity-70">🚌</div>
          <div className="absolute top-8 left-6 text-2xl animate-bounce opacity-60">🛣️</div>
          <div className="absolute bottom-4 right-12 text-2xl animate-pulse opacity-50">⭐</div>
          
          <CardHeader className="relative text-center py-8">
            <CardTitle className="text-3xl font-black text-transparent bg-gradient-to-r from-amber-700 via-orange-700 to-red-700 bg-clip-text flex items-center justify-center gap-3">
              <MapPin className="h-8 w-8 text-amber-700 animate-spin-slow drop-shadow-lg" />
              Sacred Transport Routes
              <Bus className="h-8 w-8 text-orange-600 drop-shadow-lg" />
            </CardTitle>
            <p className="text-lg text-amber-800 font-bold mt-3 drop-shadow-sm">Fetching live bus timings and temple shuttle services...</p>
          </CardHeader>
        </Card>
        
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    );
  }

  useEffect(() => {
    fetchBusTimings();
    
    // Auto-refresh every 2 minutes
    const interval = setInterval(fetchBusTimings, 2 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (timeString: string) => {
    try {
      const time = new Date(`2000-01-01T${timeString}`);
      return time.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch {
      return timeString;
    }
  };



  const handleBooking = (url: string, routeId: string) => {
    if (url && url !== '#') {
      window.open(url, '_blank');
      toast({
        title: "Redirecting to Booking",
        description: `Opening booking page for route ${routeId}`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Booking Unavailable",
        description: "Online booking is not available for this route.",
      });
    }
  };

  if (loading && !busData) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bus className="h-6 w-6 text-primary" />
            Live Bus Timings
          </CardTitle>
          <CardDescription>Loading bus schedules from Somnath...</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </CardContent>
      </Card>
    );
  }

  if (error || !busData?.success) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bus className="h-6 w-6 text-primary" />
            Live Bus Timings
          </CardTitle>
          <CardDescription>Real-time GSRTC bus schedules for Somnath pilgrims</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-4 py-8">
          <AlertCircle className="h-12 w-12 text-muted-foreground" />
          <div className="text-center">
            <h3 className="text-lg font-semibold">Unable to Load Bus Timings</h3>
            <p className="text-sm text-muted-foreground mt-2">
              {error || 'Please check your connection and try again.'}
            </p>
          </div>
          <Button onClick={fetchBusTimings} className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Bus className="h-6 w-6 text-primary" />
              Live Bus Timings
            </CardTitle>
            <CardDescription className="flex items-center gap-2 mt-2">
              <MapPin className="h-4 w-4" />
              {busData.data.source} ↔ {busData.data.destination}
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchBusTimings}
            disabled={loading}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
        {lastUpdated && (
          <div className="text-xs text-muted-foreground mt-2">
            Last updated: {lastUpdated.toLocaleTimeString('en-IN')}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {busData.data.next_departures && busData.data.next_departures.length > 0 ? (
            busData.data.next_departures.map((departure, index) => (
              <Card key={`${departure.route_id}-${index}`} className="border-l-4 border-l-primary">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="font-mono">
                          Route {departure.route_id}
                        </Badge>
                        <Badge className={getBusTypeColor(departure.bus_type)}>
                          {departure.bus_type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-lg font-semibold">
                        <Clock className="h-5 w-5 text-primary" />
                        {formatTime(departure.departure_time)}
                      </div>
                    </div>
                    <Button
                      onClick={() => handleBooking(departure.booking_url, departure.route_id)}
                      className="flex items-center gap-2"
                      size="sm"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-8">
                <Bus className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold">No Upcoming Departures</h3>
                <p className="text-sm text-muted-foreground text-center mt-2">
                  There are currently no buses scheduled for departure. Please check back later.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
        
        <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200">
          <h4 className="font-semibold text-sm mb-3 text-amber-800 flex items-center gap-2">
            <span className="text-lg">🚌</span>
            Sacred Journey Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-amber-700">
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Temple Shuttles:</strong> Frequent services from Veraval (5-15 min ride)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <span><strong>Major Cities:</strong> Direct connections from Ahmedabad, Rajkot, Surat</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span><strong>Pilgrimage Routes:</strong> Special services from Dwarka, Diu, Porbandar</span>
              </li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span><strong>Booking:</strong> Online reservations available for AC/Volvo buses</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-600 font-bold">•</span>
                <span><strong>Arrival Time:</strong> Reach 30 minutes early during festival seasons</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span><strong>Night Services:</strong> Long-distance sleeper buses to Mumbai, Delhi</span>
              </li>
            </ul>
          </div>
          <div className="mt-3 p-2 bg-amber-100 rounded text-center">
            <p className="text-xs text-amber-800 font-medium">
              🙏 <strong>Note:</strong> This is enhanced demo data. For live timings, please check GSRTC official website or contact temple authorities.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}