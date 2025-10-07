
'use client';

import { useState } from 'react';
import { Siren, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

export default function SOSPage() {
  const [triggered, setTriggered] = useState(false);
  const [location, setLocation] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSOSTrigger = () => {
    // In a real app, you would also send this to a backend/Firebase
    setTriggered(true);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const locString = `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`;
          setLocation(locString);
          toast({
            title: "SOS Signal Sent!",
            description: `Help is on the way to your location: ${locString}`,
          });
        },
        () => {
          setLocation('Location access denied.');
           toast({
            variant: "destructive",
            title: "SOS Signal Sent!",
            description: "Could not get your location, but help has been dispatched.",
          });
        }
      );
    } else {
      setLocation('Geolocation not supported.');
       toast({
        variant: "destructive",
        title: "SOS Signal Sent!",
        description: "Could not get your location, but help has been dispatched.",
      });
    }
  };

  if (triggered) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
        <ShieldCheck className="h-24 w-24 text-green-500 animate-pulse" />
        <h1 className="text-3xl font-bold mt-4">Help is On The Way</h1>
        <p className="text-muted-foreground mt-2">
          Your SOS request has been received by the temple authorities.
        </p>
        <p className="text-sm mt-1">{location || 'Getting your location...'}</p>
        <Button onClick={() => setTriggered(false)} className="mt-8">
          Cancel SOS (If Resolved)
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md text-center">
            <CardHeader>
                <Siren className="mx-auto h-12 w-12 text-destructive"/>
                <CardTitle className="text-2xl">Emergency SOS</CardTitle>
                <CardDescription>
                    Press and hold the button below only in a genuine emergency. Your location will be shared with temple authorities.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <Button
                    onClick={handleSOSTrigger}
                    variant="destructive"
                    className="w-48 h-48 rounded-full text-2xl font-bold flex flex-col shadow-2xl active:scale-95 transition-transform"
                >
                    <Siren className="h-16 w-16" />
                    SOS
                </Button>
            </CardContent>
        </Card>
    </div>
  );
}
