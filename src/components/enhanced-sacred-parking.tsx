'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Car, 
  MapPin, 
  Navigation, 
  Clock, 
  Zap, 
  Star,
  Users,
  Timer,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  Route,
  Shield,
  Bookmark,
  Phone
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

type ParkingArea = {
  id: string;
  name: string;
  totalCapacity: number;
  currentVehicles: number;
  coords: { lat: number; lng: number };
  distance: number;
  amenities: string[];
  securityLevel: 'high' | 'medium' | 'low';
  pricePerHour: number;
  walkTimeToTemple: number;
  isRecommended?: boolean;
  rating: number;
  image: string;
};

const enhancedParkingAreas: ParkingArea[] = [
  {
    id: 'SP1',
    name: 'Divine Sanctuary Lot',
    totalCapacity: 120,
    currentVehicles: 95,
    coords: { lat: 13.6300, lng: 79.4190 },
    distance: 180,
    amenities: ['CCTV', 'Lighting', 'Restrooms', 'Water'],
    securityLevel: 'high',
    pricePerHour: 0,
    walkTimeToTemple: 3,
    rating: 4.8,
    image: '/api/placeholder/300/200'
  },
  {
    id: 'SP2',
    name: 'Sacred Grove Parking',
    totalCapacity: 85,
    currentVehicles: 42,
    coords: { lat: 13.6288, lng: 79.4180 },
    distance: 320,
    amenities: ['CCTV', 'Shade', 'EV Charging', 'Cafe'],
    securityLevel: 'high',
    pricePerHour: 0,
    walkTimeToTemple: 5,
    rating: 4.6,
    image: '/api/placeholder/300/200'
  },
  {
    id: 'SP3',
    name: 'Pilgrims Plaza',
    totalCapacity: 150,
    currentVehicles: 138,
    coords: { lat: 13.6270, lng: 79.4200 },
    distance: 550,
    amenities: ['24/7 Security', 'Food Court', 'Gift Shop'],
    securityLevel: 'high',
    pricePerHour: 0,
    walkTimeToTemple: 8,
    rating: 4.7,
    image: '/api/placeholder/300/200'
  },
  {
    id: 'SP4',
    name: 'Lotus Gardens Lot',
    totalCapacity: 75,
    currentVehicles: 28,
    coords: { lat: 13.6295, lng: 79.4210 },
    distance: 400,
    amenities: ['Garden View', 'Meditation Area', 'Lighting'],
    securityLevel: 'medium',
    pricePerHour: 0,
    walkTimeToTemple: 6,
    rating: 4.4,
    image: '/api/placeholder/300/200'
  }
];

