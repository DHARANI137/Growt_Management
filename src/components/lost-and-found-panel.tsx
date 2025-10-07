
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Search, MapPin, Tag, User, Phone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const mockReports = [
  {
    id: 'LF-16952184',
    reportType: 'Lost Item',
    description: 'A blue backpack with a keychain attached. Contains books and a water bottle.',
    lastSeenLocation: 'Near the Prasad counter',
    contactInfo: '9876543210',
    status: 'Searching',
  },
  {
    id: 'LF-16952101',
    reportType: 'Lost Person',
    description: 'An elderly woman, around 70 years old, wearing a pink saree. Her name is Sita Devi.',
    lastSeenLocation: 'Main temple entrance',
    contactInfo: '8765432109',
    status: 'Potential Match Found',
  },
  {
    id: 'LF-16952055',
    reportType: 'Lost Item',
    description: 'iPhone 14 Pro, space black color, in a clear case.',
    lastSeenLocation: 'West corridor shoe stand',
    contactInfo: '7654321098',
    status: 'Resolved',
  },
];

export default function LostAndFoundPanel() {
  const getStatusVariant = (status: string) => {
    if (status === 'Resolved') return 'default';
    if (status === 'Potential Match Found') return 'secondary';
    return 'outline';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-headline">
          <Search className="h-6 w-6 text-primary" />
          Lost & Found Reports
        </CardTitle>
        <CardDescription>Active and historical reports from pilgrims.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockReports.map((report) => (
          <div key={report.id} className="p-4 border rounded-lg bg-muted/20">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                   <Badge variant={getStatusVariant(report.status)}>{report.status}</Badge>
                   <span className="text-sm font-semibold">{report.reportType}</span>
                </div>
                <p className="font-mono text-xs text-muted-foreground mt-1">{report.id}</p>
              </div>
              <div className="flex gap-2">
                {report.status !== 'Resolved' && <Button size="sm">Mark as Resolved</Button>}
              </div>
            </div>
            <p className="mt-2 text-sm">{report.description}</p>
            <div className="mt-2 text-xs text-muted-foreground space-y-1">
                <div className="flex items-center gap-2"><MapPin className="h-3 w-3" /> Last seen: {report.lastSeenLocation}</div>
                <div className="flex items-center gap-2"><Phone className="h-3 w-3" /> Contact: {report.contactInfo}</div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
