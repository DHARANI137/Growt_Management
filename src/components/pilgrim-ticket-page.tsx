
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TicketBookingPanel from './ticket-booking-panel';
import EnhancedTicketAnalysis from './enhanced-ticket-analysis';
import { Ticket, BarChart3 } from 'lucide-react';

export default function TicketPage() {
  return (
    <div className="p-6 space-y-6">
      <Card className="bg-gradient-to-r from-orange-100 via-amber-100 to-yellow-100 border-2 border-orange-300 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-t-lg">
            <CardTitle className="flex items-center gap-3 text-2xl font-heading">
                <div className="p-2 bg-white/20 rounded-full">
                  <Ticket className="h-8 w-8" />
                </div>
                🏛️ Sacred Darshan Services
            </CardTitle>
            <CardDescription className="text-orange-100 text-lg">
              Complete darshan booking and analysis dashboard for devoted pilgrims.
            </CardDescription>
        </CardHeader>
      </Card>
      
      <Tabs defaultValue="booking" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-gradient-to-r from-orange-200 to-amber-200 p-1 rounded-xl border-2 border-orange-300">
          <TabsTrigger 
            value="booking" 
            className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-amber-500 data-[state=active]:text-white text-red-900 font-semibold py-3 rounded-lg transition-all duration-300"
          >
            <Ticket className="h-5 w-5" />
            🎫 Book Darshan
          </TabsTrigger>
          <TabsTrigger 
            value="analysis" 
            className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-amber-500 data-[state=active]:text-white text-red-900 font-semibold py-3 rounded-lg transition-all duration-300"
          >
            <BarChart3 className="h-5 w-5" />
            📊 Booking Analysis
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="booking" className="mt-6">
          <TicketBookingPanel />
        </TabsContent>
        
        <TabsContent value="analysis" className="mt-6">
          <EnhancedTicketAnalysis />
        </TabsContent>
      </Tabs>
    </div>
  );
}
