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
  gradient?: 'divine' | 'ethereal' | 'sacred' | 'nature' | 'royal';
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
  className = ''
}: StatCardProps) {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4" />;
      case 'down': return <TrendingDown className="h-4 w-4" />;
      default: return <Minus className="h-4 w-4" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      default: return 'text-foreground';
    }
  };

  return (
    <Card className={`temple-card hover-lift bg-gradient-to-br from-card to-muted/50 ${className}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-sm font-heading font-medium text-foreground">
          {title}
        </CardTitle>
        <div className={`p-2 rounded-xl shadow-lg ${
          gradient === 'divine' ? 'bg-gradient-to-r from-saffron to-temple-gold' :
          gradient === 'ethereal' ? 'bg-gradient-to-r from-sacred-blue to-divine-teal' :
          gradient === 'sacred' ? 'bg-gradient-to-r from-spiritual-purple to-lotus-pink' :
          gradient === 'nature' ? 'bg-gradient-to-r from-divine-teal to-sacred-blue' :
          'bg-gradient-to-r from-lotus-pink to-spiritual-purple'
        }`}>
          {typeof Icon === 'string' ? (
            <span className="text-lg text-white">{Icon}</span>
          ) : (
            <Icon className="h-5 w-5 text-white" />
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="space-y-1">
          <div className="text-3xl font-bold font-heading text-foreground">
            {value}
          </div>
          {subtitle && (
            <p className="text-sm text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
        
        {trend && trendValue && (
          <div className={`flex items-center space-x-1 text-sm ${getTrendColor()}`}>
            {getTrendIcon()}
            <span className="font-medium">{trendValue}</span>
            <span className="text-muted-foreground">from last period</span>
          </div>
        )}
      </CardContent>
    </Card>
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
    <Card className={`temple-card bg-gradient-to-br from-card to-muted/50 ${className}`}>
      {title && (
        <CardHeader>
          <CardTitle className="font-heading text-foreground flex items-center space-x-2">
            <span>📊</span>
            <span>{title}</span>
          </CardTitle>
        </CardHeader>
      )}
      
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <MetricDisplay key={index} {...metric} />
          ))}
        </div>
      </CardContent>
    </Card>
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