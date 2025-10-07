import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { MedicalStation } from '@/types/safety';

interface MedicalMapProps {
  stations: MedicalStation[];
  activeAlertLocation?: { lat: number; lng: number } | null;
}

export function MedicalMap({ stations, activeAlertLocation }: MedicalMapProps) {
  const [nearestStation, setNearestStation] = useState<MedicalStation | null>(null);

  useEffect(() => {
    if (activeAlertLocation) {
      // Find nearest available station
      const available = stations.filter(s => s.status === 'available');
      if (available.length > 0) {
        const nearest = available.reduce((prev, curr) => {
          const prevDist = getDistance(activeAlertLocation, prev.location);
          const currDist = getDistance(activeAlertLocation, curr.location);
          return prevDist < currDist ? prev : curr;
        });
        setNearestStation(nearest);
      }
    } else {
      setNearestStation(null);
    }
  }, [activeAlertLocation, stations]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Medical Assistance Map</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {stations.map(station => (
            <StationCard
              key={station.id}
              station={station}
              isNearest={station.id === nearestStation?.id}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function StationCard({ station, isNearest }: { station: MedicalStation; isNearest: boolean }) {
  const statusColor = station.status === 'available' ? 'text-green-600' : 'text-red-600';
  const capacityPercent = (station.currentPatients / station.capacity) * 100;

  return (
    <div className={`p-4 rounded-lg border ${isNearest ? 'border-blue-500 bg-blue-50' : ''}`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium">
            {station.name}
            {isNearest && <span className="ml-2 text-blue-600">(Nearest)</span>}
          </h3>
          <p className="text-sm text-muted-foreground">
            Type: {station.type}
          </p>
        </div>
        <span className={`text-sm font-medium ${statusColor}`}>
          {station.status.toUpperCase()}
        </span>
      </div>
      
      <div className="mt-2">
        <div className="text-sm text-muted-foreground">Capacity</div>
        <div className="w-full bg-sandalwood-cream border border-sacred-saffron/30 rounded-full h-2 mt-1">
          <div
            className={`h-2 rounded-full ${
              capacityPercent > 90 ? 'bg-red-500' :
              capacityPercent > 70 ? 'bg-yellow-500' :
              'bg-green-500'
            }`}
            style={{ width: `${capacityPercent}%` }}
          />
        </div>
        <div className="text-sm mt-1">
          {station.currentPatients} / {station.capacity} patients
        </div>
      </div>
    </div>
  );
}

function getDistance(
  point1: { lat: number; lng: number },
  point2: { lat: number; lng: number }
): number {
  // Simple Euclidean distance for demo
  const dx = point1.lat - point2.lat;
  const dy = point1.lng - point2.lng;
  return Math.sqrt(dx * dx + dy * dy);
}