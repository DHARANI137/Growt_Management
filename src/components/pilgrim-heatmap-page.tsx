
'use client';
import { useState, useEffect, useRef } from 'react';
import { Map as MapIcon, RefreshCw, Users, ParkingCircle } from 'lucide-react';
import L, { Map as LeafletMap } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from './ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { dummyHeatPoints } from '@/lib/dummy-data-map';

const temples = {
  somnath: { name: 'Somnath', center: [20.8880, 70.4012] as [number, number] },
  dwarka: { name: 'Dwarka', center: [22.2442, 68.9685] as [number, number] },
  ambaji: { name: 'Ambaji', center: [24.3319, 72.8506] as [number, number] },
  pavagadh: { name: 'Pavagadh', center: [22.4660, 73.5333] as [number, number] },
};

type TempleId = keyof typeof temples;

// Mock data
const dummyParkingSlots = [
  { lat: 20.889, lng: 70.402, occupied: true },
  { lat: 20.8891, lng: 70.4021, occupied: false },
  // ... more parking slots
];

type ViewType = 'crowd' | 'parking';

const MapLayers = ({
  map,
  view,
  heatPoints,
  parkingSlots,
}: {
  map: LeafletMap | null;
  view: ViewType;
  heatPoints: { lat: number; lng: number; intensity: number }[];
  parkingSlots: { lat: number; lng: number; occupied: boolean }[];
}) => {
  const heatLayerRef = useRef<any>(null);
  const parkingLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!map) return;

    if (heatLayerRef.current) {
        map.removeLayer(heatLayerRef.current);
        heatLayerRef.current = null;
    }
    if (parkingLayerRef.current) {
        map.removeLayer(parkingLayerRef.current);
        parkingLayerRef.current = null;
    }

    if (view === 'crowd') {
      const points = heatPoints.length > 0 ? heatPoints.map(p => [p.lat, p.lng, p.intensity] as [number, number, number]) : [];
      heatLayerRef.current = (L as any).heatLayer(points, {radius: 25}).addTo(map);
    } else if (view === 'parking') {
        const markers = parkingSlots.map(slot => {
            const icon = L.divIcon({
              className: `leaflet-parking-icon ${slot.occupied ? 'occupied' : 'available'}`,
              html: `<div class="h-4 w-4 rounded-full border-2"></div>`,
              iconSize: [16, 16],
            });
            return L.marker([slot.lat, slot.lng], { icon });
        });
        parkingLayerRef.current = L.layerGroup(markers).addTo(map);
    }
  }, [map, view, heatPoints, parkingSlots]);

  return null;
};

export default function HeatmapPage() {
  const [selectedTemple, setSelectedTemple] = useState<TempleId>('somnath');
  const [heatPoints, setHeatPoints] = useState(dummyHeatPoints.filter(p => p.templeId === 'somnath'));
  const [parkingSlots, setParkingSlots] = useState(dummyParkingSlots);
  const [view, setView] = useState<ViewType>('crowd');
  const [isClient, setIsClient] = useState(false);
  
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  useEffect(() => {
    if (isClient && mapContainerRef.current && !mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: temples[selectedTemple].center,
        zoom: 17,
        zoomControl: true,
      });
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);
    } else if (mapInstanceRef.current) {
        mapInstanceRef.current.setView(temples[selectedTemple].center, 17);
    }
    
    setHeatPoints(dummyHeatPoints.filter(p => p.templeId === selectedTemple));

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [isClient, selectedTemple]);

  useEffect(() => {
    if (!isClient) return;
    const interval = setInterval(() => {
      setHeatPoints(prev =>
        prev.map(p => ({
          ...p,
          intensity: Math.max(0.1, Math.min(1, p.intensity + (Math.random() - 0.5) * 0.2)),
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [isClient]);

  const handleTempleChange = (value: string) => {
      setSelectedTemple(value as TempleId);
  }

  return (
    <Card className="m-4">
       <style jsx global>{`
        .leaflet-parking-icon.occupied > div { background-color: hsl(var(--destructive)); border-color: hsl(var(--destructive-foreground)); }
        .leaflet-parking-icon.available > div { background-color: #22c55e; border-color: hsl(var(--card)); }
      `}</style>
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-2 text-xl font-headline">
          <div className="flex items-center gap-2">
            <MapIcon className="h-6 w-6 text-primary" />
            Full Crowd Density Map
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select onValueChange={handleTempleChange} defaultValue={selectedTemple}>
            <SelectTrigger>
                <SelectValue placeholder="Select Temple" />
            </SelectTrigger>
            <SelectContent>
                {Object.entries(temples).map(([id, { name }]) => (
                    <SelectItem key={id} value={id}>{name}</SelectItem>
                ))}
            </SelectContent>
        </Select>
        <div className="flex gap-2">
          <Button onClick={() => setView('crowd')} variant={view === 'crowd' ? 'default' : 'outline'} className="w-full">
            <Users className="mr-2"/> Crowd
          </Button>
          <Button onClick={() => setView('parking')} variant={view === 'parking' ? 'default' : 'outline'} className="w-full">
            <ParkingCircle className="mr-2"/> Parking
          </Button>
        </div>
        <div className="relative w-full h-[60vh] overflow-hidden rounded-lg border">
          {!isClient ? <Skeleton className="w-full h-full" /> : (
            <div ref={mapContainerRef} style={{ height: '100%', width: '100%' }} className="z-0">
               <MapLayers map={mapInstanceRef.current} view={view} heatPoints={heatPoints} parkingSlots={parkingSlots} />
            </div>
          )}
          <div className="absolute bottom-2 right-2 z-10 bg-background/80 p-2 rounded-md text-xs pointer-events-none">
            <div className="flex items-center gap-2 font-semibold">
              <span>{view === 'crowd' ? 'Density:' : 'Status:'}</span>
              {view === 'crowd' ? (
                <>
                  <div className="h-2 w-2 rounded-full bg-blue-500"></div> Low
                  <div className="h-2 w-2 rounded-full bg-lime-500"></div> Med
                  <div className="h-2 w-2 rounded-full bg-red-500"></div> High
                </>
              ) : (
                <>
                  <div className="h-2 w-2 rounded-full bg-green-500"></div> Free
                  <div className="h-2 w-2 rounded-full bg-destructive"></div> Taken
                </>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
