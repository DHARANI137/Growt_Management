'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Users, TrendingUp, Clock, RefreshCw, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PilgrimCountCard() {
  const [counts, setCounts] = useState({
    current: 4582,
    capacity: 5000,
    trend: 0,
    lastUpdated: new Date()
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setCounts(prev => {
        const change = Math.floor(Math.random() * 21) - 10;
        const newCurrent = Math.max(0, Math.min(prev.current + change, prev.capacity));
        const newTrend = change > 0 ? 1 : change < 0 ? -1 : 0;
        
        return {
          ...prev,
          current: newCurrent,
          trend: newTrend,
          lastUpdated: new Date()
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const occupancyRate = (counts.current / counts.capacity) * 100;
  
  const getStatusColor = () => {
    if (occupancyRate >= 90) return 'text-red-600 bg-red-50 border-red-200';
    if (occupancyRate >= 70) return 'text-orange-600 bg-orange-50 border-orange-200';
    if (occupancyRate >= 50) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-green-600 bg-green-50 border-green-200';
  };

  const getStatusText = () => {
    if (occupancyRate >= 90) return 'Very Crowded';
    if (occupancyRate >= 70) return 'Crowded';
    if (occupancyRate >= 50) return 'Moderate';
    return 'Light Crowd';
  };

  const refreshData = async () => {
    setLoading(true);
    setTimeout(() => {
      setCounts(prev => ({
        ...prev,
        current: Math.floor(Math.random() * 4000) + 1000,
        lastUpdated: new Date()
      }));
      setLoading(false);
    }, 800);
  };

  const getTrendIcon = () => {
    if (counts.trend > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (counts.trend < 0) return <Activity className="h-4 w-4 text-red-500" />;
    return <TrendingUp className="h-4 w-4 text-gray-400 opacity-50" />;
  };

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-white/95 via-amber-50/80 to-gold-50/90 backdrop-blur-xl border-2 border-gold-300/50 hover:border-gold-400/70 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-r from-gold-400/30 to-amber-400/30 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-6 left-6 w-12 h-12 bg-gradient-to-r from-saffron-400/25 to-orange-400/25 rounded-full blur-xl animate-pulse delay-1000" />
      </div>
      
      <CardHeader className="pb-3 relative z-10">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-3 text-lg font-black font-heading">
            <div className="p-3 rounded-xl bg-gradient-to-br from-gold-500/80 to-amber-600/80 shadow-lg border border-gold-400/50">
              <Users className="h-6 w-6 text-white drop-shadow-sm" />
            </div>
            <div>
              <span className="text-gold-800 drop-shadow-sm">Live Pilgrim Count</span>
              <div className="w-20 h-0.5 bg-gradient-to-r from-gold-400 to-amber-400 rounded-full mt-1"></div>
            </div>
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={refreshData}
            disabled={loading}
            className="h-8 w-8 p-0 hover:bg-accent/10"
          >
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Enhanced Main Count Display */}
        <div className="text-center space-y-4 p-4 bg-gradient-to-br from-gold-100/50 to-amber-100/50 rounded-xl border border-gold-200/50 backdrop-blur-sm">
          <div className="flex items-center justify-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-gold-400/30 to-amber-400/30 rounded-lg blur-lg animate-pulse"></div>
              <span className="relative text-5xl font-black font-heading bg-gradient-to-r from-gold-700 via-amber-600 to-orange-600 bg-clip-text text-transparent drop-shadow-lg">
                {counts.current.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-white/80 rounded-full border border-gold-300/50 shadow-sm">
              {getTrendIcon()}
              <span className={cn(
                "text-sm font-bold drop-shadow-sm",
                counts.trend > 0 ? "text-emerald-600" :
                counts.trend < 0 ? "text-red-600" :
                "text-gray-600"
              )}>
                {counts.trend > 0 ? "Rising" : counts.trend < 0 ? "Falling" : "Stable"}
              </span>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-lg font-semibold text-gold-800 drop-shadow-sm">
              of {counts.capacity.toLocaleString()} total capacity
            </p>
            <span className="inline-flex items-center px-3 py-1 text-xs font-bold text-gold-700 bg-gold-200/80 rounded-full border border-gold-300/50">Sacred Occupancy</span>
          </div>
        </div>

        {/* Enhanced Occupancy Progress */}
        <div className="space-y-3 p-4 bg-gradient-to-r from-teal-50/50 to-blue-50/50 rounded-xl border border-teal-200/50">
          <div className="flex justify-between items-center">
            <span className="text-sm font-bold text-teal-800 drop-shadow-sm">Divine Occupancy Level</span>
            <span className="text-lg font-black text-teal-700 drop-shadow-sm">{occupancyRate.toFixed(1)}%</span>
          </div>
          <div className="relative">
            <div className="w-full h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full overflow-hidden shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-teal-500 via-blue-500 to-indigo-500 rounded-full shadow-lg transition-all duration-1000 ease-out animate-pulse" 
                style={{ width: `${occupancyRate}%` }}
              >
                <div className="h-full bg-gradient-to-r from-white/30 to-transparent rounded-full"></div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-teal-400/20 to-blue-400/20 rounded-full blur-sm animate-pulse"></div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex items-center justify-between">
          <Badge 
            variant="outline" 
            className={cn("px-3 py-1 text-sm font-medium border", getStatusColor())}
          >
            {getStatusText()}
          </Badge>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {counts.lastUpdated.toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
          <div className="text-center">
            <p className="text-lg font-bold text-green-600">
              {Math.max(0, counts.capacity - counts.current).toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">Available Space</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-blue-600">
              {Math.max(5, Math.floor(occupancyRate / 8))}m
            </p>
            <p className="text-xs text-muted-foreground">Est. Wait Time</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
