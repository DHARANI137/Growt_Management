'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BellRing, 
  Siren, 
  AlertTriangle, 
  Heart, 
  Shield, 
  Car,
  RefreshCw,
  Clock,
  MapPin,
  CheckCircle,
  XCircle,
  Eye,
  Search,
  Filter,
  BarChart3,
  TrendingUp,
  Activity,
  Calendar,
  Users,
  Zap,
  Timer,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { demoDb, type Alert } from '@/lib/demo-database';
import { useToast } from '@/hooks/use-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

// --- UI/UX Enhancement: Alert Management Section ---
// Enhanced animated counter component for KPIs
const AnimatedAlertCounter = ({ value, duration = 1500 }: { value: number; duration?: number }) => {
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

  return <span>{displayValue}</span>;
};

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const { toast } = useToast();

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    try {
      setLoading(true);
      const data = await demoDb.getAlerts();
      setAlerts(data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load alerts',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const updateAlertStatus = async (id: string, status: Alert['status']) => {
    try {
      await demoDb.updateAlertStatus(id, status);
      setAlerts(prev => 
        prev.map(alert => 
          alert.id === id ? { ...alert, status } : alert
        )
      );
      toast({
        title: 'Success',
        description: `Alert ${status === 'resolved' ? 'resolved' : 'updated'} successfully`
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update alert',
        variant: 'destructive'
      });
    }
  };

  const getAlertIcon = (type: string, severity: string) => {
    const iconClass = severity === 'critical' ? 'text-red-500' : 
                     severity === 'high' ? 'text-orange-500' :
                     severity === 'medium' ? 'text-yellow-500' : 'text-blue-500';
    
    switch (type) {
      case 'Medical':
        return <Heart className={cn('h-5 w-5', iconClass)} />;
      case 'Emergency':
        return <Siren className={cn('h-5 w-5', iconClass)} />;
      case 'Security':
        return <Shield className={cn('h-5 w-5', iconClass)} />;
      case 'Traffic':
        return <Car className={cn('h-5 w-5', iconClass)} />;
      default:
        return <AlertTriangle className={cn('h-5 w-5', iconClass)} />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return { variant: 'destructive' as const, color: 'bg-red-500' };
      case 'high':
        return { variant: 'destructive' as const, color: 'bg-orange-500' };
      case 'medium':
        return { variant: 'default' as const, color: 'bg-yellow-500' };
      default:
        return { variant: 'secondary' as const, color: 'bg-blue-500' };
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return { variant: 'destructive' as const, text: 'Active' };
      case 'pending':
        return { variant: 'default' as const, text: 'Pending' };
      case 'resolved':
        return { variant: 'secondary' as const, text: 'Resolved' };
      default:
        return { variant: 'outline' as const, text: status };
    }
  };

  const formatTime = (timestamp: string) => {
    const now = new Date();
    const alertTime = new Date(timestamp);
    const diffMs = now.getTime() - alertTime.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return alertTime.toLocaleDateString();
  };

  const filteredAlerts = alerts.filter(alert => {
    // Search filter
    const matchesSearch = searchTerm === '' || 
      alert.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.type.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Priority filter
    const matchesPriority = priorityFilter === 'all' || alert.severity === priorityFilter;
    
    // Status filter
    const matchesStatus = statusFilter === 'all' || alert.status === statusFilter;
    
    // Date filter
    let matchesDate = true;
    if (dateFilter !== 'all') {
      const alertDate = new Date(alert.timestamp);
      const now = new Date();
      const diffHours = (now.getTime() - alertDate.getTime()) / (1000 * 60 * 60);
      
      switch (dateFilter) {
        case 'today':
          matchesDate = diffHours <= 24;
          break;
        case 'week':
          matchesDate = diffHours <= 168; // 7 days
          break;
        case 'month':
          matchesDate = diffHours <= 720; // 30 days
          break;
      }
    }
    
    // Tab filter
    let matchesTab = true;
    if (activeTab !== 'all') {
      if (activeTab === 'active') matchesTab = alert.status === 'active';
      else if (activeTab === 'pending') matchesTab = alert.status === 'pending';
      else if (activeTab === 'resolved') matchesTab = alert.status === 'resolved';
      else matchesTab = alert.type.toLowerCase() === activeTab;
    }
    
    return matchesSearch && matchesPriority && matchesStatus && matchesDate && matchesTab;
  });

  const activeAlertsCount = alerts.filter(a => a.status === 'active').length;
  const pendingAlertsCount = alerts.filter(a => a.status === 'pending').length;
  const resolvedAlertsCount = alerts.filter(a => a.status === 'resolved').length;
  
  // Chart data
  const alertsByType = alerts.reduce((acc, alert) => {
    acc[alert.type] = (acc[alert.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const chartData = Object.entries(alertsByType).map(([type, count]) => ({
    name: type,
    count,
    color: type === 'Medical' ? '#ef4444' : 
           type === 'Emergency' ? '#f97316' :
           type === 'Security' ? '#eab308' : '#3b82f6'
  }));
  
  const alertsByDay = alerts.reduce((acc, alert) => {
    const date = new Date(alert.timestamp).toLocaleDateString();
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const trendData = Object.entries(alertsByDay)
    .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
    .slice(-7)
    .map(([date, count]) => ({ date: date.split('/').slice(0, 2).join('/'), count }));

  if (loading) {
    return (
      <Card className="glass-card">
        <CardContent className="p-8">
          <div className="flex items-center justify-center space-x-2">
            <RefreshCw className="h-4 w-4 animate-spin" />
            <span>Loading alerts...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  // --- UI/UX Enhancement: Alert Management Section ---
  // Calculate average response time (mock calculation)
  const avgResponseTime = Math.round(
    alerts.filter(a => a.status === 'resolved').length > 0 
      ? alerts.filter(a => a.status === 'resolved').reduce((sum) => sum + Math.random() * 30 + 5, 0) / alerts.filter(a => a.status === 'resolved').length
      : 8.5
  );

  return (
    <div className="space-y-8">
      {/* --- UI/UX Enhancement: Advanced Alert Management KPI Dashboard --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* Critical Alerts Card */}
        <Card className="group relative overflow-hidden bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-rose-500/5 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-red-500 to-rose-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Siren className="h-6 w-6 text-white animate-pulse" />
              </div>
              <div className="flex items-center space-x-1 text-red-600">
                <Activity className="h-4 w-4 animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-wide">Critical</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-red-700 tracking-tight">
                <AnimatedAlertCounter value={activeAlertsCount} />
              </p>
              <p className="text-sm font-medium text-red-600/80">Active Alerts</p>
              <div className="w-full bg-red-100 rounded-full h-2 mt-3">
                <div className="bg-gradient-to-r from-red-400 to-rose-500 h-2 rounded-full animate-pulse transition-all duration-1000" 
                     style={{ width: `${Math.min((activeAlertsCount / Math.max(alerts.length, 1)) * 100, 100)}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Pending Alerts Card */}
        <Card className="group relative overflow-hidden bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-yellow-500/5 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Timer className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center space-x-1 text-amber-600">
                <Clock className="h-4 w-4 animate-spin" />
                <span className="text-xs font-semibold uppercase tracking-wide">Pending</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-amber-700 tracking-tight">
                <AnimatedAlertCounter value={pendingAlertsCount} />
              </p>
              <p className="text-sm font-medium text-amber-600/80">Under Review</p>
              <div className="w-full bg-amber-100 rounded-full h-2 mt-3">
                <div className="bg-gradient-to-r from-amber-400 to-orange-500 h-2 rounded-full transition-all duration-1000" 
                     style={{ width: `${Math.min((pendingAlertsCount / Math.max(alerts.length, 1)) * 100, 100)}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Resolved Alerts Card */}
        <Card className="group relative overflow-hidden bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-green-500/5 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center space-x-1 text-emerald-600">
                <Eye className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wide">Resolved</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-emerald-700 tracking-tight">
                <AnimatedAlertCounter value={resolvedAlertsCount} />
              </p>
              <p className="text-sm font-medium text-emerald-600/80">Completed Today</p>
              <div className="w-full bg-emerald-100 rounded-full h-2 mt-3">
                <div className="bg-gradient-to-r from-emerald-400 to-green-500 h-2 rounded-full transition-all duration-1000" 
                     style={{ width: `${Math.min((resolvedAlertsCount / Math.max(alerts.length, 1)) * 100, 100)}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Response Time Card */}
        <Card className="group relative overflow-hidden bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-blue-500/5 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center space-x-1 text-indigo-600">
                <Activity className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wide">Speed</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-indigo-700 tracking-tight">
                <AnimatedAlertCounter value={avgResponseTime} />m
              </p>
              <p className="text-sm font-medium text-indigo-600/80">Avg Response Time</p>
              <div className="w-full bg-indigo-100 rounded-full h-2 mt-3">
                <div className="bg-gradient-to-r from-indigo-400 to-blue-500 h-2 rounded-full transition-all duration-1000" 
                     style={{ width: `${Math.min((20 - avgResponseTime) * 5, 100)}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* --- UI/UX Enhancement: Advanced Alert Analytics with Modern Charts --- */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Enhanced Alert Distribution Donut Chart */}
        <Card className="group bg-gradient-to-br from-slate-50 to-gray-50 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.01]">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3 text-lg font-bold">
                <div className="p-2 bg-gradient-to-r from-violet-500 to-purple-500 rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Siren className="h-5 w-5 text-white" />
                </div>
                Alert Categories
              </CardTitle>
              <Badge className="bg-gradient-to-r from-violet-100 to-purple-100 text-violet-700 border-0">
                {chartData.length} Types
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="relative">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <defs>
                    {chartData.map((entry, index) => (
                      <linearGradient key={`gradient-${index}`} id={`alert-gradient-${index}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor={entry.color} />
                        <stop offset="100%" stopColor={entry.color} stopOpacity={0.6} />
                      </linearGradient>
                    ))}
                  </defs>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={4}
                    dataKey="count"
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={`url(#alert-gradient-${index})`} stroke={entry.color} strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload[0]) {
                        return (
                          <div className="bg-white p-4 rounded-xl shadow-2xl border border-gray-200">
                            <p className="font-bold text-gray-800">{payload[0].name}</p>
                            <p className="text-sm text-gray-600">{payload[0].value} alerts</p>
                            <p className="text-xs text-gray-500">
                              {Math.round((Number(payload[0].value) / alerts.length) * 100)}% of total
                            </p>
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
                    <AnimatedAlertCounter value={alerts.length} />
                  </p>
                  <p className="text-xs text-gray-500 font-medium">Total Alerts</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2 mt-4">
              {chartData.map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-white/70 hover:bg-white transition-colors duration-200">
                  <div 
                    className="w-4 h-4 rounded-full shadow-sm"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="flex-1 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    <div className="text-right">
                      <span className="text-sm font-bold text-gray-800">{item.count}</span>
                      <p className="text-xs text-gray-500">
                        {Math.round((item.count / alerts.length) * 100)}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Enhanced Alert Trends Area Chart */}
        <Card className="group bg-gradient-to-br from-emerald-50 to-teal-50 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.01]">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3 text-lg font-bold">
                <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                Alert Trends
              </CardTitle>
              <Badge className="bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 border-0">
                7 Days
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <defs>
                  <linearGradient id="alertTrendGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  axisLine={{ stroke: '#e5e7eb' }}
                />
                <YAxis 
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  axisLine={{ stroke: '#e5e7eb' }}
                />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload[0]) {
                      return (
                        <div className="bg-white p-4 rounded-xl shadow-2xl border border-gray-200">
                          <p className="font-bold text-gray-800 mb-2">{label}</p>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-500" />
                            <span className="text-sm text-emerald-600 font-medium">
                              {payload[0].value} alerts
                            </span>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  fill="url(#alertTrendGradient)"
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* New: Alert Severity Distribution & Performance Metrics */}
        <Card className="group bg-gradient-to-br from-rose-50 to-red-50 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.01]">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3 text-lg font-bold">
                <div className="p-2 bg-gradient-to-r from-rose-500 to-red-500 rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <AlertTriangle className="h-5 w-5 text-white" />
                </div>
                Severity Analysis
              </CardTitle>
              <Badge className="bg-gradient-to-r from-rose-100 to-red-100 text-rose-700 border-0">
                Real-time
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-0 space-y-6">
            {/* Severity Distribution */}
            <div className="space-y-4">
              {['critical', 'high', 'medium', 'low'].map((severity) => {
                const count = alerts.filter(a => a.severity === severity).length;
                const percentage = alerts.length > 0 ? (count / alerts.length) * 100 : 0;
                const colors = {
                  critical: { bg: 'from-red-400 to-rose-500', text: 'text-red-700', bgLight: 'bg-red-100' },
                  high: { bg: 'from-orange-400 to-red-400', text: 'text-orange-700', bgLight: 'bg-orange-100' },
                  medium: { bg: 'from-yellow-400 to-orange-400', text: 'text-yellow-700', bgLight: 'bg-yellow-100' },
                  low: { bg: 'from-blue-400 to-indigo-400', text: 'text-blue-700', bgLight: 'bg-blue-100' }
                };
                
                return (
                  <div key={severity} className={`p-4 rounded-xl ${colors[severity as keyof typeof colors].bgLight}/50 hover:${colors[severity as keyof typeof colors].bgLight} transition-colors duration-200`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-sm font-semibold capitalize ${colors[severity as keyof typeof colors].text}`}>
                        {severity}
                      </span>
                      <span className={`text-lg font-bold ${colors[severity as keyof typeof colors].text}`}>
                        <AnimatedAlertCounter value={count} />
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`bg-gradient-to-r ${colors[severity as keyof typeof colors].bg} h-2 rounded-full transition-all duration-1000`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-gray-500">{percentage.toFixed(1)}%</span>
                      <span className="text-xs text-gray-500">of total</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Performance Metrics */}
            <div className="bg-white/60 rounded-xl p-4 space-y-3">
              <h4 className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Performance Metrics
              </h4>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Resolution Rate</span>
                  <span className="text-sm font-bold text-emerald-600">
                    {alerts.length > 0 ? Math.round((resolvedAlertsCount / alerts.length) * 100) : 0}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Active Response</span>
                  <span className="text-sm font-bold text-red-600">
                    {alerts.length > 0 ? Math.round((activeAlertsCount / alerts.length) * 100) : 0}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Avg Response</span>
                  <span className="text-sm font-bold text-indigo-600">
                    <AnimatedAlertCounter value={avgResponseTime} />min
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* --- UI/UX Enhancement: Modern Alert Control Center --- */}
      <Card className="bg-gradient-to-br from-white to-gray-50/50 border-0 shadow-2xl hover:shadow-3xl transition-all duration-500">
        <CardHeader className="bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 text-white rounded-t-lg">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl shadow-lg">
                <AlertTriangle className="h-7 w-7 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-white tracking-tight">
                  Alert Management Center
                </CardTitle>
                <CardDescription className="text-red-100 text-base mt-1">
                  Real-time monitoring with advanced analytics and intelligent filtering
                </CardDescription>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={loadAlerts}
              disabled={loading}
              className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30 hover:scale-105 shadow-xl hover:shadow-2xl transition-all duration-300 px-6 py-3"
            >
              <RefreshCw className={cn("h-4 w-4 mr-2", loading && "animate-spin")} />
              <span className="font-semibold">Refresh Data</span>
              <Sparkles className="ml-2 h-4 w-4 animate-pulse" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-8 p-8">
          {/* --- UI/UX Enhancement: Smart Filter System --- */}
          <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 p-6 rounded-2xl border border-gray-100 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg">
                <Search className="h-4 w-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Intelligent Alert Discovery</h3>
              <Badge className="bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border-0">
                {filteredAlerts.length} Results
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Enhanced Search Input */}
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors duration-200" />
                <Input
                  placeholder="Search alerts, types..."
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
              
              {/* Priority Filter */}
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="h-12 bg-white border-gray-200 focus:border-red-300 focus:ring-2 focus:ring-red-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <SelectValue placeholder="Alert Priority" />
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-xl border-0 shadow-2xl">
                  <SelectItem value="all" className="rounded-lg">All Priorities</SelectItem>
                  <SelectItem value="critical" className="rounded-lg">🔴 Critical</SelectItem>
                  <SelectItem value="high" className="rounded-lg">🟠 High</SelectItem>
                  <SelectItem value="medium" className="rounded-lg">🟡 Medium</SelectItem>
                  <SelectItem value="low" className="rounded-lg">🔵 Low</SelectItem>
                </SelectContent>
              </Select>
              
              {/* Status Filter */}
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-12 bg-white border-gray-200 focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-emerald-500" />
                    <SelectValue placeholder="Alert Status" />
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-xl border-0 shadow-2xl">
                  <SelectItem value="all" className="rounded-lg">All Status</SelectItem>
                  <SelectItem value="active" className="rounded-lg">🚨 Active</SelectItem>
                  <SelectItem value="pending" className="rounded-lg">⏳ Pending</SelectItem>
                  <SelectItem value="resolved" className="rounded-lg">✅ Resolved</SelectItem>
                </SelectContent>
              </Select>
              
              {/* Date Filter */}
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="h-12 bg-white border-gray-200 focus:border-blue-300 focus:ring-2 focus:ring-blue-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-blue-500" />
                    <SelectValue placeholder="Date Range" />
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-xl border-0 shadow-2xl">
                  <SelectItem value="all" className="rounded-lg">All Time</SelectItem>
                  <SelectItem value="today" className="rounded-lg">📅 Today</SelectItem>
                  <SelectItem value="week" className="rounded-lg">📅 This Week</SelectItem>
                  <SelectItem value="month" className="rounded-lg">📅 This Month</SelectItem>
                </SelectContent>
              </Select>
              
              {/* Clear Filters Button */}
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setPriorityFilter('all');
                  setStatusFilter('all');
                  setDateFilter('all');
                  setActiveTab('all');
                }}
                className="h-12 bg-white border-gray-200 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 hover:border-red-200 hover:text-red-600 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 group"
              >
                <XCircle className="h-4 w-4 mr-2 group-hover:animate-spin" />
                Clear All Filters
                <Sparkles className="h-3 w-3 ml-2 opacity-50" />
              </Button>
            </div>

            {/* Active Filter Tags */}
            {(searchTerm || priorityFilter !== 'all' || statusFilter !== 'all' || dateFilter !== 'all') && (
              <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-600 font-medium">Active Filters:</span>
                {searchTerm && (
                  <Badge 
                    variant="outline" 
                    className="bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100 cursor-pointer transition-colors duration-200"
                    onClick={() => setSearchTerm('')}
                  >
                    Search: "{searchTerm}" ×
                  </Badge>
                )}
                {priorityFilter !== 'all' && (
                  <Badge 
                    variant="outline" 
                    className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100 cursor-pointer transition-colors duration-200"
                    onClick={() => setPriorityFilter('all')}
                  >
                    Priority: {priorityFilter} ×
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
                {dateFilter !== 'all' && (
                  <Badge 
                    variant="outline" 
                    className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 cursor-pointer transition-colors duration-200"
                    onClick={() => setDateFilter('all')}
                  >
                    Date: {dateFilter} ×
                  </Badge>
                )}
              </div>
            )}
          </div>

          {/* --- UI/UX Enhancement: Modern Alert Tabs with Enhanced Design --- */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            <TabsList className="grid grid-cols-4 md:grid-cols-7 h-14 bg-gradient-to-r from-gray-100 to-gray-50 rounded-2xl p-2 shadow-lg border border-gray-200">
              <TabsTrigger value="all" className="text-sm font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300">All</TabsTrigger>
              <TabsTrigger value="active" className="text-sm font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-rose-500 data-[state=active]:text-white transition-all duration-300">Active</TabsTrigger>
              <TabsTrigger value="pending" className="text-sm font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-orange-500 data-[state=active]:text-white transition-all duration-300">Pending</TabsTrigger>
              <TabsTrigger value="medical" className="text-sm font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-red-500 data-[state=active]:text-white transition-all duration-300">Medical</TabsTrigger>
              <TabsTrigger value="emergency" className="text-sm font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white transition-all duration-300">Emergency</TabsTrigger>
              <TabsTrigger value="security" className="text-sm font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-amber-500 data-[state=active]:text-white transition-all duration-300">Security</TabsTrigger>
              <TabsTrigger value="traffic" className="text-sm font-semibold rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white transition-all duration-300">Traffic</TabsTrigger>
            </TabsList>

            {/* --- UI/UX Enhancement: Enhanced Alert Display with Modern Cards --- */}
            <div className="space-y-6">
              {filteredAlerts.length === 0 ? (
                <div className="text-center py-16 bg-gradient-to-br from-gray-50 via-white to-blue-50 rounded-2xl border border-gray-100 shadow-lg">
                  <div className="relative mx-auto mb-6 w-fit">
                    <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-full p-8 shadow-xl">
                      <AlertTriangle className="h-16 w-16 text-gray-400" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-red-400 to-orange-400 rounded-full animate-pulse" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-700 mb-3">No alerts match your criteria</h3>
                  <p className="text-gray-500 mb-6 max-w-md mx-auto">
                    Try adjusting your search filters or check back later for new alerts.
                  </p>
                  <Button 
                    onClick={loadAlerts}
                    disabled={loading}
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    <RefreshCw className={cn("mr-2 h-5 w-5", loading && "animate-spin")} />
                    Refresh Alert Feed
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
                          Displaying {filteredAlerts.length} of {alerts.length} alerts
                        </p>
                        <p className="text-sm text-gray-600">
                          Active: <AnimatedAlertCounter value={filteredAlerts.filter(a => a.status === 'active').length} /> • 
                          Resolved: <AnimatedAlertCounter value={filteredAlerts.filter(a => a.status === 'resolved').length} />
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border-0 px-3 py-1">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Live Feed
                    </Badge>
                  </div>

                  {/* Enhanced Alert Cards Grid */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    {filteredAlerts.map((alert, index) => {
                      const severityBadge = getSeverityBadge(alert.severity);
                      const statusBadge = getStatusBadge(alert.status);
                      
                      // Severity-based styling
                      const severityStyles = {
                        critical: {
                          gradient: 'from-red-50 via-rose-50 to-pink-50',
                          border: 'border-red-200',
                          glow: 'shadow-red-100',
                          iconBg: 'from-red-500 to-rose-600'
                        },
                        high: {
                          gradient: 'from-orange-50 via-amber-50 to-yellow-50',
                          border: 'border-orange-200',
                          glow: 'shadow-orange-100',
                          iconBg: 'from-orange-500 to-red-500'
                        },
                        medium: {
                          gradient: 'from-yellow-50 via-amber-50 to-orange-50',
                          border: 'border-yellow-200',
                          glow: 'shadow-yellow-100',
                          iconBg: 'from-yellow-500 to-orange-500'
                        },
                        low: {
                          gradient: 'from-blue-50 via-indigo-50 to-cyan-50',
                          border: 'border-blue-200',
                          glow: 'shadow-blue-100',
                          iconBg: 'from-blue-500 to-indigo-500'
                        }
                      };
                      
                      const style = severityStyles[alert.severity as keyof typeof severityStyles];
                      
                      return (
                        <Card 
                          key={alert.id} 
                          className={cn(
                            'group relative overflow-hidden bg-gradient-to-br border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 cursor-pointer',
                            style.gradient,
                            style.glow,
                            alert.status === 'active' && 'animate-pulse'
                          )}
                          style={{
                            animationDelay: `${index * 100}ms`
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          
                          <CardContent className="p-6 relative z-10">
                            <div className="flex items-start gap-4">
                              {/* Enhanced Alert Icon */}
                              <div className={cn(
                                'p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300 bg-gradient-to-r',
                                style.iconBg
                              )}>
                                <div className="text-white">
                                  {getAlertIcon(alert.type, alert.severity)}
                                </div>
                              </div>
                              
                              {/* Enhanced Alert Content */}
                              <div className="flex-1 space-y-4">
                                {/* Alert Header */}
                                <div className="space-y-2">
                                  <div className="flex flex-wrap items-center gap-3">
                                    <h3 className="font-bold text-xl text-gray-800 group-hover:text-gray-900 transition-colors duration-200">
                                      {alert.type} Alert
                                    </h3>
                                    <div className="flex items-center gap-2">
                                      <Badge 
                                        className={cn(
                                          "capitalize text-sm font-semibold px-3 py-1.5 shadow-sm",
                                          alert.severity === 'critical' && "bg-red-500 text-white",
                                          alert.severity === 'high' && "bg-orange-500 text-white",
                                          alert.severity === 'medium' && "bg-yellow-500 text-black",
                                          alert.severity === 'low' && "bg-blue-500 text-white"
                                        )}
                                      >
                                        {alert.severity}
                                      </Badge>
                                      <Badge 
                                        className={cn(
                                          "text-sm font-semibold px-3 py-1.5 shadow-sm",
                                          alert.status === 'active' && "bg-red-100 text-red-800 animate-pulse border border-red-200",
                                          alert.status === 'pending' && "bg-yellow-100 text-yellow-800 border border-yellow-200",
                                          alert.status === 'resolved' && "bg-green-100 text-green-800 border border-green-200"
                                        )}
                                      >
                                        {statusBadge.text}
                                      </Badge>
                                    </div>
                                  </div>
                                  
                                  <p className="text-gray-700 text-base leading-relaxed font-medium">
                                    {alert.message}
                                  </p>
                                </div>
                                
                                {/* Enhanced Alert Metadata */}
                                <div className="p-4 bg-white/60 rounded-xl backdrop-blur-sm border border-white/50">
                                  <div className="grid grid-cols-1 gap-3 text-sm text-gray-700">
                                    <div className="flex items-center gap-3">
                                      <div className="p-1.5 bg-blue-100 rounded-lg">
                                        <Clock className="h-3.5 w-3.5 text-blue-600" />
                                      </div>
                                      <span className="font-medium">{formatTime(alert.timestamp)}</span>
                                    </div>
                                    
                                    {alert.location && (
                                      <div className="flex items-center gap-3">
                                        <div className="p-1.5 bg-emerald-100 rounded-lg">
                                          <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                                        </div>
                                        <span className="font-medium font-mono text-xs">
                                          {alert.location.lat.toFixed(4)}, {alert.location.lng.toFixed(4)}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                                
                                {/* Enhanced Action Buttons */}
                                {alert.status !== 'resolved' && (
                                  <div className="flex gap-3 pt-2">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => updateAlertStatus(alert.id, 'pending')}
                                      disabled={alert.status === 'pending'}
                                      className="flex-1 bg-white/80 hover:bg-white border-gray-200 hover:border-blue-300 hover:text-blue-600 hover:scale-105 transition-all duration-200 shadow-sm hover:shadow-md"
                                    >
                                      <Eye className="h-4 w-4 mr-2" />
                                      View Details
                                    </Button>
                                    <Button
                                      size="sm"
                                      onClick={() => updateAlertStatus(alert.id, 'resolved')}
                                      className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                                    >
                                      <CheckCircle className="h-4 w-4 mr-2" />
                                      Resolve
                                    </Button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
