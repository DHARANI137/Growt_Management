'use client';

import { useState, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { 
  CalendarDays, 
  PlusCircle, 
  Edit, 
  Trash2, 
  Bell, 
  Loader2,
  Clock,
  Users,
  MapPin,
  Ticket,
  Calendar,
  Filter,
  Search,
  BarChart3,
  TrendingUp,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Activity,
  Star,
  Sparkles,
  Zap,
  Award,
  TrendingUp as Target
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from 'recharts';

// Event Coordination Center UI Upgrade - Enhanced animated counter component
const AnimatedCounter = ({ value, duration = 1000 }: { value: number; duration?: number }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setDisplayValue(Math.floor(progress * value));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);

  return <span>{displayValue.toLocaleString()}</span>;
};

// Enhanced mock data with more details for better UI
const initialEvents = [
  // Upcoming Events
  { 
    id: 'evt_2025_01', 
    name: 'Maha Shivaratri Celebration', 
    price: 300, 
    total_capacity: 6000, 
    sold: 3500, 
    status: 'active',
    date: '2025-02-26',
    time: '06:00 AM',
    location: 'Main Temple Complex',
    category: 'Festival',
    description: 'Grand celebration with special pujas and cultural programs'
  },
  { 
    id: 'evt_2025_02', 
    name: 'Ram Navami Special Darshan', 
    price: 250, 
    total_capacity: 5000, 
    sold: 2000, 
    status: 'active',
    date: '2025-04-06',
    time: '05:30 AM',
    location: 'Sanctum Sanctorum',
    category: 'Festival',
    description: 'Special darshan and abhishek ceremony'
  },
  { 
    id: 'evt_2025_03', 
    name: 'Ganga Aarti Evening', 
    price: 100, 
    total_capacity: 2500, 
    sold: 500, 
    status: 'active',
    date: '2025-11-15',
    time: '07:00 PM',
    location: 'Temple Ghat',
    category: 'Spiritual',
    description: 'Evening aarti with devotional music'
  },
  { 
    id: 'evt_2025_04', 
    name: 'Spiritual Discourse Series', 
    price: 0, 
    total_capacity: 800, 
    sold: 350, 
    status: 'active',
    date: '2025-12-01',
    time: '10:00 AM',
    location: 'Prayer Hall',
    category: 'Education',
    description: 'Weekly spiritual discourse by renowned saints'
  },
  { 
    id: 'evt_2025_05', 
    name: 'Temple Heritage Walk', 
    price: 50, 
    total_capacity: 300, 
    sold: 180, 
    status: 'active',
    date: '2025-12-08',
    time: '09:00 AM',
    location: 'Temple Grounds',
    category: 'Cultural',
    description: 'Guided tour of temple architecture and history'
  },
  
  // Ongoing Events
  { 
    id: 'evt_2025_06', 
    name: 'Daily Prasadam Distribution', 
    price: 0, 
    total_capacity: 1000, 
    sold: 950, 
    status: 'ongoing',
    date: '2025-10-04',
    time: '12:00 PM',
    location: 'Community Hall',
    category: 'Service',
    description: 'Free meal service for pilgrims and devotees'
  },
  { 
    id: 'evt_2025_07', 
    name: 'Morning Meditation Session', 
    price: 0, 
    total_capacity: 200, 
    sold: 150, 
    status: 'ongoing',
    date: '2025-10-04',
    time: '06:00 AM',
    location: 'Meditation Garden',
    category: 'Spiritual',
    description: 'Daily guided meditation and yoga'
  },
  
  // Completed Events
  { 
    id: 'evt_2025_08', 
    name: 'Janmashtami Celebration', 
    price: 200, 
    total_capacity: 4000, 
    sold: 4000, 
    status: 'completed',
    date: '2025-08-26',
    time: '11:30 PM',
    location: 'Main Temple',
    category: 'Festival',
    description: 'Complete celebration with midnight aarti'
  },
  { 
    id: 'evt_2025_09', 
    name: 'Guru Purnima Satsang', 
    price: 150, 
    total_capacity: 2000, 
    sold: 1800, 
    status: 'completed',
    date: '2025-07-13',
    time: '06:00 PM',
    location: 'Open Courtyard',
    category: 'Festival',
    description: 'Special satsang honoring spiritual teachers'
  }
];

type Event = typeof initialEvents[0];

const eventSchema = z.object({
  name: z.string().min(3, 'Event name must be at least 3 characters'),
  price: z.coerce.number().min(0, 'Price must be a positive number'),
  total_capacity: z.coerce.number().min(1, 'Capacity must be at least 1'),
});

type EventFormValues = z.infer<typeof eventSchema>;

export default function EventsPanel() {
  const [events, setEvents] = useState(initialEvents);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [activeView, setActiveView] = useState<'cards' | 'calendar'>('cards');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const form = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
  });

  const handleDialogOpen = (event?: Event) => {
    if (event) {
      setEditingEvent(event);
      form.reset({
        name: event.name,
        price: event.price,
        total_capacity: event.total_capacity
      });
    } else {
      setEditingEvent(null);
      form.reset({ name: '', price: 0, total_capacity: 100 });
    }
    setIsDialogOpen(true);
  };
  
  const onSubmit: SubmitHandler<EventFormValues> = async (data) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (editingEvent) {
      // Update existing event
      setEvents(events.map(e => e.id === editingEvent.id ? { ...e, ...data } : e));
      toast({ title: "Event Updated", description: `${data.name} has been successfully updated.` });
    } else {
      // Add new event
      const newEvent: Event = {
        id: `evt_${Date.now()}`,
        ...data,
        sold: 0,
        status: 'active',
        date: new Date().toISOString().split('T')[0],
        time: '10:00 AM',
        location: 'Main Temple',
        category: 'Festival',
        description: 'New event created through Event Coordination Center'
      };
      setEvents([...events, newEvent]);
      toast({ title: "Event Created", description: `${data.name} has been successfully added.` });
    }

    setIsSubmitting(false);
    setIsDialogOpen(false);
  };

  const toggleEventStatus = (eventId: string) => {
    setEvents(events.map(e => e.id === eventId ? { ...e, status: e.status === 'active' ? 'inactive' : 'active' } : e));
    toast({ title: "Status Updated", description: "Event booking status has been changed." });
  };
  
  const deleteEvent = (eventId: string) => {
     if (window.confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
        setEvents(events.filter(e => e.id !== eventId));
        toast({ variant: 'destructive', title: "Event Deleted", description: "The event has been permanently removed." });
     }
  };
  
  const sendNotification = (eventName: string) => {
    toast({
        title: "Sending Notification...",
        description: `Notifying pilgrims about the ${eventName} event.`
    })
    // In a real app, this would trigger a Cloud Function
  }

  // Filtering logic
  const filteredEvents = events.filter(event => {
    const matchesSearch = searchTerm === '' || 
      event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || event.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || event.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Statistics
  const totalEvents = events.length;
  const activeEvents = events.filter(e => e.status === 'active').length;
  const ongoingEvents = events.filter(e => e.status === 'ongoing').length;
  const completedEvents = events.filter(e => e.status === 'completed').length;
  const totalCapacity = events.reduce((sum, e) => sum + e.total_capacity, 0);
  const totalSold = events.reduce((sum, e) => sum + e.sold, 0);
  
  // Chart data
  const categoryData = events.reduce((acc, event) => {
    acc[event.category] = (acc[event.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const chartData = Object.entries(categoryData).map(([category, count]) => ({
    name: category,
    count,
    color: category === 'Festival' ? '#ef4444' : 
           category === 'Cultural' ? '#f97316' :
           category === 'Education' ? '#eab308' : 
           category === 'Service' ? '#22c55e' :
           category === 'Spiritual' ? '#8b5cf6' : '#3b82f6'
  }));

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return { color: 'bg-green-500 text-white', label: 'Accepting Bookings', icon: CheckCircle };
      case 'ongoing':
        return { color: 'bg-blue-500 text-white animate-pulse', label: 'In Progress', icon: Clock };
      case 'completed':
        return { color: 'bg-gray-500 text-white', label: 'Completed', icon: XCircle };
      default:
        return { color: 'bg-gray-400 text-white', label: 'Unknown', icon: AlertCircle };
    }
  };

  const getOccupancyColor = (sold: number, capacity: number) => {
    const percentage = (sold / capacity) * 100;
    if (percentage >= 90) return 'text-red-600 bg-red-50';
    if (percentage >= 70) return 'text-orange-600 bg-orange-50';
    if (percentage >= 50) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  return (
    <div className="space-y-8">
      {/* Event Coordination Center UI Upgrade - Advanced Stats Dashboard with Animations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="group relative overflow-hidden bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-green-500/5 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center space-x-1 text-emerald-600">
                <Sparkles className="h-4 w-4 animate-pulse" />
                <span className="text-xs font-semibold">ACTIVE</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-emerald-700 tracking-tight">
                <AnimatedCounter value={activeEvents} />
              </p>
              <p className="text-sm font-medium text-emerald-600/80">Active Events</p>
              <div className="w-full bg-emerald-100 rounded-full h-2 mt-3">
                <div className="bg-gradient-to-r from-emerald-400 to-green-500 h-2 rounded-full transition-all duration-1000" 
                     style={{ width: `${(activeEvents / totalEvents) * 100}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="group relative overflow-hidden bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-50 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-sky-500/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Zap className="h-6 w-6 text-white animate-pulse" />
              </div>
              <div className="flex items-center space-x-1 text-blue-600">
                <Clock className="h-4 w-4 animate-spin" />
                <span className="text-xs font-semibold">LIVE</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-blue-700 tracking-tight">
                <AnimatedCounter value={ongoingEvents} />
              </p>
              <p className="text-sm font-medium text-blue-600/80">In Progress</p>
              <div className="w-full bg-blue-100 rounded-full h-2 mt-3">
                <div className="bg-gradient-to-r from-blue-400 to-indigo-500 h-2 rounded-full animate-pulse transition-all duration-1000" 
                     style={{ width: `${(ongoingEvents / totalEvents) * 100}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="group relative overflow-hidden bg-gradient-to-br from-purple-50 via-violet-50 to-fuchsia-50 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-violet-500/5 to-fuchsia-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-fuchsia-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center space-x-1 text-purple-600">
                <TrendingUp className="h-4 w-4" />
                <span className="text-xs font-semibold">RATE</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-purple-700 tracking-tight">
                <AnimatedCounter value={Math.round((totalSold / totalCapacity) * 100)} />%
              </p>
              <p className="text-sm font-medium text-purple-600/80">Avg Occupancy</p>
              <div className="w-full bg-purple-100 rounded-full h-2 mt-3">
                <div className="bg-gradient-to-r from-purple-400 to-fuchsia-500 h-2 rounded-full transition-all duration-1000" 
                     style={{ width: `${(totalSold / totalCapacity) * 100}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="group relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-yellow-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center space-x-1 text-orange-600">
                <Star className="h-4 w-4 animate-pulse" />
                <span className="text-xs font-semibold">TOTAL</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-orange-700 tracking-tight">
                <AnimatedCounter value={totalSold} />
              </p>
              <p className="text-sm font-medium text-orange-600/80">Total Bookings</p>
              <div className="w-full bg-orange-100 rounded-full h-2 mt-3">
                <div className="bg-gradient-to-r from-orange-400 to-amber-500 h-2 rounded-full transition-all duration-1000" 
                     style={{ width: `${(totalSold / (totalCapacity || 1)) * 100}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Event Coordination Center UI Upgrade - Advanced Analytics Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Enhanced Event Categories with Modern Donut Chart */}
        <Card className="group bg-gradient-to-br from-slate-50 to-gray-50 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.01]">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3 text-lg font-bold">
                <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <BarChart3 className="h-5 w-5 text-white" />
                </div>
                Event Categories
              </CardTitle>
              <Badge className="bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border-0">
                {chartData.length} Types
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="relative">
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <defs>
                    {chartData.map((entry, index) => (
                      <linearGradient key={`gradient-${index}`} id={`gradient-${index}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor={entry.color} />
                        <stop offset="100%" stopColor={entry.color} stopOpacity={0.6} />
                      </linearGradient>
                    ))}
                  </defs>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="count"
                    animationBegin={0}
                    animationDuration={1000}
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={`url(#gradient-${index})`} stroke={entry.color} strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload[0]) {
                        return (
                          <div className="bg-white p-3 rounded-lg shadow-xl border border-gray-200">
                            <p className="font-semibold text-gray-800">{payload[0].name}</p>
                            <p className="text-sm text-gray-600">{payload[0].value} events</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-800">
                    <AnimatedCounter value={totalEvents} />
                  </p>
                  <p className="text-xs text-gray-500 font-medium">Total Events</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {chartData.map((item, index) => (
                <div key={index} className="flex items-center gap-2 p-2 rounded-lg bg-white/50 hover:bg-white/80 transition-colors duration-200">
                  <div 
                    className="w-3 h-3 rounded-full shadow-sm animate-pulse"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="flex-1">
                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    <p className="text-xs text-gray-500">{item.count} events</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Enhanced Booking Performance with Gradient Bars */}
        <Card className="group bg-gradient-to-br from-emerald-50 to-teal-50 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.01]">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3 text-lg font-bold">
                <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                Booking Trends
              </CardTitle>
              <Badge className="bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 border-0">
                Live Data
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={filteredEvents.slice(0, 6)} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                <defs>
                  <linearGradient id="soldGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                  <linearGradient id="capacityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e5e7eb" />
                    <stop offset="100%" stopColor="#d1d5db" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  angle={-35} 
                  textAnchor="end" 
                  height={80}
                  interval={0}
                  fontSize={12}
                  tick={{ fill: '#6b7280' }}
                />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload[0]) {
                      return (
                        <div className="bg-white p-4 rounded-xl shadow-2xl border border-gray-200">
                          <p className="font-bold text-gray-800 mb-2">{label}</p>
                          <div className="space-y-1">
                            <p className="text-sm text-emerald-600">
                              <span className="font-medium">Sold:</span> {payload[0].value?.toLocaleString()}
                            </p>
                            <p className="text-sm text-gray-500">
                              <span className="font-medium">Capacity:</span> {payload[1]?.value?.toLocaleString()}
                            </p>
                            <p className="text-sm text-blue-600">
                              <span className="font-medium">Occupancy:</span> {Math.round((Number(payload[0].value) / Number(payload[1]?.value)) * 100)}%
                            </p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="sold" fill="url(#soldGradient)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="total_capacity" fill="url(#capacityGradient)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* New: Event Timeline & Performance Metrics */}
        <Card className="group bg-gradient-to-br from-violet-50 to-purple-50 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.01]">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3 text-lg font-bold">
                <div className="p-2 bg-gradient-to-r from-violet-500 to-purple-500 rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Activity className="h-5 w-5 text-white" />
                </div>
                Performance Metrics
              </CardTitle>
              <Badge className="bg-gradient-to-r from-violet-100 to-purple-100 text-violet-700 border-0">
                Analytics
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-0 space-y-6">
            {/* Key Performance Indicators */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/60 rounded-xl border border-violet-100 hover:bg-white/80 transition-colors duration-200">
                <div className="flex items-center gap-3 mb-2">
                  <Star className="h-4 w-4 text-violet-500" />
                  <span className="text-xs font-semibold text-violet-600 uppercase tracking-wide">Success Rate</span>
                </div>
                <p className="text-2xl font-bold text-violet-700">
                  <AnimatedCounter value={Math.round((completedEvents / totalEvents) * 100)} />%
                </p>
              </div>
              
              <div className="p-4 bg-white/60 rounded-xl border border-purple-100 hover:bg-white/80 transition-colors duration-200">
                <div className="flex items-center gap-3 mb-2">
                  <Zap className="h-4 w-4 text-purple-500" />
                  <span className="text-xs font-semibold text-purple-600 uppercase tracking-wide">Revenue</span>
                </div>
                <p className="text-lg font-bold text-purple-700">
                  ₹<AnimatedCounter value={events.reduce((sum, e) => sum + (e.sold * e.price), 0)} />
                </p>
              </div>
            </div>

            {/* Status Distribution */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Target className="h-4 w-4" />
                Event Status Distribution
              </h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-white/40 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">Active</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-emerald-400 to-green-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${(activeEvents / totalEvents) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-emerald-600">{activeEvents}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-2 bg-white/40 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">Ongoing</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-400 to-indigo-500 h-2 rounded-full animate-pulse transition-all duration-1000"
                        style={{ width: `${(ongoingEvents / totalEvents) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-blue-600">{ongoingEvents}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-2 bg-white/40 rounded-lg">
                  <span className="text-sm font-medium text-gray-600">Completed</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-gray-400 to-gray-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${(completedEvents / totalEvents) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-gray-600">{completedEvents}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Event Coordination Center UI Upgrade - Advanced Control Panel */}
      <Card className="bg-gradient-to-br from-white to-gray-50/50 border-0 shadow-2xl hover:shadow-3xl transition-all duration-500">
        <CardHeader className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-t-lg">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl shadow-lg">
                <CalendarDays className="h-7 w-7 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-white tracking-tight">
                  Event Coordination Center
                </CardTitle>
                <CardDescription className="text-indigo-100 text-base mt-1">
                  Advanced event management with real-time analytics and intelligent automation
                </CardDescription>
              </div>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  onClick={() => handleDialogOpen()} 
                  className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30 hover:scale-105 shadow-xl hover:shadow-2xl transition-all duration-300 px-6 py-3"
                  variant="outline"
                >
                  <PlusCircle className="mr-2 h-5 w-5" />
                  <span className="font-semibold">Create New Event</span>
                  <Sparkles className="ml-2 h-4 w-4 animate-pulse" />
                </Button>
              </DialogTrigger>
              <DialogContent className="temple-card">
                <DialogHeader>
                  <DialogTitle>{editingEvent ? 'Edit Event' : 'Add New Event'}</DialogTitle>
                  <DialogDescription>
                    Fill in the details below to {editingEvent ? 'update the' : 'create a new'} event.
                  </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Event Name</FormLabel>
                        <FormControl><Input placeholder="e.g., Special Diwali Darshan" {...field} className="temple-card" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={form.control} name="price" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Ticket Price (₹)</FormLabel>
                          <FormControl><Input type="number" {...field} className="temple-card" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="total_capacity" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Total Capacity</FormLabel>
                          <FormControl><Input type="number" {...field} className="temple-card" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button type="button" variant="outline" className="temple-card">Cancel</Button>
                      </DialogClose>
                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                      >
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {editingEvent ? 'Save Changes' : 'Create Event'}
                      </Button>
                    </DialogFooter>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Event Coordination Center UI Upgrade - Advanced Search & Filter Controls */}
          <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 p-6 rounded-2xl border border-gray-100 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg">
                <Search className="h-4 w-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Smart Event Discovery</h3>
              <Badge className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 border-0">
                {filteredEvents.length} Results
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Enhanced Search Input */}
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors duration-200" />
                <Input
                  placeholder="Search events, categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-11 h-12 bg-white border-gray-200 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                  >
                    <XCircle className="h-4 w-4" />
                  </button>
                )}
              </div>
              
              {/* Status Filter with Enhanced UI */}
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-12 bg-white border-gray-200 focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-emerald-500" />
                    <SelectValue placeholder="Event Status" />
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-xl border-0 shadow-2xl">
                  <SelectItem value="all" className="rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-gray-400" />
                      All Status
                    </div>
                  </SelectItem>
                  <SelectItem value="active" className="rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-400" />
                      Active Events
                    </div>
                  </SelectItem>
                  <SelectItem value="ongoing" className="rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                      In Progress
                    </div>
                  </SelectItem>
                  <SelectItem value="completed" className="rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-gray-400" />
                      Completed
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              
              {/* Category Filter with Enhanced UI */}
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="h-12 bg-white border-gray-200 focus:border-purple-300 focus:ring-2 focus:ring-purple-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-purple-500" />
                    <SelectValue placeholder="Event Category" />
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-xl border-0 shadow-2xl">
                  <SelectItem value="all" className="rounded-lg">All Categories</SelectItem>
                  <SelectItem value="Festival" className="rounded-lg">🎉 Festival</SelectItem>
                  <SelectItem value="Cultural" className="rounded-lg">🎨 Cultural</SelectItem>
                  <SelectItem value="Education" className="rounded-lg">📚 Education</SelectItem>
                  <SelectItem value="Service" className="rounded-lg">🤝 Service</SelectItem>
                  <SelectItem value="Spiritual" className="rounded-lg">🧘 Spiritual</SelectItem>
                </SelectContent>
              </Select>
              
              {/* Enhanced Clear Button */}
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setCategoryFilter('all');
                }}
                className="h-12 bg-white border-gray-200 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 hover:border-red-200 hover:text-red-600 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 group"
              >
                <XCircle className="h-4 w-4 mr-2 group-hover:animate-spin" />
                Clear All Filters
                <Sparkles className="h-3 w-3 ml-2 opacity-50" />
              </Button>
            </div>

            {/* Quick Filter Tags */}
            {(searchTerm || statusFilter !== 'all' || categoryFilter !== 'all') && (
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-600 font-medium">Active Filters:</span>
                {searchTerm && (
                  <Badge 
                    variant="outline" 
                    className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 cursor-pointer transition-colors duration-200"
                    onClick={() => setSearchTerm('')}
                  >
                    Search: "{searchTerm}" ×
                  </Badge>
                )}
                {statusFilter !== 'all' && (
                  <Badge 
                    variant="outline" 
                    className="bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 cursor-pointer transition-colors duration-200"
                    onClick={() => setStatusFilter('all')}
                  >
                    Status: {statusFilter} ×
                  </Badge>
                )}
                {categoryFilter !== 'all' && (
                  <Badge 
                    variant="outline" 
                    className="bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100 cursor-pointer transition-colors duration-200"
                    onClick={() => setCategoryFilter('all')}
                  >
                    Category: {categoryFilter} ×
                  </Badge>
                )}
              </div>
            )}
          </div>

          {/* Event Coordination Center UI Upgrade - Advanced Events Display */}
          <div className="space-y-6">
            {filteredEvents.length === 0 ? (
              <div className="text-center py-16 bg-gradient-to-br from-gray-50 via-white to-blue-50 rounded-2xl border border-gray-100 shadow-lg">
                <div className="relative mx-auto mb-6 w-fit">
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-full p-8 shadow-xl">
                    <CalendarDays className="h-16 w-16 text-gray-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-3">No events match your criteria</h3>
                <p className="text-gray-500 mb-6 max-w-md mx-auto">
                  Try adjusting your search filters or create a new event to get started with your event coordination.
                </p>
                <Button 
                  onClick={() => handleDialogOpen()}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  <PlusCircle className="mr-2 h-5 w-5" />
                  Create Your First Event
                </Button>
              </div>
            ) : (
              <>
                {/* Results Summary */}
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-xl border border-indigo-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      <Eye className="h-4 w-4 text-indigo-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">
                        Displaying {filteredEvents.length} of {totalEvents} events
                      </p>
                      <p className="text-sm text-gray-600">
                        Total capacity: <AnimatedCounter value={filteredEvents.reduce((sum, e) => sum + e.total_capacity, 0)} /> • 
                        Booked: <AnimatedCounter value={filteredEvents.reduce((sum, e) => sum + e.sold, 0)} />
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border-0 px-3 py-1">
                    <Sparkles className="h-3 w-3 mr-1" />
                    Live Results
                  </Badge>
                </div>

                {/* Enhanced Events Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                  {filteredEvents.map((event, index) => {
                    const statusBadge = getStatusBadge(event.status);
                    const occupancyPercentage = Math.round((event.sold / event.total_capacity) * 100);
                    const StatusIcon = statusBadge.icon;
                    
                    // Category-based gradient colors
                    const categoryStyles = {
                      'Festival': 'from-red-50 via-pink-50 to-rose-50 border-red-100',
                      'Cultural': 'from-orange-50 via-amber-50 to-yellow-50 border-orange-100',
                      'Education': 'from-blue-50 via-indigo-50 to-cyan-50 border-blue-100',
                      'Service': 'from-green-50 via-emerald-50 to-teal-50 border-green-100',
                      'Spiritual': 'from-purple-50 via-violet-50 to-fuchsia-50 border-purple-100'
                    };
                    
                    return (
                      <Card 
                        key={event.id} 
                        className={`group relative overflow-hidden bg-gradient-to-br ${categoryStyles[event.category as keyof typeof categoryStyles] || 'from-gray-50 via-white to-blue-50 border-gray-100'} border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 cursor-pointer`}
                        style={{
                          animationDelay: `${index * 100}ms`
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        <CardContent className="p-6 space-y-5 relative z-10">
                          {/* Enhanced Event Header */}
                          <div className="space-y-3">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h3 className="font-bold text-xl text-gray-800 mb-2 group-hover:text-gray-900 transition-colors duration-200 line-clamp-2">
                                  {event.name}
                                </h3>
                                <div className="flex items-center gap-2">
                                  <Badge className={`${statusBadge.color} shadow-sm`}>
                                    <StatusIcon className="h-3 w-3 mr-1" />
                                    {statusBadge.label}
                                  </Badge>
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-2">
                                <Badge 
                                  variant="outline" 
                                  className="text-xs px-3 py-1 bg-white/80 border-current opacity-80 hover:opacity-100 transition-opacity duration-200"
                                >
                                  {event.category}
                                </Badge>
                                <div className="text-right">
                                  <p className="text-lg font-bold text-gray-800">
                                    {event.price === 0 ? 'FREE' : `₹${event.price.toLocaleString()}`}
                                  </p>
                                </div>
                              </div>
                            </div>
                            
                            {/* Event Description */}
                            {event.description && (
                              <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                                {event.description}
                              </p>
                            )}
                          </div>

                          {/* Enhanced Event Details */}
                          <div className="space-y-3 p-4 bg-white/60 rounded-xl backdrop-blur-sm border border-white/50">
                            <div className="flex items-center gap-3 text-sm text-gray-700">
                              <div className="p-1.5 bg-blue-100 rounded-lg">
                                <Calendar className="h-3.5 w-3.5 text-blue-600" />
                              </div>
                              <span className="font-medium">{event.date}</span>
                              <div className="p-1.5 bg-green-100 rounded-lg ml-auto">
                                <Clock className="h-3.5 w-3.5 text-green-600" />
                              </div>
                              <span className="font-medium">{event.time}</span>
                            </div>
                            
                            <div className="flex items-center gap-3 text-sm text-gray-700">
                              <div className="p-1.5 bg-emerald-100 rounded-lg">
                                <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                              </div>
                              <span className="font-medium flex-1">{event.location}</span>
                            </div>
                          </div>

                          {/* Enhanced Capacity Progress */}
                          <div className="space-y-3 p-4 bg-white/60 rounded-xl backdrop-blur-sm border border-white/50">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4 text-purple-500" />
                                <span className="font-semibold text-gray-700">Attendance</span>
                              </div>
                              <span className={`font-bold px-3 py-1.5 rounded-full text-sm ${getOccupancyColor(event.sold, event.total_capacity)} shadow-sm`}>
                                {occupancyPercentage}% Full
                              </span>
                            </div>
                            
                            <div className="relative">
                              <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
                                <div 
                                  className="bg-gradient-to-r from-purple-400 via-blue-500 to-indigo-500 h-3 rounded-full transition-all duration-1000 shadow-sm relative overflow-hidden"
                                  style={{ width: `${Math.min(occupancyPercentage, 100)}%` }}
                                >
                                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">
                                <span className="font-semibold text-purple-600">
                                  <AnimatedCounter value={event.sold} />
                                </span> registered
                              </span>
                              <span className="text-gray-600">
                                <span className="font-semibold">
                                  <AnimatedCounter value={event.total_capacity} />
                                </span> capacity
                              </span>
                            </div>
                          </div>

                          {/* Enhanced Action Buttons */}
                          <div className="flex gap-3 pt-3">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => sendNotification(event.name)}
                              className="flex-1 bg-white/80 hover:bg-white border-gray-200 hover:border-blue-300 hover:text-blue-600 hover:scale-105 transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <Bell className="h-4 w-4 mr-2" />
                              Notify Pilgrims
                            </Button>
                            
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDialogOpen(event)}
                              className="bg-white/80 hover:bg-white border-gray-200 hover:border-emerald-300 hover:text-emerald-600 hover:scale-105 transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => deleteEvent(event.id)}
                              className="bg-white/80 hover:bg-white border-gray-200 hover:border-red-300 text-red-600 hover:text-red-700 hover:scale-105 transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
