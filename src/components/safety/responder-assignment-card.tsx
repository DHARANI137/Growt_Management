import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ResponderAssignment } from '@/types/safety';

interface ResponderAssignmentCardProps {
  assignment: ResponderAssignment;
}

export function ResponderAssignmentCard({ assignment }: ResponderAssignmentCardProps) {
  const statusColor = {
    assigned: 'bg-gradient-to-r from-sacred-blue/20 to-divine-teal/15 text-sacred-blue border border-sacred-blue/30',
    'en-route': 'bg-gradient-to-r from-temple-gold/20 to-saffron/15 text-temple-gold border border-temple-gold/30',
    arrived: 'bg-gradient-to-r from-emerald-green/20 to-divine-teal/15 text-emerald-green border border-emerald-green/30',
    completed: 'bg-gradient-to-r from-spiritual-purple/20 to-lotus-pink/15 text-spiritual-purple border border-spiritual-purple/30',
  }[assignment.status];

  const responderTypeIcon = {
    medical: '🚑',
    fire: '🚒',
    security: '👮',
  }[assignment.responderType];

  return (
    <Card className="w-full temple-card bg-gradient-to-br from-card to-muted/50 border border-saffron/30">
      <CardHeader>
        <CardTitle className="flex justify-between items-center text-foreground">
          <span>
            {responderTypeIcon} Responder #{assignment.responderId.slice(-4)}
          </span>
          <Badge variant="outline" className={statusColor}>
            {assignment.status.toUpperCase()}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <p>
            <span className="text-sm text-muted-foreground">Alert ID: </span>
            #{assignment.alertId.slice(-4)}
          </p>
          <p>
            <span className="text-sm text-muted-foreground">ETA: </span>
            {assignment.eta} minutes
          </p>
          <p>
            <span className="text-sm text-muted-foreground">Assigned: </span>
            {new Date(assignment.assignedAt).toLocaleString()}
          </p>
          <p className="text-sm text-muted-foreground">
            Location: {assignment.location.lat.toFixed(6)}, {assignment.location.lng.toFixed(6)}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}