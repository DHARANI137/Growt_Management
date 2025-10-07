
'use client';

import { useState, useEffect, useRef } from 'react';
import L, { Map as LeafletMap } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Route, PersonStanding, Car } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Skeleton } from './ui/skeleton';

type RouteInfo = {
  id: string;
  name: string;
  path: [number, number][];
  congestion: 'low' | 'medium' | 'high';
  time: number; // in minutes
};

const initialRoutes: RouteInfo[] = [
  { id: 'route1', name: 'Main Road', path: [[20.887, 70.400], [20.8875, 70.401], [20.888, 70.4012]], congestion: 'low', time: 5 },
  { id: 'route2', name: 'Beachfront Path', path: [[20.887, 70.400], [20.8872, 70.3995], [20.888, 70.4012]], congestion: 'medium', time: 8 },
  { id: 'route3', name: 'West Corridor', path: [[20.887, 70.400], [20.888, 70.400], [20.888, 70.4012]], congestion: 'high', time: 12 },
];

const routeColors = {
  low: '#22c55e', // green
  medium: '#f59e0b', // yellow
  high: '#ef4444', // red
};

const startPoint: [number, number] = [20.887, 70.400];
const endPoint: [number, number] = [20.888, 70.4012];

const LiveMapLayers = ({ map, routes, recommendedRouteId }: { map: LeafletMap | null; routes: RouteInfo[], recommendedRouteId: string; }) => {
    const layersRef = useRef<L.LayerGroup | null>(null);

    useEffect(() => {
        if (!map) return;
        
        // This is a robust way to fix the default icon issue in Next.js
        // @ts-ignore
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
            iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
            iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
            shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
        });


        // Clear existing layers
        if (layersRef.current) {
            layersRef.current.clearLayers();
        } else {
            layersRef.current = L.layerGroup().addTo(map);
        }

        // Add start and end markers
        L.marker(startPoint).addTo(layersRef.current!).bindTooltip("Entry Point", { permanent: true });
        L.marker(endPoint).addTo(layersRef.current!).bindTooltip("Temple", { permanent: true });


        // Add route polylines
        routes.forEach(route => {
            const isRecommended = route.id === recommendedRouteId;
            L.polyline(route.path, {
                color: routeColors[route.congestion],
                weight: isRecommended ? 8 : 5,
                opacity: isRecommended ? 1 : 0.7,
            }).addTo(layersRef.current!).bindTooltip(
                `${route.name}<br/>Congestion: ${route.congestion}<br/>Est. Time: ${route.time} min`
            );
        });

    }, [map, routes, recommendedRouteId]);

    return null;
};


export function RouteReRoutingCard() {
  const [routes, setRoutes] = useState<RouteInfo[]>(initialRoutes);
  const [mode, setMode] = useState<'walking' | 'vehicle'>('walking');
  const [isClient, setIsClient] = useState(false);
  
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    // Initialize map
    if (mapContainerRef.current && !mapInstanceRef.current) {
        const map = L.map(mapContainerRef.current, {
            center: startPoint,
            zoom: 16,
            scrollWheelZoom: true,
        });
        mapInstanceRef.current = map;

        L.tileLayer(
            'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            { attribution: '&copy; OpenStreetMap contributors' }
        ).addTo(map);
    }
    
    // Simulate live data
    const interval = setInterval(() => {
      setRoutes(prevRoutes =>
        prevRoutes.map(route => {
          const rand = Math.random();
          let newCongestion: 'low' | 'medium' | 'high' = route.congestion;
          if (rand < 0.2) newCongestion = 'low';
          else if (rand < 0.6) newCongestion = 'medium';
          else newCongestion = 'high';
          
          let timeChange = (Math.random() - 0.5) * 2; // change between -1 and 1
          if (newCongestion === 'high') timeChange += 1;
          if (newCongestion === 'low') timeChange -= 1;

          return { ...route, congestion: newCongestion, time: Math.max(3, Math.round(route.time + timeChange)) };
        })
      );
    }, 3000); // Update congestion every 3 seconds

    return () => {
        clearInterval(interval);
        if (mapInstanceRef.current) {
            mapInstanceRef.current.remove();
            mapInstanceRef.current = null;
        }
    };
  }, [isClient]);

  const recommendedRoute = routes.reduce((best, current) => {
    if (current.congestion === 'low' && best.congestion !== 'low') return current;
    if (current.congestion === 'medium' && best.congestion === 'high') return current;
    if (current.time < best.time) return current;
    return best;
  }, routes[0]);

  return (
    <div className="p-4">
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Route className="h-6 w-6 text-primary" />
                Dynamic Route Suggestions
            </div>
             <ToggleGroup type="single" defaultValue="walking" value={mode} onValueChange={(value) => value && setMode(value as 'walking' | 'vehicle')}>
                <ToggleGroupItem value="walking" aria-label="Toggle walking"><PersonStanding /></ToggleGroupItem>
                <ToggleGroupItem value="vehicle" aria-label="Toggle vehicle"><Car /></ToggleGroupItem>
            </ToggleGroup>
        </CardTitle>
        <CardDescription>
            Live route recommendations based on crowd congestion for {mode}s. The best route is highlighted.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[60vh] w-full rounded-lg border overflow-hidden">
            {!isClient ? (
                <Skeleton className="w-full h-full" />
            ) : (
                <div ref={mapContainerRef} style={{ height: '100%', width: '100%' }}>
                    {mapInstanceRef.current && (
                        <LiveMapLayers map={mapInstanceRef.current} routes={routes} recommendedRouteId={recommendedRoute.id} />
                    )}
                </div>
            )}
        </div>
         <div className="mt-4 flex justify-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2"><div className="h-3 w-3 rounded-full" style={{backgroundColor: routeColors.low}}></div> Low Congestion</div>
            <div className="flex items-center gap-2"><div className="h-3 w-3 rounded-full" style={{backgroundColor: routeColors.medium}}></div> Medium Congestion</div>
            <div className="flex items-center gap-2"><div className="h-3 w-3 rounded-full" style={{backgroundColor: routeColors.high}}></div> High Congestion</div>
        </div>
      </CardContent>
    </Card>
    </div>
  );
}
