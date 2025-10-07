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

export default function LiveBusTimingsEnhanced() {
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
      const timeoutId = setTimeout(() => controller.abort(), 10000);
      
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
      
      // Somnath-region mock data (used when scraper/API is unavailable)
      setBusData({
        success: true,
        data: {
          source: "Various",
          destination: "Somnath",
          next_departures: [
            { route_id: "GJ-SH-01", departure_time: "05:55", bus_type: "Non-AC Seater", booking_url: "#" },
            { route_id: "GJ-2345", departure_time: "08:30", bus_type: "AC Seater", booking_url: "#" },
            { route_id: "GJ-4420", departure_time: "12:45", bus_type: "AC Seater", booking_url: "#" },
            { route_id: "GJ-5590", departure_time: "11:00", bus_type: "Volvo AC", booking_url: "#" },
            { route_id: "GJ-7801", departure_time: "22:30", bus_type: "Sleeper", booking_url: "#" }
          ]
        }
      });
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusTimings();
    const interval = setInterval(fetchBusTimings, 2 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const getBusTypeIcon = (busType: string) => {
    if (busType.toLowerCase().includes('volvo') || busType.toLowerCase().includes('ac')) {
      return '🚌';
    } else if (busType.toLowerCase().includes('sleeper')) {
      return '🛏️';
    } else {
      return '🚐';
    }
  };

  const getBusTypeColor = (busType: string) => {
    if (busType.toLowerCase().includes('volvo') || busType.toLowerCase().includes('ac')) {
      return 'bg-gradient-to-r from-blue-200 to-indigo-200 text-blue-800 border-blue-400 font-bold';
    } else if (busType.toLowerCase().includes('sleeper')) {
      return 'bg-gradient-to-r from-purple-200 to-pink-200 text-purple-800 border-purple-400 font-bold';
    } else {
      return 'bg-gradient-to-r from-green-200 to-emerald-200 text-green-800 border-green-400 font-bold';
    }
  };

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
        title: "🎫 Redirecting to Booking",
        description: `Opening sacred journey booking for route ${routeId}`,
      });
    } else {
      toast({
        title: "📞 Contact Required",
        description: "Please contact temple authorities for this route booking.",
      });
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

  if (error || !busData?.success) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Enhanced Error Header */}
        <Card className="relative overflow-hidden bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 border-2 border-red-400/60 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-red-400/10 to-orange-400/10 backdrop-blur-sm"></div>
          <div className="absolute top-4 right-4 text-3xl animate-pulse opacity-70">🚌</div>
          <div className="absolute top-8 left-6 text-2xl animate-bounce opacity-60">⚠️</div>
          
          <CardHeader className="relative text-center py-8">
            <CardTitle className="text-3xl font-black text-transparent bg-gradient-to-r from-red-700 via-orange-700 to-amber-700 bg-clip-text flex items-center justify-center gap-3">
              <AlertCircle className="h-8 w-8 text-red-700 drop-shadow-lg" />
              Sacred Transport Routes
            </CardTitle>
            <p className="text-lg text-red-800 font-bold mt-3">Unable to fetch live timings</p>
            <p className="text-sm text-red-700 mt-2">{error || busData?.message || 'Unknown error occurred'}</p>
            <Button 
              onClick={fetchBusTimings} 
              className="mt-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold shadow-lg"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              🔄 Retry Connection
            </Button>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Enhanced Header */}
      <Card className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 border-2 border-amber-400/60 shadow-2xl hover:shadow-3xl transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 to-orange-400/10 backdrop-blur-sm"></div>
        <div className="absolute top-4 right-4 text-3xl animate-pulse opacity-70">🚌</div>
        <div className="absolute top-8 left-6 text-2xl animate-bounce opacity-60">🛣️</div>
        <div className="absolute bottom-4 right-12 text-2xl animate-pulse opacity-50">⭐</div>
        
        <CardHeader className="relative pb-6">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-3xl font-black text-transparent bg-gradient-to-r from-amber-700 via-orange-700 to-red-700 bg-clip-text flex items-center gap-3 mb-2">
                <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full shadow-lg">
                  <Bus className="h-7 w-7 text-white" />
                </div>
                Sacred Transport Routes
              </CardTitle>
              <CardDescription className="text-lg text-amber-800 font-bold">
                🛤️ {busData.data.source} → {busData.data.destination} Sacred Journey
              </CardDescription>
              <div className="flex items-center gap-4 mt-3">
                <Badge className="bg-gradient-to-r from-green-200 to-emerald-200 text-green-800 border-green-400 font-bold px-3 py-1">
                  🚌 {busData.data.next_departures.length} Routes Available
                </Badge>
                {lastUpdated && (
                  <Badge className="bg-gradient-to-r from-amber-200 to-orange-200 text-orange-800 border-orange-400 font-bold px-3 py-1">
                    🕐 Updated: {lastUpdated.toLocaleTimeString()}
                  </Badge>
                )}
              </div>
            </div>
            <Button 
              onClick={fetchBusTimings} 
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold shadow-lg hover:shadow-xl transition-all"
              disabled={loading}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              🔄 Refresh Routes
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Enhanced Bus Routes Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {busData.data.next_departures.map((departure, index) => (
          <Card 
            key={departure.route_id} 
            className="group hover:shadow-xl hover:scale-105 transition-all duration-300 border-2 border-amber-200 hover:border-orange-400 bg-gradient-to-br from-white to-amber-50/50"
          >
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg font-black text-amber-800 group-hover:text-orange-700 transition-colors">
                    {getBusTypeIcon(departure.bus_type)} {departure.route_id}
                  </CardTitle>
                  <Badge className={`mt-2 ${getBusTypeColor(departure.bus_type)} border-2 shadow-sm`}>
                    {departure.bus_type}
                  </Badge>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-orange-700 drop-shadow-sm">
                    {formatTime(departure.departure_time)}
                  </div>
                  <div className="text-xs text-amber-700 font-bold mt-1">
                    Departure Time
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-amber-700 font-semibold">
                  <Clock className="h-4 w-4" />
                  <span>Sacred Journey</span>
                </div>
                <Button
                  size="sm"
                  onClick={() => handleBooking(departure.booking_url, departure.route_id)}
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  🎫 Book Now
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Enhanced Footer Info */}
      <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-orange-300 shadow-lg">
        <CardContent className="p-6">
          <div className="text-center space-y-2">
            <p className="text-sm text-orange-800 font-bold">
              🙏 Divine Journey Information • Live Updates Every 2 Minutes
            </p>
            <p className="text-xs text-amber-700">
              For temple shuttle services and special darshan buses, please contact temple authorities
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}