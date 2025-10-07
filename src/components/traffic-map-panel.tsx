
'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrafficCone } from 'lucide-react';
import { Skeleton } from './ui/skeleton';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState, useRef } from 'react';
import L from 'leaflet';

const center: L.LatLngTuple = [20.8901, 70.4012];

export default function TrafficMapPanel() {
  const [isClient, setIsClient] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && mapContainerRef.current) {
      if (!mapInstanceRef.current) {
        // Initialize map only if it doesn't exist
        const map = L.map(mapContainerRef.current, {
          center: center,
          zoom: 14,
          scrollWheelZoom: false,
          zoomControl: false,
        });
        mapInstanceRef.current = map;

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors',
        }).addTo(map);

        // Invalidate size after a short delay to ensure container is visible
         setTimeout(() => {
          map.invalidateSize();
        }, 100);

      } else {
        // If map exists, just ensure its size is correct
        const map = mapInstanceRef.current;
        setTimeout(() => {
          map.invalidateSize();
        }, 100);
      }
    }

    // Cleanup function to run when the component unmounts
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [isClient]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-headline">
          <TrafficCone className="h-6 w-6 text-primary" />
          Live Traffic
        </CardTitle>
      </CardHeader>
      <CardContent className="aspect-[4/3]">
        <div
          ref={mapContainerRef}
          className="h-full w-full rounded-lg"
          style={{
            display: isClient ? 'block' : 'none',
          }}
        />
        {!isClient && <Skeleton className="w-full h-full" />}
      </CardContent>
    </Card>
  );
}
