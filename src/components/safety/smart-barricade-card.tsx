import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Barricade } from '@/types/safety';

interface SmartBarricadeCardProps {
  barricade: Barricade;
  isAuthority?: boolean;
  onOverride?: (barricadeId: string, status: 'open' | 'caution' | 'closed') => Promise<void>;
}

export function SmartBarricadeCard({ barricade, isAuthority, onOverride }: SmartBarricadeCardProps) {
  const statusColor = {
    open: 'bg-green-100 text-green-800',
    caution: 'bg-yellow-100 text-yellow-800',
    closed: 'bg-red-100 text-red-800',
  }[barricade.status];

  const handleOverride = async (status: 'open' | 'caution' | 'closed') => {
    if (!onOverride) return;
    await onOverride(barricade.id, status);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>Barricade {barricade.id.slice(-4)}</span>
          <Badge variant="outline" className={statusColor}>
            {barricade.status.toUpperCase()}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Crowd Density</p>
            <div className="w-full bg-lotus-pink/30 border border-deep-vermillion/40 rounded-full h-2.5 mt-1">
              <div
                className={`h-2.5 rounded-full ${
                  barricade.crowdDensity > 80 ? 'bg-red-500' :
                  barricade.crowdDensity > 50 ? 'bg-yellow-500' :
                  'bg-green-500'
                }`}
                style={{ width: `${barricade.crowdDensity}%` }}
              />
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            Last Updated: {new Date(barricade.lastUpdated).toLocaleString()}
          </p>

          {isAuthority && (
            <div className="flex gap-2 mt-4">
              <Button
                size="sm"
                variant={barricade.status === 'open' ? 'default' : 'outline'}
                onClick={() => handleOverride('open')}
                disabled={barricade.status === 'open'}
              >
                Open
              </Button>
              <Button
                size="sm"
                variant={barricade.status === 'caution' ? 'default' : 'outline'}
                onClick={() => handleOverride('caution')}
                disabled={barricade.status === 'caution'}
              >
                Caution
              </Button>
              <Button
                size="sm"
                variant={barricade.status === 'closed' ? 'destructive' : 'outline'}
                onClick={() => handleOverride('closed')}
                disabled={barricade.status === 'closed'}
              >
                Close
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}