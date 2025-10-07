import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Loader2 } from 'lucide-react';
import { toast } from '../ui/use-toast';
import { PanicAlert } from '@/types/safety';

interface PanicAlertCardProps {
  isPilgrim?: boolean;
  onTriggerAlert?: () => Promise<void>;
  alert?: PanicAlert;
}

export function PanicAlertCard({ isPilgrim, onTriggerAlert, alert }: PanicAlertCardProps) {
  const [isTriggering, setIsTriggering] = useState(false);

  const handleTriggerAlert = async () => {
    if (!onTriggerAlert) return;
    setIsTriggering(true);
    try {
      await onTriggerAlert();
      toast({
        title: "SOS Alert Triggered",
        description: "Help is on the way. Stay calm and follow the instructions.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to trigger alert. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsTriggering(false);
    }
  };

  if (isPilgrim) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Emergency SOS</CardTitle>
        </CardHeader>
        <CardContent>
          <Button 
            variant="destructive" 
            className="w-full" 
            onClick={handleTriggerAlert}
            disabled={isTriggering}
          >
            {isTriggering ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            Trigger SOS Alert
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!alert) return null;

  return (
    <Card className={`w-full border-l-4 ${
      alert.priority === 'high' ? 'border-l-red-500' :
      alert.priority === 'medium' ? 'border-l-yellow-500' :
      'border-l-blue-500'
    }`}>
      <CardHeader>
        <CardTitle className="flex justify-between">
          <span>Alert #{alert.id?.slice(-4)}</span>
          <span className={`text-sm px-2 py-1 rounded-full ${
            alert.status === 'active' ? 'bg-red-100 text-red-800' :
            alert.status === 'assigned' ? 'bg-yellow-100 text-yellow-800' :
            'bg-green-100 text-green-800'
          }`}>
            {alert.status}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <p><strong>Time:</strong> {new Date(alert.timestamp).toLocaleString()}</p>
          <p><strong>Location:</strong> {alert.location.lat.toFixed(6)}, {alert.location.lng.toFixed(6)}</p>
          {alert.description && (
            <p><strong>Description:</strong> {alert.description}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}