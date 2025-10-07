
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type Dustbin = {
  id: string;
  location: string;
  fillLevel: number;
};

const initialBins: Dustbin[] = [
  { id: 'bin-01', location: 'Main Courtyard', fillLevel: 30 },
  { id: 'bin-02', location: 'Prasad Counter', fillLevel: 65 },
  { id: 'bin-03', location: 'Parking Area A', fillLevel: 15 },
];

export default function WasteManagementCard() {
  const [bins, setBins] = useState<Dustbin[]>(initialBins);
  const { toast } = useToast();

  useEffect(() => {
    const interval = setInterval(() => {
      setBins((prevBins) =>
        prevBins.map((bin) => {
          const newFillLevel = Math.min(100, bin.fillLevel + Math.floor(Math.random() * 5) + 1);

          // Check if the bin crosses the 90% threshold
          if (bin.fillLevel <= 90 && newFillLevel > 90) {
            setTimeout(() => {
              toast({
                title: 'Waste Alert: Bin Full',
                description: `Dustbin at ${bin.location} is over 90% full and requires attention.`,
              });
            }, 0);
          }

          return { ...bin, fillLevel: newFillLevel };
        })
      );
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, [toast]);

  const getBarColor = (level: number) => {
    if (level > 85) return 'bg-destructive';
    if (level > 60) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trash2 className="h-5 w-5 text-primary" />
          Waste Management
        </CardTitle>
        <CardDescription>Live dustbin fill levels.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {bins.map((bin) => (
          <div key={bin.id}>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium">{bin.location}</span>
              <span className="text-muted-foreground">{bin.fillLevel}%</span>
            </div>
            <Progress value={bin.fillLevel} indicatorClassName={getBarColor(bin.fillLevel)} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
