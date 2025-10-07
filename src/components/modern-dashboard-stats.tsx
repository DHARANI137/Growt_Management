'use client';

import { TrendingUp, ChevronDown as TrendingDown, Minus } from 'lucide-react';
import type { ComponentType } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ComponentType<{ className?: string }> | string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  gradient?: 'divine' | 'ethereal' | 'sacred' | 'nature' | 'royal' | 'saffron' | 'teal' | 'maroon' | 'deepBlue' | 'gold' | 'ivory';
  iconColor?: string;
  bgGradient?: string;
  className?: string;
}

interface MetricDisplayProps {
  label: string;
  value: string | number;
  unit?: string;
  color?: 'divine' | 'ethereal' | 'sacred' | 'success' | 'warning' | 'error';
}

interface ProgressRingProps {
  value: number;
  max: number;
  size?: 'sm' | 'md' | 'lg';
  color?: 'divine' | 'ethereal' | 'sacred';
  label?: string;
  showValue?: boolean;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  gradient = 'divine',
  iconColor = 'text-amber-400',
  bgGradient = 'from-amber-500/20 via-orange-500/20 to-yellow-500/20',
  className = ''
}: StatCardProps) {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-emerald-500" />;
      case 'down': return <TrendingDown className="h-4 w-4 text-red-500" />;
      default: return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'down': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getGradientClasses = () => {
    switch (gradient) {
      case 'saffron': return 'from-amber-500/10 via-orange-500/10 to-yellow-500/10';
      case 'teal': return 'from-teal-500/10 via-cyan-500/10 to-blue-500/10';
      case 'maroon': return 'from-red-500/10 via-rose-500/10 to-pink-500/10';
      case 'deepBlue': return 'from-indigo-500/10 via-blue-500/10 to-purple-500/10';
      case 'gold': return 'from-yellow-500/10 via-amber-500/10 to-orange-500/10';
      case 'ivory': return 'from-stone-500/10 via-neutral-500/10 to-gray-500/10';
      default: return bgGradient;
    }
  };

  const getBorderGradient = () => {
    switch (gradient) {
      case 'saffron': return 'border-gradient-saffron';
      case 'teal': return 'border-gradient-teal';
      case 'maroon': return 'border-gradient-maroon';
      case 'deepBlue': return 'border-gradient-blue';
      case 'gold': return 'border-gradient-gold';
      default: return 'border-gradient-divine';
    }
  };

  return (
    <div className={`group relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 ${className}`}>
      {/* Animated Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${getGradientClasses()} opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />
      
      {/* Glowing Border Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Content */}
      <div className="relative z-10 p-6">
        {/* Header with Icon */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-800 mb-1 tracking-wide">
              {title}
            </h3>
            {subtitle && (
              <p className="text-sm text-gray-600 font-medium">
                {subtitle}
              </p>
            )}
          </div>
          
          {/* Animated Icon Container */}
          <div className={`relative p-3 rounded-xl bg-gradient-to-br ${getGradientClasses()} border border-white/30 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
            {/* Icon Glow Effect */}
            <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${getGradientClasses()} blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-500`} />
            
            {typeof Icon === 'string' ? (
              <span className="relative text-2xl filter drop-shadow-lg">{Icon}</span>
            ) : (
              <Icon className={`relative h-6 w-6 ${iconColor} filter drop-shadow-lg`} />
            )}
          </div>
        </div>

        {/* Value Display */}
        <div className="mb-4">
          <div className="text-4xl font-black text-gray-800 tracking-tight mb-1 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text">
            {value}
          </div>
        </div>

        {/* Trend Indicator */}
        {trend && trendValue && (
          <div className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-semibold border ${getTrendColor()} backdrop-blur-sm`}>
            {getTrendIcon()}
            <span>{trendValue}</span>
            <span className="text-xs opacity-75">vs last period</span>
          </div>
        )}

        {/* Animated Particles Effect */}
        <div className="absolute top-4 right-4 w-2 h-2 bg-white/40 rounded-full animate-pulse" />
        <div className="absolute bottom-6 left-6 w-1 h-1 bg-white/30 rounded-full animate-pulse delay-300" />
      </div>

      {/* Hover Shine Effect */}
      <div className="absolute inset-0 -top-2 -left-2 w-4 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-full transition-all duration-700 transform -skew-x-12" />
    </div>
  );
}

export function MetricDisplay({
  label,
  value,
  unit,
  color = 'divine'
}: MetricDisplayProps) {
  const colorClasses = {
    divine: 'text-saffron',
    ethereal: 'text-sacred-blue',
    sacred: 'text-spiritual-purple',
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-error'
  };

  return (
    <div className="text-center space-y-2">
      <div className={`text-2xl font-bold font-heading ${colorClasses[color]}`}>
        {value}
        {unit && <span className="text-lg text-muted-foreground ml-1">{unit}</span>}
      </div>
      <div className="text-sm text-foreground font-medium">
        {label}
      </div>
    </div>
  );
}

export function ProgressRing({
  value,
  max,
  size = 'md',
  color = 'divine',
  label,
  showValue = true
}: ProgressRingProps) {
  const percentage = Math.min((value / max) * 100, 100);
  const circumference = 2 * Math.PI * 45; // radius of 45
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const sizes = {
    sm: { container: 'w-16 h-16', text: 'text-xs' },
    md: { container: 'w-24 h-24', text: 'text-sm' },
    lg: { container: 'w-32 h-32', text: 'text-base' }
  };

  const colors = {
    divine: 'stroke-saffron',
    ethereal: 'stroke-sacred-blue',
    sacred: 'stroke-spiritual-purple'
  };

  return (
    <div className="flex flex-col items-center space-y-2">
      <div className={`relative ${sizes[size].container}`}>
        <svg className="transform -rotate-90 w-full h-full">
          {/* Background circle */}
          <circle
            cx="50%"
            cy="50%"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted opacity-20"
          />
          {/* Progress circle */}
          <circle
            cx="50%"
            cy="50%"
            r="45"
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            className={colors[color]}
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: strokeDashoffset,
              transition: 'stroke-dashoffset 0.5s ease-in-out'
            }}
          />
        </svg>
        
        {/* Center text */}
        {showValue && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`font-bold font-heading text-foreground ${sizes[size].text}`}>
              {Math.round(percentage)}%
            </span>
          </div>
        )}
      </div>
      
      {label && (
        <span className="text-sm text-muted-foreground font-medium text-center">
          {label}
        </span>
      )}
    </div>
  );
}

interface DashboardStatsProps {
  stats: StatCardProps[];
  className?: string;
}

export function DashboardStats({ stats, className = '' }: DashboardStatsProps) {
  return (
    <div className={`grid-responsive ${className}`}>
      {stats.map((stat, index) => (
        <StatCard 
          key={index} 
          {...stat}
          className="animate-blessed-entrance"
        />
      ))}
    </div>
  );
}

interface QuickMetricsProps {
  metrics: MetricDisplayProps[];
  title?: string;
  className?: string;
}

export function QuickMetrics({ 
  metrics, 
  title = "Live Metrics",
  className = '' 
}: QuickMetricsProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-xl border border-white/30 shadow-2xl hover:shadow-3xl transition-all duration-500 ${className}`}>
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-blue-500/10 to-indigo-500/10 opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(0,172,193,0.1)_0%,transparent_50%)]" />
      
      <div className="relative z-10 p-6">
        {title && (
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center space-x-3">
              <span className="text-3xl animate-pulse">📊</span>
              <h3 className="text-xl font-bold text-gray-800">{title}</h3>
              <span className="text-2xl animate-bounce">⚡</span>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((metric, index) => {
            const colorClasses = {
              divine: 'from-amber-500/20 to-orange-500/20 border-amber-200',
              ethereal: 'from-teal-500/20 to-blue-500/20 border-teal-200',
              sacred: 'from-purple-500/20 to-pink-500/20 border-purple-200',
              success: 'from-emerald-500/20 to-green-500/20 border-emerald-200',
              warning: 'from-yellow-500/20 to-amber-500/20 border-yellow-200',
              error: 'from-red-500/20 to-rose-500/20 border-red-200'
            };
            
            const textColors = {
              divine: 'text-amber-700',
              ethereal: 'text-teal-700',
              sacred: 'text-purple-700',
              success: 'text-emerald-700',
              warning: 'text-yellow-700',
              error: 'text-red-700'
            };

            return (
              <div 
                key={index}
                className={`group relative p-4 rounded-xl bg-gradient-to-br ${colorClasses[metric.color || 'divine']} border hover:scale-105 transition-all duration-300 cursor-pointer`}
              >
                <div className="text-center space-y-2">
                  <div className={`text-2xl font-black ${textColors[metric.color || 'divine']}`}>
                    {metric.value}
                    {metric.unit && <span className="text-sm ml-1">{metric.unit}</span>}
                  </div>
                  <div className="text-sm font-medium text-gray-600">
                    {metric.label}
                  </div>
                </div>
                
                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface ProgressDashboardProps {
  items: Array<{
    label: string;
    value: number;
    max: number;
    color?: 'divine' | 'ethereal' | 'sacred';
  }>;
  title?: string;
  className?: string;
}

export function ProgressDashboard({ 
  items, 
  title = "Sacred Progress",
  className = '' 
}: ProgressDashboardProps) {
  return (
    <Card className={`temple-card bg-gradient-to-br from-card to-muted/50 ${className}`}>
      {title && (
        <CardHeader>
          <CardTitle className="font-heading text-foreground flex items-center space-x-2">
            <span>🎯</span>
            <span>{title}</span>
          </CardTitle>
        </CardHeader>
      )}
      
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <ProgressRing
              key={index}
              value={item.value}
              max={item.max}
              color={item.color}
              label={item.label}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}