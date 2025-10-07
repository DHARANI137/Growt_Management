
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Users, Wifi } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type DensityLevel = 'Low' | 'Moderate' | 'High' | 'Very High';

const getDensityInfo = (level: DensityLevel): { variant: 'default' | 'secondary' | 'destructive', className: string } => {
  switch (level) {
    case 'Low':
      return { variant: 'default', className: 'bg-green-500' };
    case 'Moderate':
      return { variant: 'secondary', className: 'bg-yellow-500' };
    case 'High':
      return { variant: 'destructive', className: 'bg-orange-500' };
    case 'Very High':
      return { variant: 'destructive', className: 'bg-red-500' };
    default:
      return { variant: 'default', className: 'bg-green-500' };
  }
};

const liveFeedImage = PlaceHolderImages.find(img => img.id === 'simulated-camera-feed');
const heatMapImage = PlaceHolderImages.find(img => img.id === 'ai-heatmap');

export function CrowdDensityCard() {
  const [density, setDensity] = useState<DensityLevel>('Moderate');

  useEffect(() => {
    const levels: DensityLevel[] = ['Low', 'Moderate', 'High', 'Very High'];
    const interval = setInterval(() => {
      const newLevel = levels[Math.floor(Math.random() * levels.length)];
      setDensity(newLevel);
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const densityInfo = getDensityInfo(density);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-xl font-headline">
            <Users className="h-6 w-6 text-primary" />
            Crowd Density
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant={densityInfo.variant}>{density}</Badge>
            <div className="relative flex h-3 w-3">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${densityInfo.className}`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 ${densityInfo.className}`}></span>
            </div>
          </div>
        </div>
        <CardDescription>Live simulation of crowd levels</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="live">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="live">Live Feed</TabsTrigger>
            <TabsTrigger value="heatmap">AI Heatmap</TabsTrigger>
          </TabsList>
          <TabsContent value="live" className="mt-4">
            <div className="aspect-video w-full overflow-hidden rounded-lg border">
              {liveFeedImage && (
                <Image
                  src={liveFeedImage.imageUrl}
                  alt="Simulated live camera feed"
                  width={600}
                  height={400}
                  className="h-full w-full object-cover"
                  data-ai-hint={liveFeedImage.imageHint}
                />
              )}
            </div>
          </TabsContent>
          <TabsContent value="heatmap" className="mt-4">
            <div className="aspect-video w-full overflow-hidden rounded-lg border">
              {heatMapImage && (
                <Image
                  src={heatMapImage.imageUrl}
                  alt="AI generated heatmap"
                  width={600}
                  height={400}
                  className="h-full w-full object-cover"
                  data-ai-hint={heatMapImage.imageHint}
                />
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
