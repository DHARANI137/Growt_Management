
'use client';
import { useState, useEffect, useRef } from 'react';
import { Map as MapIcon } from 'lucide-react';
import L, { LatLngBounds, CRS, Map as LeafletMap } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from './ui/skeleton';
import { getPlaceholderImage } from '@/lib/placeholder-images';

// Heatmap points mapped to actual Somnath temple locations
// [y, x, intensity] - coordinates based on the temple map layout
const heatPoints = [
    [400, 300, 0.9], // Somnath Temple (main temple area)
    [220, 150, 0.7], // Visitor Plaza area
    [350, 650, 0.6], // Parking area
    [550, 200, 0.8], // Beach Promenade
    [300, 450, 0.5], // Cultural Village
    [450, 550, 0.4], // New Beach Access
    [200, 400, 0.6], // Lakshmi Narayan Mandir area
];

const HeatmapLayer = ({ map, points }: { map: LeafletMap | null, points: number[][] }) => {
    const heatLayerRef = useRef<any>(null);
  
    useEffect(() => {
      if (!map) return;
  
      if (heatLayerRef.current) {
        heatLayerRef.current.setLatLngs(points.map(p => [p[0], p[1], p[2]]));
      } else {
        const heat = (L as any).heatLayer(points.map(p => [p[0], p[1], p[2]]), { 
          radius: 50,
          blur: 30,
          maxZoom: 18,
          gradient: {
            0.2: 'rgba(0, 255, 0, 0.8)',    // Low density - green
            0.5: 'rgba(255, 255, 0, 0.8)',  // Medium density - yellow  
            0.8: 'rgba(255, 165, 0, 0.8)',  // High density - orange
            1.0: 'rgba(255, 0, 0, 0.8)'     // Very high density - red
          }
        });
        heatLayerRef.current = heat;
        map.addLayer(heat);
      }
  
    }, [map, points]);
  
    return null;
};

export default function HeatmapPanel() {
  const [isClient, setIsClient] = useState(false);
  const [points, setPoints] = useState(heatPoints);
  const floorplanImage = getPlaceholderImage('somnath-map');
  
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Simulate live data updates
  useEffect(() => {
    if (!isClient) return;
    const interval = setInterval(() => {
        setPoints(prevPoints =>
            prevPoints.map(p => [
                p[0],
                p[1],
                Math.max(0.1, Math.min(1, p[2] + (Math.random() - 0.5) * 0.2)),
            ])
        );
    }, 3000);
    return () => clearInterval(interval);
  }, [isClient]);

  // Using dimensions matching the Somnath temple map image
  const imageWidth = 1024;
  const imageHeight = 768;
  const bounds = new LatLngBounds([[0, 0], [imageHeight, imageWidth]]);

  useEffect(() => {
    if (isClient && mapContainerRef.current && !mapInstanceRef.current && floorplanImage) {
        const map = L.map(mapContainerRef.current, {
            crs: CRS.Simple,
            zoomSnap: 0.1,
            minZoom: -0.5,
            maxZoom: 2,
            maxBounds: bounds,
            maxBoundsViscosity: 1.0,
            attributionControl: false,
            zoomControl: true,
        });
        
        // Fit bounds with padding for better visualization
        map.fitBounds(bounds, { padding: [10, 10] });
        
        // Add the temple map image as overlay
        L.imageOverlay(floorplanImage.imageUrl, bounds).addTo(map);
        
        mapInstanceRef.current = map;
    }
  }, [isClient, floorplanImage, bounds]);

  if (!isClient) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl font-headline">
            <MapIcon className="h-6 w-6 text-primary" />
            Live Crowd Heatmap - Somnath Temple
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="w-full aspect-[4/3]" />
        </CardContent>
      </Card>
    );
  }

  if (!floorplanImage) {
      return (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl font-headline">
              <MapIcon className="h-6 w-6 text-primary" />
              Live Crowd Heatmap - Somnath Temple
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-64 text-muted-foreground">
              Error loading Somnath temple map. Please check the image file.
            </div>
          </CardContent>
        </Card>
      );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-headline">
            <MapIcon className="h-6 w-6 text-primary" />
            Live Crowd Heatmap - Somnath Temple
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full aspect-[4/3] overflow-hidden rounded-lg border">
          <div ref={mapContainerRef} style={{ height: '100%', width: '100%', backgroundColor: '#000' }}>
            {mapInstanceRef.current && <HeatmapLayer map={mapInstanceRef.current} points={points} />}
          </div>
           <div className="absolute bottom-2 right-2 z-10 bg-background/80 p-2 rounded-md text-xs pointer-events-none">
            <div className="flex items-center gap-2 font-semibold">
              <span>Density:</span>
              <div className="h-2 w-2 rounded-full bg-green-500"></div> Low
              <div className="h-2 w-2 rounded-full bg-yellow-500"></div> Med
              <div className="h-2 w-2 rounded-full bg-red-500"></div> High
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
