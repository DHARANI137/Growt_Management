'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ParkingCircle, 
  Car, 
  Bike, 
  Truck, 
  RefreshCw, 
  MapPin,
  Search,
  Filter,
  Clock,
  BarChart3,
  Users,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Calendar,
  Timer,
  Navigation,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { staticParkingSlots } from '@/lib/parking-data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

type Slot = {
  id: string;
  occupied: boolean;
  vehicleType?: 'car' | 'bike' | 'truck';
  timeParked?: string;
  zone: 'A' | 'B' | 'C' | 'D';
  reservedUntil?: string;
  isReserved?: boolean;
  lastActivity?: string;
};

// Enhanced parking zones with more realistic layout
const parkingZones = {
  A: { name: 'Main Entrance Zone', capacity: 20, type: 'car' },
  B: { name: 'VIP & Disabled Zone', capacity: 12, type: 'car' },
  C: { name: 'Two-Wheeler Zone', capacity: 30, type: 'bike' },
  D: { name: 'Heavy Vehicle Zone', capacity: 8, type: 'truck' }
};

// Generate enhanced initial state
const initialSlots: Slot[] = [
  // Zone A - Main Entrance (Cars)
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `A${String(i + 1).padStart(2, '0')}`,
    occupied: false,
    zone: 'A' as const,
  })),
  // Zone B - VIP & Disabled (Cars)
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `B${String(i + 1).padStart(2, '0')}`,
    occupied: false,
    zone: 'B' as const,
  })),
  // Zone C - Two-Wheeler (Bikes)
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `C${String(i + 1).padStart(2, '0')}`,
    occupied: false,
    zone: 'C' as const,
  })),
  // Zone D - Heavy Vehicles (Trucks)
  ...Array.from({ length: 8 }, (_, i) => ({
    id: `D${String(i + 1).padStart(2, '0')}`,
    occupied: false,
    zone: 'D' as const,
  })),
];

