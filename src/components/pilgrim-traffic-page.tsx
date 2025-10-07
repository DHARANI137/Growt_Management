
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrafficCone } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import { Skeleton } from './ui/skeleton';
import { useEffect, useState, useRef } from 'react';
import L from 'leaflet';

const center: L.LatLngTuple = [20.8901, 70.4012];

export default function TrafficPage() {
  const [isClient, setIsClient] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && mapContainerRef.current && !mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: center,
        zoom: 14,
        scrollWheelZoom: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

       L.tileLayer(
        `https://{s}.google.com/vt/lyrs=m@221097413,tr=1&x={x}&y={y}&z={z}`,
        {
          subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
          attribution: '&copy; Google',
        }
      ).addTo(map);

      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [isClient]);

  return (
    <Card className="m-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-headline">
          <TrafficCone className="h-6 w-6 text-primary" />
          Full Live Traffic Map
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div style={{ height: '60vh', width: '100%' }}>
          {!isClient ? (
            <Skeleton className="w-full h-full" />
          ) : (
            <div ref={mapContainerRef} className="h-full w-full rounded-lg" />
          )}
        </div>
      </CardContent>
    </Card>
  );
}