export default function EnhancedSacredParking() {
  const [parkingData, setParkingData] = useState<ParkingArea[]>(enhancedParkingAreas);
  const [selectedArea, setSelectedArea] = useState<ParkingArea | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setParkingData(prevData =>
        prevData.map(area => {
          const change = Math.floor(Math.random() * 6) - 3; // -3 to +3
          const newCount = Math.min(area.totalCapacity, Math.max(0, area.currentVehicles + change));
          return { ...area, currentVehicles: newCount };
        })
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const getAvailabilityStatus = (area: ParkingArea) => {
    const percentage = (area.currentVehicles / area.totalCapacity) * 100;
    if (percentage >= 95) return { status: 'full', color: 'bg-red-500', textColor: 'text-red-700' };
    if (percentage >= 80) return { status: 'limited', color: 'bg-yellow-500', textColor: 'text-yellow-700' };
    return { status: 'available', color: 'bg-green-500', textColor: 'text-green-700' };
  };

  const getSecurityIcon = (level: string) => {
    switch (level) {
      case 'high': return <Shield className="h-4 w-4 text-green-600" />;
      case 'medium': return <Shield className="h-4 w-4 text-yellow-600" />;
      default: return <Shield className="h-4 w-4 text-gray-600" />;
    }
  };

  const handleBookSlot = async () => {
    if (!selectedArea) return;
    
    setIsBooking(true);
    // Simulate booking process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsBooking(false);
    setBookingSuccess(true);
    
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedArea(null);
    }, 3000);
  };

  const totalOccupancy = parkingData.reduce((sum, area) => sum + area.currentVehicles, 0);
  const totalCapacity = parkingData.reduce((sum, area) => sum + area.totalCapacity, 0);
  const overallPercentage = (totalOccupancy / totalCapacity) * 100;

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <Card className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 border-2 border-orange-200 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-full">
                <Car className="h-8 w-8" />
              </div>
              <div>
                <CardTitle className="text-3xl font-bold">🏛️ Sacred Parking System</CardTitle>
                <p className="text-orange-100 text-lg mt-1">Next-generation smart parking for divine visitors</p>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{Math.round(100 - overallPercentage)}%</div>
              <div className="text-sm text-orange-100">Available</div>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-gradient-to-r from-orange-100 to-amber-100">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Live Overview
          </TabsTrigger>
          <TabsTrigger value="booking" className="flex items-center gap-2">
            <Bookmark className="h-4 w-4" />
            Quick Book
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            AI Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Real-time Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-green-700">Available Spots</p>
                      <p className="text-3xl font-bold text-green-800">{totalCapacity - totalOccupancy}</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-700">Avg Walk Time</p>
                      <p className="text-3xl font-bold text-blue-800">5min</p>
                    </div>
                    <Timer className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-purple-700">Security Level</p>
                      <p className="text-3xl font-bold text-purple-800">High</p>
                    </div>
                    <Shield className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-amber-700">Total Spots</p>
                      <p className="text-3xl font-bold text-amber-800">{totalCapacity}</p>
                    </div>
                    <Users className="h-8 w-8 text-amber-600" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Enhanced Parking Areas Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {parkingData.map((area, index) => {
              const availability = getAvailabilityStatus(area);
              const occupancyPercentage = (area.currentVehicles / area.totalCapacity) * 100;
              
              return (
                <motion.div
                  key={area.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={cn(
                    "overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer border-2",
                    availability.status === 'full' ? 'border-red-200 bg-red-50' : 
                    availability.status === 'limited' ? 'border-yellow-200 bg-yellow-50' : 
                    'border-green-200 bg-green-50'
                  )}
                  onClick={() => setSelectedArea(area)}
                  >
                    <div className="relative">
                      <div className="h-32 bg-gradient-to-br from-gray-200 to-gray-300 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        <div className="absolute top-3 right-3 flex gap-2">
                          <Badge variant="secondary" className="bg-white/90">
                            <Star className="h-3 w-3 mr-1 text-yellow-500" />
                            {area.rating}
                          </Badge>
                          {area.isRecommended && (
                            <Badge className="bg-orange-500 text-white">
                              <Sparkles className="h-3 w-3 mr-1" />
                              AI Pick
                            </Badge>
                          )}
                        </div>
                        <div className="absolute bottom-3 left-3 text-white">
                          <div className="text-sm font-medium">{area.distance}m away</div>
                          <div className="text-xs opacity-90">{area.walkTimeToTemple} min walk</div>
                        </div>
                      </div>
                    </div>
                    
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl font-bold text-gray-800">{area.name}</h3>
                          <div className="flex items-center gap-1">
                            {getSecurityIcon(area.securityLevel)}
                            <span className="text-xs text-gray-600 capitalize">{area.securityLevel}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Occupancy</span>
                            <span className={cn("font-semibold", availability.textColor)}>
                              {area.currentVehicles}/{area.totalCapacity}
                            </span>
                          </div>
                          <Progress 
                            value={occupancyPercentage} 
                            className="h-3"
                            style={{
                              background: occupancyPercentage >= 95 ? '#fecaca' : 
                                        occupancyPercentage >= 80 ? '#fef3c7' : '#d1fae5'
                            }}
                          />
                        </div>
                        
                        <div className="flex flex-wrap gap-1">
                          {area.amenities.slice(0, 3).map((amenity, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {amenity}
                            </Badge>
                          ))}
                          {area.amenities.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{area.amenities.length - 3}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            className="flex-1"
                            disabled={availability.status === 'full'}
                          >
                            <Navigation className="h-4 w-4 mr-1" />
                            Navigate
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1"
                            disabled={availability.status === 'full'}
                          >
                            <Bookmark className="h-4 w-4 mr-1" />
                            Reserve
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="booking" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-6 w-6 text-blue-600" />
                Quick Parking Reservation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-12 py-3"
                >
                  <Sparkles className="h-5 w-5 mr-2" />
                  Find Best Available Spot
                </Button>
                <p className="text-sm text-gray-600 mt-2">AI will find the perfect spot based on your preferences</p>
              </div>
              
              {/* Quick Action Buttons */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="p-6 h-auto flex-col">
                  <Timer className="h-8 w-8 mb-2 text-blue-600" />
                  <span className="font-semibold">Closest to Temple</span>
                  <span className="text-xs text-gray-600">Minimum walk time</span>
                </Button>
                <Button variant="outline" className="p-6 h-auto flex-col">
                  <Shield className="h-8 w-8 mb-2 text-green-600" />
                  <span className="font-semibold">Highest Security</span>
                  <span className="text-xs text-gray-600">Maximum safety</span>
                </Button>
                <Button variant="outline" className="p-6 h-auto flex-col">
                  <Zap className="h-8 w-8 mb-2 text-purple-600" />
                  <span className="font-semibold">EV Charging</span>
                  <span className="text-xs text-gray-600">Electric vehicles</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-purple-600" />
                AI-Powered Parking Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-800">Peak Hours Prediction</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-200">
                      <span className="font-medium">9:00 AM - 11:00 AM</span>
                      <Badge className="bg-red-500">High Demand</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <span className="font-medium">2:00 PM - 4:00 PM</span>
                      <Badge className="bg-yellow-500">Medium Demand</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                      <span className="font-medium">6:00 PM - 8:00 PM</span>
                      <Badge className="bg-green-500">Low Demand</Badge>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-800">Smart Recommendations</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Route className="h-4 w-4 text-blue-600" />
                        <span className="font-medium text-blue-800">Optimal Route</span>
                      </div>
                      <p className="text-sm text-blue-700">Use East Gate entrance to avoid main crowd</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-4 w-4 text-purple-600" />
                        <span className="font-medium text-purple-800">Best Time</span>
                      </div>
                      <p className="text-sm text-purple-700">Visit after 3 PM for better availability</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Enhanced Selection Modal */}
      <AnimatePresence>
        {selectedArea && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedArea(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold">{selectedArea.name}</h3>
                  <Badge className="bg-orange-500 text-white">
                    <Star className="h-3 w-3 mr-1" />
                    {selectedArea.rating}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Distance:</span>
                    <div className="font-semibold">{selectedArea.distance}m</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Walk Time:</span>
                    <div className="font-semibold">{selectedArea.walkTimeToTemple} min</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Available:</span>
                    <div className="font-semibold">{selectedArea.totalCapacity - selectedArea.currentVehicles}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Security:</span>
                    <div className="font-semibold capitalize">{selectedArea.securityLevel}</div>
                  </div>
                </div>
                
                <div>
                  <span className="text-gray-600 text-sm">Amenities:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedArea.amenities.map((amenity, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-3 pt-4">
                  <Button 
                    className="flex-1" 
                    onClick={handleBookSlot}
                    disabled={isBooking || bookingSuccess}
                  >
                    {isBooking ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="h-4 w-4 mr-2"
                        >
                          <Zap className="h-4 w-4" />
                        </motion.div>
                        Reserving...
                      </>
                    ) : bookingSuccess ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                        Reserved!
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-4 w-4 mr-2" />
                        Reserve Spot
                      </>
                    )}
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Navigation className="h-4 w-4 mr-2" />
                    Navigate
                  </Button>
                </div>
                
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full"
                  onClick={() => setSelectedArea(null)}
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}