export default function ParkingPanel() {
  const [slots, setSlots] = useState<Slot[]>(initialSlots);
  const [selectedZone, setSelectedZone] = useState<'ALL' | 'A' | 'B' | 'C' | 'D'>('ALL');
  const [vehicleTypeFilter, setVehicleTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [activeView, setActiveView] = useState<'map' | 'list'>('map');

  // Initialize with realistic random data on client side
  useEffect(() => {
    const generateRealisticData = () => {
      return initialSlots.map(slot => {
        const occupied = Math.random() > 0.6; // 40% occupancy rate
        const isReserved = !occupied && Math.random() > 0.85; // 15% of free slots are reserved
        
        let vehicleType: 'car' | 'bike' | 'truck' | undefined;
        if (occupied) {
          // Assign vehicle types based on zone
          switch (slot.zone) {
            case 'A':
            case 'B':
              vehicleType = 'car';
              break;
            case 'C':
              vehicleType = 'bike';
              break;
            case 'D':
              vehicleType = 'truck';
              break;
          }
        }
        
        return {
          ...slot,
          occupied,
          isReserved,
          vehicleType,
          timeParked: occupied ? `${Math.floor(Math.random() * 8) + 1}h ${Math.floor(Math.random() * 60)}m ago` : undefined,
          reservedUntil: isReserved ? `${Math.floor(Math.random() * 2) + 1}h remaining` : undefined,
          lastActivity: occupied ? 'Recent activity' : isReserved ? 'Reserved' : 'Available'
        };
      });
    };
    
    setSlots(generateRealisticData());
  }, []);

  // Filtering logic
  const filteredSlots = slots.filter(slot => {
    const matchesSearch = searchTerm === '' || slot.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesZone = selectedZone === 'ALL' || slot.zone === selectedZone;
    const matchesVehicleType = vehicleTypeFilter === 'all' || 
      (vehicleTypeFilter === 'occupied' && slot.occupied) ||
      (vehicleTypeFilter === 'available' && !slot.occupied && !slot.isReserved) ||
      (vehicleTypeFilter === 'reserved' && slot.isReserved) ||
      slot.vehicleType === vehicleTypeFilter;
    
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'occupied' && slot.occupied) ||
      (statusFilter === 'available' && !slot.occupied && !slot.isReserved) ||
      (statusFilter === 'reserved' && slot.isReserved);
    
    return matchesSearch && matchesZone && matchesVehicleType && matchesStatus;
  });

  const toggleSlot = (id: string) => {
    setSlots((prevSlots) =>
      prevSlots.map((slot) => {
        if (slot.id === id) {
          if (slot.occupied) {
            return { ...slot, occupied: false, vehicleType: undefined, timeParked: undefined };
          } else {
            const vehicleTypes: Array<'car' | 'bike' | 'truck'> = ['car', 'bike', 'truck'];
            return {
              ...slot,
              occupied: true,
              vehicleType: vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)],
              timeParked: 'Just now',
            };
          }
        }
        return slot;
      })
    );
  };

  const refreshData = () => {
    setRefreshing(true);
    setTimeout(() => {
      const generateRealisticData = () => {
        return slots.map(slot => {
          const occupied = Math.random() > 0.6;
          const isReserved = !occupied && Math.random() > 0.85;
          
          let vehicleType: 'car' | 'bike' | 'truck' | undefined;
          if (occupied) {
            switch (slot.zone) {
              case 'A':
              case 'B':
                vehicleType = 'car';
                break;
              case 'C':
                vehicleType = 'bike';
                break;
              case 'D':
                vehicleType = 'truck';
                break;
            }
          }
          
          return {
            ...slot,
            occupied,
            isReserved,
            vehicleType,
            timeParked: occupied ? `${Math.floor(Math.random() * 8) + 1}h ${Math.floor(Math.random() * 60)}m ago` : undefined,
            reservedUntil: isReserved ? `${Math.floor(Math.random() * 2) + 1}h remaining` : undefined,
            lastActivity: occupied ? 'Recent activity' : isReserved ? 'Reserved' : 'Available'
          };
        });
      };
      
      setSlots(generateRealisticData());
      setRefreshing(false);
    }, 1000);
  };

  // Enhanced statistics
  const occupiedCount = slots.filter(s => s.occupied).length;
  const availableCount = slots.filter(s => !s.occupied && !s.isReserved).length;
  const reservedCount = slots.filter(s => s.isReserved).length;
  const totalCount = slots.length;
  const occupancyRate = (occupiedCount / totalCount) * 100;
  
  // Zone-wise statistics
  const zoneStats = Object.entries(parkingZones).map(([zone, info]) => {
    const zoneSlots = slots.filter(s => s.zone === zone);
    const occupied = zoneSlots.filter(s => s.occupied).length;
    const available = zoneSlots.filter(s => !s.occupied && !s.isReserved).length;
    const reserved = zoneSlots.filter(s => s.isReserved).length;
    
    return {
      zone,
      name: info.name,
      occupied,
      available,
      reserved,
      total: zoneSlots.length,
      occupancyRate: (occupied / zoneSlots.length) * 100
    };
  });
  
  // Chart data
  const chartData = zoneStats.map(stat => ({
    name: `Zone ${stat.zone}`,
    occupied: stat.occupied,
    available: stat.available,
    reserved: stat.reserved
  }));

  const getVehicleIcon = (type?: string) => {
    switch (type) {
      case 'car': return <Car className="h-3 w-3" />;
      case 'bike': return <Bike className="h-3 w-3" />;
      case 'truck': return <Truck className="h-3 w-3" />;
      default: return null;
    }
  };

  const getSlotColor = (slot: Slot) => {
    if (slot.isReserved) {
      return 'bg-yellow-400/30 border-yellow-500 text-yellow-800 hover:bg-yellow-400/40 animate-pulse';
    }
    
    if (!slot.occupied) {
      return 'bg-emerald-400/30 border-emerald-500 text-emerald-800 hover:bg-emerald-400/40 hover:scale-110';
    }
    
    switch (slot.vehicleType) {
      case 'car':
        return 'bg-blue-400/30 border-blue-500 text-blue-800 hover:bg-blue-400/40';
      case 'bike':
        return 'bg-orange-400/30 border-orange-500 text-orange-800 hover:bg-orange-400/40';
      case 'truck':
        return 'bg-purple-400/30 border-purple-500 text-purple-800 hover:bg-purple-400/40';
      default:
        return 'bg-red-400/30 border-red-500 text-red-800 hover:bg-red-400/40';
    }
  };

  const getZoneColor = (zone: string) => {
    switch (zone) {
      case 'A': return 'from-blue-500 to-blue-600';
      case 'B': return 'from-purple-500 to-purple-600';
      case 'C': return 'from-orange-500 to-orange-600';
      case 'D': return 'from-green-500 to-green-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const reserveSlot = (id: string) => {
    setSlots(prevSlots =>
      prevSlots.map(slot => {
        if (slot.id === id && !slot.occupied) {
          return {
            ...slot,
            isReserved: !slot.isReserved,
            reservedUntil: !slot.isReserved ? '2h remaining' : undefined,
            lastActivity: !slot.isReserved ? 'Just reserved' : 'Available'
          };
        }
        return slot;
      })
    );
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Stats Dashboard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="temple-card hover:scale-105 transition-all duration-300 border-l-4 border-green-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-green-600">{availableCount}</p>
                <p className="text-sm font-medium text-gray-600">Available Spots</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="temple-card hover:scale-105 transition-all duration-300 border-l-4 border-red-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-red-600">{occupiedCount}</p>
                <p className="text-sm font-medium text-gray-600">Occupied</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <XCircle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="temple-card hover:scale-105 transition-all duration-300 border-l-4 border-yellow-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-yellow-600">{reservedCount}</p>
                <p className="text-sm font-medium text-gray-600">Reserved</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Timer className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="temple-card hover:scale-105 transition-all duration-300 border-l-4 border-blue-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-blue-600">{occupancyRate.toFixed(0)}%</p>
                <p className="text-sm font-medium text-gray-600">Occupancy Rate</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Zone Statistics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Zone Occupancy Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="occupied" fill="#ef4444" name="Occupied" />
                <Bar dataKey="available" fill="#22c55e" name="Available" />
                <Bar dataKey="reserved" fill="#eab308" name="Reserved" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card className="temple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Navigation className="h-5 w-5 text-purple-600" />
              Zone Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {zoneStats.map((stat) => (
                <div key={stat.zone} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{stat.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {stat.occupancyRate.toFixed(0)}% Full
                    </Badge>
                  </div>
                  <Progress value={stat.occupancyRate} className="h-2" />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{stat.occupied} occupied</span>
                    <span>{stat.available} available</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Parking Management Interface */}
      <Card className="temple-card">
        <CardHeader>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div>
              <CardTitle className="flex items-center gap-3 text-2xl font-headline">
                <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500">
                  <ParkingCircle className="h-6 w-6 text-white" />
                </div>
                Smart Parking Control Center
              </CardTitle>
              <CardDescription className="text-base mt-2">
                Interactive parking management with real-time availability and smart controls
              </CardDescription>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={refreshData} 
              disabled={refreshing}
              className="temple-card hover:scale-105 transition-all duration-200"
            >
              <RefreshCw className={cn("h-4 w-4 mr-2", refreshing && "animate-spin")} />
              Refresh Data
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Enhanced Search and Filter Bar */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                placeholder="Search slot ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 temple-card"
              />
            </div>
            
            <Select value={selectedZone} onValueChange={(value) => setSelectedZone(value as any)}>
              <SelectTrigger className="temple-card">
                <MapPin className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Select Zone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Zones</SelectItem>
                {Object.entries(parkingZones).map(([zone, info]) => (
                  <SelectItem key={zone} value={zone}>Zone {zone} - {info.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={vehicleTypeFilter} onValueChange={setVehicleTypeFilter}>
              <SelectTrigger className="temple-card">
                <Car className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Vehicle Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="car">Cars</SelectItem>
                <SelectItem value="bike">Bikes</SelectItem>
                <SelectItem value="truck">Trucks</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="temple-card">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Status Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="occupied">Occupied</SelectItem>
                <SelectItem value="reserved">Reserved</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('');
                setSelectedZone('ALL');
                setVehicleTypeFilter('all');
                setStatusFilter('all');
              }}
              className="temple-card hover:scale-105 transition-all duration-200"
            >
              <XCircle className="h-4 w-4 mr-2" />
              Clear
            </Button>
          </div>

          {/* Zone Selection Tabs */}
          <Tabs value={activeView} onValueChange={(value) => setActiveView(value as any)} className="space-y-4">
            <TabsList className="grid grid-cols-2 w-fit temple-card">
              <TabsTrigger value="map" className="flex items-center gap-2">
                <Navigation className="h-4 w-4" />
                Map View
              </TabsTrigger>
              <TabsTrigger value="list" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                List View
              </TabsTrigger>
            </TabsList>

            <TabsContent value="map" className="space-y-6">
              {/* Zone Selector */}
              <div className="flex flex-wrap gap-3">
                <Button
                  variant={selectedZone === 'ALL' ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedZone('ALL')}
                  className="temple-card"
                >
                  All Zones ({totalCount})
                </Button>
                {Object.entries(parkingZones).map(([zone, info]) => (
                  <Button
                    key={zone}
                    variant={selectedZone === zone ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedZone(zone as any)}
                    className={cn(
                      "temple-card hover:scale-105 transition-all duration-200",
                      selectedZone === zone && `bg-gradient-to-r ${getZoneColor(zone)} text-white`
                    )}
                  >
                    <MapPin className="h-4 w-4 mr-1" />
                    Zone {zone} ({slots.filter(s => s.zone === zone).length})
                  </Button>
                ))}
              </div>

              {/* Interactive Parking Grid */}
              <div className="space-y-6">
                {selectedZone === 'ALL' ? (
                  Object.entries(parkingZones).map(([zone, info]) => {
                    const zoneSlots = filteredSlots.filter(s => s.zone === zone);
                    return (
                      <div key={zone} className="space-y-3">
                        <div className="flex items-center gap-3">
                          <h3 className={cn(
                            "text-lg font-bold px-3 py-1 rounded-lg text-white bg-gradient-to-r",
                            getZoneColor(zone)
                          )}>
                            Zone {zone} - {info.name}
                          </h3>
                          <Badge variant="outline" className="text-sm">
                            {zoneSlots.filter(s => s.occupied).length}/{zoneSlots.length} occupied
                          </Badge>
                        </div>
                        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-3">
                          {zoneSlots.map((slot) => (
                            <Button
                              key={slot.id}
                              variant="outline"
                              onClick={() => {
                                if (!slot.occupied) reserveSlot(slot.id);
                                else toggleSlot(slot.id);
                              }}
                              className={cn(
                                'h-20 flex-col p-2 transition-all duration-300 border-2 relative group',
                                getSlotColor(slot)
                              )}
                              title={
                                slot.occupied ? `${slot.vehicleType?.toUpperCase()} - Parked ${slot.timeParked}` :
                                slot.isReserved ? `Reserved - ${slot.reservedUntil}` : 
                                'Available - Click to reserve'
                              }
                            >
                              <div className="flex items-center justify-center mb-1">
                                {getVehicleIcon(slot.vehicleType) || (
                                  slot.isReserved ? <Timer className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />
                                )}
                              </div>
                              <span className="font-bold text-xs">{slot.id}</span>
                              <span className="text-xs opacity-70 leading-tight">
                                {slot.occupied ? 'Occupied' : slot.isReserved ? 'Reserved' : 'Free'}
                              </span>
                              {(slot.timeParked || slot.reservedUntil) && (
                                <span className="text-xs opacity-50 leading-tight truncate w-full">
                                  {slot.timeParked || slot.reservedUntil}
                                </span>
                              )}
                              
                              {/* Quick Actions Overlay */}
                              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg flex items-center justify-center">
                                <div className="text-white text-center">
                                  <div className="text-xs font-medium">
                                    {slot.occupied ? 'Release' : slot.isReserved ? 'Cancel' : 'Reserve'}
                                  </div>
                                  <Zap className="h-3 w-3 mx-auto mt-1" />
                                </div>
                              </div>
                            </Button>
                          ))}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <h3 className={cn(
                        "text-xl font-bold px-4 py-2 rounded-lg text-white bg-gradient-to-r",
                        getZoneColor(selectedZone)
                      )}>
                        Zone {selectedZone} - {parkingZones[selectedZone]?.name}
                      </h3>
                    </div>
                    <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-3">
                      {filteredSlots.filter(s => s.zone === selectedZone).map((slot) => (
                        <Button
                          key={slot.id}
                          variant="outline"
                          onClick={() => {
                            if (!slot.occupied) reserveSlot(slot.id);
                            else toggleSlot(slot.id);
                          }}
                          className={cn(
                            'h-24 flex-col p-3 transition-all duration-300 border-2 relative group',
                            getSlotColor(slot)
                          )}
                        >
                          <div className="flex items-center justify-center mb-2">
                            {getVehicleIcon(slot.vehicleType) || (
                              slot.isReserved ? <Timer className="h-5 w-5" /> : <CheckCircle className="h-5 w-5" />
                            )}
                          </div>
                          <span className="font-bold text-sm">{slot.id}</span>
                          <span className="text-xs opacity-70">
                            {slot.occupied ? 'Occupied' : slot.isReserved ? 'Reserved' : 'Available'}
                          </span>
                          {(slot.timeParked || slot.reservedUntil) && (
                            <span className="text-xs opacity-50 mt-1 text-center">
                              {slot.timeParked || slot.reservedUntil}
                            </span>
                          )}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Enhanced Legend */}
              <Card className="temple-card bg-gradient-to-r from-gray-50 to-gray-100">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-blue-600" />
                    Parking Legend & Controls
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-4 w-4 bg-emerald-400 border-2 border-emerald-500 rounded"></div>
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                      <span>Available</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-4 w-4 bg-yellow-400 border-2 border-yellow-500 rounded animate-pulse"></div>
                      <Timer className="h-4 w-4 text-yellow-600" />
                      <span>Reserved</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-4 w-4 bg-blue-400 border-2 border-blue-500 rounded"></div>
                      <Car className="h-4 w-4 text-blue-600" />
                      <span>Car</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-4 w-4 bg-orange-400 border-2 border-orange-500 rounded"></div>
                      <Bike className="h-4 w-4 text-orange-600" />
                      <span>Bike</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-4 w-4 bg-purple-400 border-2 border-purple-500 rounded"></div>
                      <Truck className="h-4 w-4 text-purple-600" />
                      <span>Truck</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Zap className="h-4 w-4" />
                      <span>Hover to control</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="list" className="space-y-4">
              <div className="grid gap-3">
                {filteredSlots.map((slot) => (
                  <Card key={slot.id} className="temple-card hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={cn(
                            "p-3 rounded-lg bg-gradient-to-r",
                            getZoneColor(slot.zone)
                          )}>
                            {getVehicleIcon(slot.vehicleType) || (
                              slot.isReserved ? (
                                <Timer className="h-5 w-5 text-white" />
                              ) : (
                                <CheckCircle className="h-5 w-5 text-white" />
                              )
                            )}
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">{slot.id}</h3>
                            <p className="text-sm text-gray-600">
                              Zone {slot.zone} - {parkingZones[slot.zone]?.name}
                            </p>
                            <p className="text-xs text-gray-500">{slot.lastActivity}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge 
                            variant="outline"
                            className={cn(
                              "text-sm font-semibold",
                              slot.occupied && "bg-red-100 text-red-800",
                              slot.isReserved && "bg-yellow-100 text-yellow-800 animate-pulse",
                              !slot.occupied && !slot.isReserved && "bg-green-100 text-green-800"
                            )}
                          >
                            {slot.occupied ? `Occupied - ${slot.timeParked}` : 
                             slot.isReserved ? `Reserved - ${slot.reservedUntil}` : 
                             'Available'}
                          </Badge>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              if (!slot.occupied) reserveSlot(slot.id);
                              else toggleSlot(slot.id);
                            }}
                            className="temple-card hover:scale-105 transition-all duration-200"
                          >
                            {slot.occupied ? 'Release' : slot.isReserved ? 'Cancel' : 'Reserve'}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
