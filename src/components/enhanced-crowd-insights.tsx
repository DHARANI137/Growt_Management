'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar
} from 'recharts';
import {
  Users,
  TrendingUp,
  Activity,
  Clock,
  MapPin,
  AlertTriangle,
  CheckCircle,
  Eye,
  Brain,
  Zap,
  Shield,
  Star,
  Calendar,
  Target,
  BarChart3,
  Thermometer,
  Timer,
  Navigation,
  Wifi
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CrowdData {
  time: string;
  predicted_count: number;
  actual_count?: number;
  confidence: number;
  temple_capacity: number;
  zone: string;
}

interface ZoneData {
  zone: string;
  current_count: number;
  capacity: number;
  density: 'low' | 'medium' | 'high' | 'critical';
  avg_time: number;
  temperature: number;
}

interface HeatmapPoint {
  x: number;
  y: number;
  intensity: number;
  zone: string;
}

const mockCrowdData: CrowdData[] = [
  { time: '06:00', predicted_count: 450, actual_count: 420, confidence: 0.92, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '07:00', predicted_count: 750, actual_count: 780, confidence: 0.88, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '08:00', predicted_count: 950, actual_count: 920, confidence: 0.85, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '09:00', predicted_count: 1200, actual_count: 1150, confidence: 0.82, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '10:00', predicted_count: 1450, confidence: 0.90, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '11:00', predicted_count: 1300, confidence: 0.88, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '12:00', predicted_count: 900, confidence: 0.91, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '13:00', predicted_count: 650, confidence: 0.94, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '14:00', predicted_count: 500, confidence: 0.96, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '15:00', predicted_count: 400, confidence: 0.93, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '16:00', predicted_count: 800, confidence: 0.89, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '17:00', predicted_count: 1100, confidence: 0.87, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '18:00', predicted_count: 1350, confidence: 0.84, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '19:00', predicted_count: 1600, confidence: 0.81, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '20:00', predicted_count: 1200, confidence: 0.86, temple_capacity: 1000, zone: 'Main Hall' },
  { time: '21:00', predicted_count: 800, confidence: 0.90, temple_capacity: 1000, zone: 'Main Hall' },
];

const mockZoneData: ZoneData[] = [
  { zone: 'Main Sanctum', current_count: 245, capacity: 300, density: 'high', avg_time: 12, temperature: 28 },
  { zone: 'Prayer Hall', current_count: 180, capacity: 400, density: 'medium', avg_time: 8, temperature: 26 },
  { zone: 'Meditation Area', current_count: 45, capacity: 150, density: 'low', avg_time: 25, temperature: 24 },
  { zone: 'Temple Gardens', current_count: 320, capacity: 500, density: 'medium', avg_time: 15, temperature: 22 },
  { zone: 'Entrance Gates', current_count: 85, capacity: 200, density: 'medium', avg_time: 3, temperature: 25 },
  { zone: 'Gift Shop', current_count: 95, capacity: 120, density: 'high', avg_time: 6, temperature: 27 },
];

const weeklyTrends = [
  { day: 'Mon', visitors: 2500, peak_hour: '7 PM', avg_duration: 45 },
  { day: 'Tue', visitors: 2200, peak_hour: '6 PM', avg_duration: 40 },
  { day: 'Wed', visitors: 2800, peak_hour: '7 PM', avg_duration: 50 },
  { day: 'Thu', visitors: 3200, peak_hour: '8 PM', avg_duration: 55 },
  { day: 'Fri', visitors: 4100, peak_hour: '7 PM', avg_duration: 60 },
  { day: 'Sat', visitors: 5200, peak_hour: '6 PM', avg_duration: 75 },
  { day: 'Sun', visitors: 4800, peak_hour: '8 AM', avg_duration: 80 },
];

const DENSITY_COLORS = {
  low: '#10B981',     // green
  medium: '#F59E0B',  // amber
  high: '#EF4444',    // red
  critical: '#DC2626' // dark red
};

export default function EnhancedCrowdInsights() {
  const [activeTab, setActiveTab] = useState('realtime');
  const [selectedZone, setSelectedZone] = useState('all');
  const [liveData, setLiveData] = useState<CrowdData[]>(mockCrowdData);
  const [zoneData, setZoneData] = useState<ZoneData[]>(mockZoneData);
  const [isLive, setIsLive] = useState(true);

  // Simulate real-time updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setZoneData(prevData =>
        prevData.map(zone => ({
          ...zone,
          current_count: Math.max(0, Math.min(zone.capacity, 
            zone.current_count + Math.floor(Math.random() * 21) - 10
          )),
          temperature: Math.round((zone.temperature + (Math.random() * 2 - 1)) * 10) / 10
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const getDensityLevel = (count: number, capacity: number): 'low' | 'medium' | 'high' | 'critical' => {
    const percentage = (count / capacity) * 100;
    if (percentage >= 95) return 'critical';
    if (percentage >= 80) return 'high';
    if (percentage >= 50) return 'medium';
    return 'low';
  };

  const getDensityColor = (density: string) => DENSITY_COLORS[density as keyof typeof DENSITY_COLORS] || '#6B7280';

  const totalCurrentVisitors = zoneData.reduce((sum, zone) => sum + zone.current_count, 0);
  const totalCapacity = zoneData.reduce((sum, zone) => sum + zone.capacity, 0);
  const overallDensity = getDensityLevel(totalCurrentVisitors, totalCapacity);
  const occupancyPercentage = (totalCurrentVisitors / totalCapacity) * 100;

  const predictedPeakTime = liveData.reduce((peak, current) => 
    current.predicted_count > peak.predicted_count ? current : peak
  );

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <Card className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 border-2 border-indigo-200 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-full">
                <Activity className="h-8 w-8" />
              </div>
              <div>
                <CardTitle className="text-3xl font-bold">📊 Sacred Crowd Intelligence Center</CardTitle>
                <p className="text-indigo-100 text-lg mt-1">AI-powered crowd analytics and flow optimization</p>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{Math.round(occupancyPercentage)}%</div>
              <div className="text-sm text-indigo-100">Temple Occupancy</div>
              <Badge 
                className={cn("mt-1", overallDensity === 'critical' ? 'bg-red-500' : 
                overallDensity === 'high' ? 'bg-orange-500' : 
                overallDensity === 'medium' ? 'bg-yellow-500' : 'bg-green-500')}
              >
                {overallDensity.toUpperCase()}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-gradient-to-r from-indigo-100 to-purple-100">
          <TabsTrigger value="realtime" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Live View
          </TabsTrigger>
          <TabsTrigger value="predictions" className="flex items-center gap-2">
            <Brain className="h-4 w-4" />
            AI Predictions
          </TabsTrigger>
          <TabsTrigger value="heatmap" className="flex items-center gap-2">
            <Thermometer className="h-4 w-4" />
            Heat Zones
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Analytics
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Smart Alerts
          </TabsTrigger>
        </TabsList>

        <TabsContent value="realtime" className="space-y-6">
          {/* Real-time Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-700">Current Visitors</p>
                      <p className="text-3xl font-bold text-blue-800">{totalCurrentVisitors.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className={cn("h-3 w-3 rounded-full animate-pulse", 
                        isLive ? 'bg-green-500' : 'bg-gray-400')} />
                      <Users className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-purple-700">Predicted Peak</p>
                      <p className="text-3xl font-bold text-purple-800">{predictedPeakTime.time}</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-green-700">Avg Wait Time</p>
                      <p className="text-3xl font-bold text-green-800">
                        {Math.round(zoneData.reduce((sum, zone) => sum + zone.avg_time, 0) / zoneData.length)}min
                      </p>
                    </div>
                    <Timer className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-amber-700">AI Accuracy</p>
                      <p className="text-3xl font-bold text-amber-800">94%</p>
                    </div>
                    <Brain className="h-8 w-8 text-amber-600" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Zone-wise Crowd Display */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {zoneData.map((zone, index) => {
              const density = getDensityLevel(zone.current_count, zone.capacity);
              const percentage = (zone.current_count / zone.capacity) * 100;
              
              return (
                <motion.div
                  key={zone.zone}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={cn(
                    "border-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105",
                    density === 'critical' ? 'border-red-300 bg-red-50' :
                    density === 'high' ? 'border-orange-300 bg-orange-50' :
                    density === 'medium' ? 'border-yellow-300 bg-yellow-50' :
                    'border-green-300 bg-green-50'
                  )}>
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{zone.zone}</CardTitle>
                        <Badge 
                          style={{ backgroundColor: getDensityColor(density) }}
                          className="text-white"
                        >
                          {density.toUpperCase()}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Occupancy</span>
                          <span className="font-semibold">
                            {zone.current_count}/{zone.capacity}
                          </span>
                        </div>
                        
                        <Progress 
                          value={percentage} 
                          className="h-3"
                          style={{ 
                            '--progress-background': getDensityColor(density) 
                          } as React.CSSProperties}
                        />
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-blue-600" />
                            <span>{zone.avg_time}min wait</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Thermometer className="h-4 w-4 text-red-600" />
                            <span>{zone.temperature}°C</span>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="flex-1">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1">
                            <Navigation className="h-4 w-4 mr-1" />
                            Navigate
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Real-time Toggle */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Wifi className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold">Live Data Stream</span>
                  <div className={cn("h-2 w-2 rounded-full animate-pulse", 
                    isLive ? 'bg-green-500' : 'bg-gray-400')} />
                </div>
                <Button 
                  variant={isLive ? "default" : "outline"}
                  onClick={() => setIsLive(!isLive)}
                >
                  {isLive ? 'Pause' : 'Resume'} Live Updates
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-6 w-6 text-purple-600" />
                AI Crowd Predictions - Next 16 Hours
              </CardTitle>
              <CardDescription>
                Advanced machine learning predictions based on historical patterns, weather, and events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-96 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={liveData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                    <defs>
                      <linearGradient id="crowdGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                        <stop offset="50%" stopColor="#06B6D4" stopOpacity={0.6}/>
                        <stop offset="100%" stopColor="#10B981" stopOpacity={0.4}/>
                      </linearGradient>
                      <linearGradient id="capacityGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#EF4444" stopOpacity={0.3}/>
                        <stop offset="100%" stopColor="#EF4444" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.5} />
                    <XAxis 
                      dataKey="time" 
                      stroke="#6B7280" 
                      fontSize={12} 
                      fontWeight={600}
                    />
                    <YAxis 
                      stroke="#6B7280" 
                      fontSize={12} 
                      fontWeight={600}
                      tickFormatter={(value) => `${(value/1000).toFixed(1)}K`}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(247,250,255,0.95))",
                        border: "2px solid #8B5CF6",
                        borderRadius: "12px",
                        boxShadow: "0 8px 32px rgba(139,92,246,0.3)",
                        fontWeight: "600"
                      }}
                      formatter={(value, name) => [
                        `${value} people`, 
                        name === 'predicted_count' ? '🔮 Prediction' : '📊 Actual'
                      ]}
                    />
                    
                    {/* Capacity line */}
                    <Area
                      dataKey="temple_capacity"
                      fill="url(#capacityGradient)"
                      stroke="#EF4444"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                    />
                    
                    {/* Predicted crowd */}
                    <Area
                      dataKey="predicted_count"
                      fill="url(#crowdGradient)"
                      stroke="#8B5CF6"
                      strokeWidth={3}
                    />
                    
                    {/* Actual data points */}
                    <Line
                      dataKey="actual_count"
                      stroke="#10B981"
                      strokeWidth={3}
                      dot={{ fill: "#10B981", strokeWidth: 2, r: 4 }}
                      connectNulls={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Prediction Accuracy */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Prediction Confidence</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {liveData.slice(0, 6).map((data, index) => (
                    <div key={data.time} className="flex justify-between items-center">
                      <span className="text-sm font-medium">{data.time}</span>
                      <div className="flex items-center gap-2">
                        <Progress 
                          value={data.confidence * 100} 
                          className="w-16 h-2" 
                        />
                        <span className="text-sm font-bold text-green-700">
                          {(data.confidence * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Peak Hours Alert</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <span className="font-semibold text-red-800">9:00 AM - 11:00 AM</span>
                    </div>
                    <p className="text-sm text-red-600 mt-1">Expected overcrowding</p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-orange-600" />
                      <span className="font-semibold text-orange-800">6:00 PM - 8:00 PM</span>
                    </div>
                    <p className="text-sm text-orange-600 mt-1">Evening rush expected</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Optimal Visit Times</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-semibold text-green-800">2:00 PM - 4:00 PM</span>
                    </div>
                    <p className="text-sm text-green-600 mt-1">Least crowded period</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-blue-600" />
                      <span className="font-semibold text-blue-800">Early Morning</span>
                    </div>
                    <p className="text-sm text-blue-600 mt-1">Peaceful darshan time</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="heatmap" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Thermometer className="h-6 w-6 text-red-600" />
                Temple Heat Zones - Live Density Map
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Simulated Heatmap */}
                <div className="space-y-4">
                  <h4 className="font-semibold">Current Density Distribution</h4>
                  <div className="grid grid-cols-6 gap-1 aspect-square border-2 border-gray-300 rounded-lg p-2 bg-gray-50">
                    {Array.from({ length: 36 }, (_, i) => {
                      const intensity = Math.random();
                      const color = intensity > 0.8 ? 'bg-red-500' :
                                   intensity > 0.6 ? 'bg-orange-400' :
                                   intensity > 0.4 ? 'bg-yellow-400' :
                                   intensity > 0.2 ? 'bg-green-400' : 'bg-blue-200';
                      return (
                        <div
                          key={i}
                          className={cn("aspect-square rounded-sm transition-all duration-300", color)}
                          style={{ opacity: 0.3 + (intensity * 0.7) }}
                        />
                      );
                    })}
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>📍 Main Entrance</span>
                    <span>🚪 Exit</span>
                  </div>
                </div>

                {/* Legend and Controls */}
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Density Legend</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-red-500 rounded"></div>
                        <span className="text-sm">Critical (95%+ capacity)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-orange-400 rounded"></div>
                        <span className="text-sm">High (80-95% capacity)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-yellow-400 rounded"></div>
                        <span className="text-sm">Medium (50-80% capacity)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-green-400 rounded"></div>
                        <span className="text-sm">Low (20-50% capacity)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-blue-200 rounded"></div>
                        <span className="text-sm">Very Low (&lt;20% capacity)</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Smart Recommendations</h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Navigation className="h-4 w-4 text-blue-600" />
                          <span className="font-medium text-blue-800">Best Route</span>
                        </div>
                        <p className="text-sm text-blue-600">Use East entrance → Meditation Area → Main Sanctum</p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Timer className="h-4 w-4 text-green-600" />
                          <span className="font-medium text-green-800">Fastest Darshan</span>
                        </div>
                        <p className="text-sm text-green-600">Meditation Area has shortest queue (5 min wait)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Zone Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Temperature Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {zoneData.map((zone, index) => (
                    <div key={zone.zone} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="text-sm font-medium">{zone.zone}</span>
                      <div className="flex items-center gap-2">
                        <Thermometer className="h-4 w-4 text-red-500" />
                        <span className="text-sm font-bold">{zone.temperature}°C</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Flow Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={zoneData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="zone" angle={-45} textAnchor="end" height={80} fontSize={10} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="current_count" fill="#8B5CF6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weekly Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  Weekly Visitor Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value, name) => [
                          name === 'visitors' ? `${value} visitors` : value,
                          name === 'visitors' ? 'Daily Visitors' : name
                        ]}
                      />
                      <Bar dataKey="visitors" fill="#06B6D4" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Visitor Duration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-green-600" />
                  Average Visit Duration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weeklyTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value} minutes`, 'Duration']} />
                      <Line 
                        type="monotone" 
                        dataKey="avg_duration" 
                        stroke="#10B981" 
                        strokeWidth={3}
                        dot={{ fill: "#10B981", strokeWidth: 2, r: 5 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Key Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-6 w-6 text-purple-600" />
                AI-Generated Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    <span className="font-semibold text-blue-800">Peak Pattern</span>
                  </div>
                  <p className="text-sm text-blue-600">
                    Friday evenings see 40% more visitors than weekday averages
                  </p>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-green-800">Efficiency Gain</span>
                  </div>
                  <p className="text-sm text-green-600">
                    AI routing reduced average wait times by 25% this month
                  </p>
                </div>
                
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="h-5 w-5 text-purple-600" />
                    <span className="font-semibold text-purple-800">Satisfaction</span>
                  </div>
                  <p className="text-sm text-purple-600">
                    96% of pilgrims report improved temple experience
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-6 w-6 text-red-600" />
                Smart Alert System
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-red-50 border-l-4 border-red-400 rounded-r-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    <span className="font-semibold text-red-800">Critical Alert</span>
                    <Badge className="bg-red-500">ACTIVE</Badge>
                  </div>
                  <p className="text-sm text-red-700 mb-2">
                    Main Sanctum approaching 95% capacity. Consider directing visitors to alternate areas.
                  </p>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-red-600 hover:bg-red-700">
                      Activate Crowd Control
                    </Button>
                    <Button size="sm" variant="outline">
                      Dismiss
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-5 w-5 text-yellow-600" />
                    <span className="font-semibold text-yellow-800">Predictive Warning</span>
                    <Badge className="bg-yellow-500">PREDICTED</Badge>
                  </div>
                  <p className="text-sm text-yellow-700 mb-2">
                    Expected overcrowding in 45 minutes. Prepare alternative routes.
                  </p>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700">
                      Prepare Response
                    </Button>
                    <Button size="sm" variant="outline">
                      Set Reminder
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border-l-4 border-green-400 rounded-r-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-green-800">All Clear</span>
                    <Badge className="bg-green-500">RESOLVED</Badge>
                  </div>
                  <p className="text-sm text-green-700">
                    Evening crowd has dispersed successfully. Normal operations resumed.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Alert Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Alert Thresholds</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Capacity Alerts</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Warning Level</span>
                      <span className="font-semibold">80%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Critical Level</span>
                      <span className="font-semibold">95%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Emergency Level</span>
                      <span className="font-semibold">100%</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Notification Channels</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="h-4 w-4" />
                      <span className="text-sm">SMS Alerts</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="h-4 w-4" />
                      <span className="text-sm">Email Notifications</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="h-4 w-4" />
                      <span className="text-sm">Dashboard Alerts</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="h-4 w-4" />
                      <span className="text-sm">Mobile Push</span>
                    </div>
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