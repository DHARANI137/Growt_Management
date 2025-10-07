'use client';
import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ParkingCircle, Car, MapPin, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';


type ParkingArea = {
  id: string;
  name: string;
  totalCapacity: number;
  currentVehicles: number;
  coords: { lat: number; lng: number };
  distance: number; // in meters
};

const initialParkingAreas: ParkingArea[] = [
  { id: 'P1', name: 'North Lot', totalCapacity: 100, currentVehicles: 0, coords: { lat: 13.6300, lng: 79.4190 }, distance: 200 },
  { id: 'P2', name: 'West Lot', totalCapacity: 80, currentVehicles: 0, coords: { lat: 13.6288, lng: 79.4180 }, distance: 500 },
  { id: 'P3', name: 'South Lot', totalCapacity: 120, currentVehicles: 0, coords: { lat: 13.6270, lng: 79.4200 }, distance: 800 },
  { id: 'P4', name: 'East Lot', totalCapacity: 60, currentVehicles: 0, coords: { lat: 13.6295, lng: 79.4210 }, distance: 350 },
];

const randomParkingAreas: ParkingArea[] = [
    { id: 'P1', name: 'North Lot', totalCapacity: 100, currentVehicles: 78, coords: { lat: 13.6300, lng: 79.4190 }, distance: 200 },
    { id: 'P2', name: 'West Lot', totalCapacity: 80, currentVehicles: 40, coords: { lat: 13.6288, lng: 79.4180 }, distance: 500 },
    { id: 'P3', name: 'South Lot', totalCapacity: 120, currentVehicles: 115, coords: { lat: 13.6270, lng: 79.4200 }, distance: 800 },
    { id: 'P4', name: 'East Lot', totalCapacity: 60, currentVehicles: 58, coords: { lat: 13.6295, lng: 79.4210 }, distance: 350 },
];

export default function PilgrimParkingPanel() {
  const [parkingData, setParkingData] = useState<ParkingArea[]>(initialParkingAreas);
  const [suggestedSlot, setSuggestedSlot] = useState<ParkingArea | null>(null);

  useEffect(() => {
    setParkingData(randomParkingAreas);
    const interval = setInterval(() => {
      setParkingData(prevData =>
        prevData.map(area => {
          const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
          const newCount = Math.min(area.totalCapacity, Math.max(0, area.currentVehicles + change));
          return { ...area, currentVehicles: newCount };
        })
      );
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const handleFindParking = () => {
    const availableSlots = parkingData.filter(
      (area) => (area.currentVehicles / area.totalCapacity) < 1
    );

    if (availableSlots.length === 0) {
      setSuggestedSlot(null); // Or maybe suggest the one with fewest cars even if full
      return;
    }

    // Sort by distance, then by occupancy
    availableSlots.sort((a, b) => {
      if (a.distance < b.distance) return -1;
      if (a.distance > b.distance) return 1;
      const occupancyA = a.currentVehicles / a.totalCapacity;
      const occupancyB = b.currentVehicles / b.totalCapacity;
      return occupancyA - occupancyB;
    });

    setSuggestedSlot(availableSlots[0]);
  };
  
  const totalVehicles = useMemo(() => parkingData.reduce((sum, area) => sum + area.currentVehicles, 0), [parkingData]);
  const totalCapacity = useMemo(() => parkingData.reduce((sum, area) => sum + area.totalCapacity, 0), [parkingData]);
  const totalOccupancyPercent = (totalVehicles / totalCapacity) * 100;

  const chartData = parkingData.map(area => ({
      name: area.name,
      vehicles: area.currentVehicles,
      capacity: area.totalCapacity,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-headline">
          <Car className="h-6 w-6 text-primary" />
          Smart Parking
        </CardTitle>
        <CardDescription>Find available parking slots and view live occupancy.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Button onClick={handleFindParking} className="w-full">
            <Search className="mr-2" /> Find Best Available Parking
          </Button>

          {suggestedSlot && (
            <Card className="mt-4 bg-accent/10 border-accent/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-accent"/> Suggested Slot: {suggestedSlot.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground flex flex-col sm:flex-row gap-4">
                 <div className="flex-1 space-y-1">
                    <p><strong>Distance:</strong> {suggestedSlot.distance}m walk</p>
                    <p><strong>Availability:</strong> {suggestedSlot.totalCapacity - suggestedSlot.currentVehicles} slots free</p>
                    <Badge variant="outline">Head to {suggestedSlot.name}</Badge>
                 </div>
                 <div className="relative w-full sm:w-32 h-24 rounded-md overflow-hidden border">
                    <Image src="https://picsum.photos/seed/parking-map/200/150" alt="Map to parking" fill className="object-cover" data-ai-hint="map parking"/>
                    <MapPin className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 text-red-500"/>
                 </div>
              </CardContent>
            </Card>
          )}
        </div>
        
        <div className="space-y-4">
            <h4 className="font-semibold">Live Occupancy</h4>
            <div className='space-y-1'>
                 <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Total Vehicles: {totalVehicles}</span>
                    <span>Capacity: {totalCapacity}</span>
                 </div>
                 <Progress value={totalOccupancyPercent} />
                 {totalOccupancyPercent > 80 && totalOccupancyPercent < 100 && (
                    <p className="text-xs text-yellow-500 text-center">Parking is over 80% full.</p>
                 )}
                 {totalOccupancyPercent >= 100 && (
                    <p className="text-xs text-destructive text-center">All parking lots are full.</p>
                 )}
            </div>

            <div className="h-40 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 5 }}>
                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}/>
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}/>
                        <Tooltip
                            contentStyle={{
                                background: "hsl(var(--background))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: "var(--radius)",
                            }}
                        />
                        <Bar dataKey="vehicles" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {parkingData.map(area => {
                const occupancy = area.currentVehicles / area.totalCapacity;
                const isFull = occupancy >= 1;
                const isNearlyFull = occupancy > 0.8 && occupancy < 1;
                
                return (
                  <div key={area.id} className={cn("p-3 rounded-lg border flex justify-between items-center", isFull ? "bg-destructive/10 border-destructive/50" : isNearlyFull ? "bg-yellow-500/10 border-yellow-500/50" : "bg-green-500/10 border-green-500/50")}>
                    <div>
                      <p className="font-semibold">{area.name}</p>
                      <p className="text-xs text-muted-foreground">{area.currentVehicles} / {area.totalCapacity} vehicles</p>
                    </div>
                    <div className={cn("h-3 w-3 rounded-full", isFull ? "bg-destructive" : isNearlyFull ? "bg-yellow-500" : "bg-green-500")}></div>
                  </div>
                )
              })}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
