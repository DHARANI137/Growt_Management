'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Ticket, 
  Users, 
  Clock, 
  Calendar, 
  TrendingUp, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  BarChart3,
  Activity
} from 'lucide-react';

interface TicketStats {
  total: number;
  booked: number;
  used: number;
  pending: number;
  cancelled: number;
  pilgrimsInside: number;
  totalRevenue: number;
}

interface TimeSlotData {
  slot: string;
  booked: number;
  capacity: number;
  utilization: number;
}

interface CategoryBreakdown {
  category: string;
  count: number;
  percentage: number;
  revenue: number;
}

interface AgeGroupData {
  group: string;
  count: number;
  percentage: number;
}

export default function EnhancedTicketAnalysis() {
  const [ticketStats, setTicketStats] = useState<TicketStats>({
    total: 1247,
    booked: 856,
    used: 312,
    pending: 544,
    cancelled: 79,
    pilgrimsInside: 4582,
    totalRevenue: 89350
  });

  const [timeSlots, setTimeSlots] = useState<TimeSlotData[]>([
    { slot: '6:00-8:00 AM', booked: 180, capacity: 200, utilization: 90 },
    { slot: '8:00-10:00 AM', booked: 195, capacity: 200, utilization: 97.5 },
    { slot: '10:00-12:00 PM', booked: 165, capacity: 200, utilization: 82.5 },
    { slot: '12:00-2:00 PM', booked: 98, capacity: 200, utilization: 49 },
    { slot: '2:00-4:00 PM', booked: 142, capacity: 200, utilization: 71 },
    { slot: '4:00-6:00 PM', booked: 167, capacity: 200, utilization: 83.5 },
    { slot: '6:00-8:00 PM', booked: 189, capacity: 200, utilization: 94.5 }
  ]);

  const [categories, setCategories] = useState<CategoryBreakdown[]>([
    { category: 'General Darshan', count: 425, percentage: 49.7, revenue: 25500 },
    { category: 'VIP Darshan', count: 185, percentage: 21.6, revenue: 37000 },
    { category: 'Special Puja', count: 156, percentage: 18.2, revenue: 18720 },
    { category: 'Festival Pass', count: 90, percentage: 10.5, revenue: 8130 }
  ]);

  const [ageGroups, setAgeGroups] = useState<AgeGroupData[]>([
    { group: 'Children (0-12)', count: 125, percentage: 14.6 },
    { group: 'Youth (13-25)', count: 198, percentage: 23.1 },
    { group: 'Adults (26-50)', count: 312, percentage: 36.4 },
    { group: 'Seniors (51+)', count: 221, percentage: 25.8 }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTicketStats(prev => ({
        ...prev,
        pilgrimsInside: prev.pilgrimsInside + Math.floor(Math.random() * 21) - 10,
        used: prev.used + Math.floor(Math.random() * 3)
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'used': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'cancelled': return <XCircle className="h-4 w-4 text-red-500" />;
      case 'pending': return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'booked': return <Ticket className="h-4 w-4 text-blue-500" />;
      default: return <Activity className="h-4 w-4 text-copper-brown" />;
    }
  };

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 90) return 'text-red-600 bg-red-50';
    if (utilization >= 70) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-primary" />
            Enhanced Ticket Analysis Dashboard
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Key Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              {getStatusIcon('booked')}
            </div>
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
              {ticketStats.booked}
            </p>
            <p className="text-xs text-blue-600 dark:text-blue-400">Booked</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              {getStatusIcon('used')}
            </div>
            <p className="text-2xl font-bold text-green-700 dark:text-green-300">
              {ticketStats.used}
            </p>
            <p className="text-xs text-green-600 dark:text-green-400">Used</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-950 dark:to-yellow-900">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              {getStatusIcon('pending')}
            </div>
            <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">
              {ticketStats.pending}
            </p>
            <p className="text-xs text-yellow-600 dark:text-yellow-400">Pending</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-red-50 to-red-100 dark:from-red-950 dark:to-red-900">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              {getStatusIcon('cancelled')}
            </div>
            <p className="text-2xl font-bold text-red-700 dark:text-red-300">
              {ticketStats.cancelled}
            </p>
            <p className="text-xs text-red-600 dark:text-red-400">Cancelled</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Users className="h-4 w-4 text-purple-500" />
            </div>
            <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
              {ticketStats.pilgrimsInside}
            </p>
            <p className="text-xs text-purple-600 dark:text-purple-400">Inside Now</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="h-4 w-4 text-orange-500" />
            </div>
            <p className="text-2xl font-bold text-orange-700 dark:text-orange-300">
              {Math.round((ticketStats.used / ticketStats.booked) * 100)}%
            </p>
            <p className="text-xs text-orange-600 dark:text-orange-400">Usage Rate</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <span className="text-teal-500 font-bold">₹</span>
            </div>
            <p className="text-2xl font-bold text-teal-700 dark:text-teal-300">
              {(ticketStats.totalRevenue / 1000).toFixed(0)}K
            </p>
            <p className="text-xs text-teal-600 dark:text-teal-400">Revenue</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analysis Tabs */}
      <Tabs defaultValue="timeslots" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="timeslots" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Time Slots
          </TabsTrigger>
          <TabsTrigger value="categories" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Categories
          </TabsTrigger>
          <TabsTrigger value="demographics" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Demographics
          </TabsTrigger>
          <TabsTrigger value="trends" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Trends
          </TabsTrigger>
        </TabsList>

        <TabsContent value="timeslots">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Time Slot Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timeSlots.map((slot, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{slot.slot}</span>
                      <Badge className={getUtilizationColor(slot.utilization)}>
                        {slot.utilization}% Full
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{slot.booked}/{slot.capacity} tickets</span>
                      <span>{slot.capacity - slot.booked} available</span>
                    </div>
                    <Progress value={slot.utilization} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Ticket Category Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {categories.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{category.category}</span>
                      <div className="text-right">
                        <div className="text-sm font-semibold">{category.count} tickets</div>
                        <div className="text-xs text-muted-foreground">₹{category.revenue}</div>
                      </div>
                    </div>
                    <Progress value={category.percentage} className="h-2" />
                    <div className="text-xs text-muted-foreground flex justify-between">
                      <span>{category.percentage}% of total</span>
                      <span>Avg: ₹{Math.round(category.revenue / category.count)}/ticket</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="demographics">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Age Group Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {ageGroups.map((group, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{group.group}</span>
                      <span className="text-sm font-semibold">{group.count} pilgrims</span>
                    </div>
                    <Progress value={group.percentage} className="h-2" />
                    <div className="text-xs text-muted-foreground">
                      {group.percentage}% of total visitors
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Current Trends & Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-green-700 dark:text-green-300">Peak Usage Hours</p>
                    <p className="text-sm text-muted-foreground">
                      Morning slots (6-10 AM) show highest demand with 97.5% utilization.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-blue-700 dark:text-blue-300">Revenue Performance</p>
                    <p className="text-sm text-muted-foreground">
                      VIP Darshan generates highest revenue per ticket (₹200 avg) despite lower volume.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-yellow-700 dark:text-yellow-300">Capacity Optimization</p>
                    <p className="text-sm text-muted-foreground">
                      Lunch time slots (12-2 PM) have 51% available capacity for walk-ins.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-purple-700 dark:text-purple-300">Live Activity</p>
                    <p className="text-sm text-muted-foreground">
                      Currently {ticketStats.pilgrimsInside} pilgrims inside temple premises.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}