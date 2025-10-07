'use client';

import { type ComponentType } from 'react';
import { Button } from '@/components/ui/button';

interface FeatureCardProps {
  icon: ComponentType<{ className?: string }> | string;
  title: string;
  description: string;
  gradient?: 'divine' | 'ethereal' | 'sacred' | 'nature' | 'royal';
  onClick?: () => void;
  badge?: string;
  isActive?: boolean;
  className?: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  gradient = 'divine',
  onClick,
  badge,
  isActive = false,
  className = ''
}: FeatureCardProps) {
  const getGradientClass = () => {
    switch (gradient) {
      case 'divine': return 'bg-gradient-primary';
      case 'ethereal': return 'bg-gradient-secondary';
      case 'sacred': return 'bg-gradient-accent';
      case 'nature': return 'bg-gradient-emerald';
      case 'royal': return 'bg-gradient-royal';
      default: return 'bg-gradient-primary';
    }
  };

  return (
    <div 
      className={`temple-card p-8 hover:scale-105 cursor-pointer group transition-all duration-300 ${isActive ? 'ring-4 ring-saffron shadow-2xl' : ''} ${className} relative overflow-hidden`}
      onClick={onClick}
    >
      {/* Enhanced Badge */}
      {badge && (
        <div className="absolute -top-3 -right-3 px-4 py-2 bg-gradient-sunset text-charcoal-black text-sm font-bold rounded-full shadow-2xl animate-divine-pulse border-2 border-temple-gold">
          {badge}
        </div>
      )}

      {/* Enhanced Icon */}
      <div className={`w-20 h-20 rounded-3xl ${getGradientClass()} flex items-center justify-center mb-8 group-hover:scale-125 transition-all duration-500 shadow-2xl divine-glow`}>
        {typeof Icon === 'string' ? (
          <span className="text-4xl drop-shadow-lg">{Icon}</span>
        ) : (
          <Icon className="h-10 w-10 text-white drop-shadow-lg" />
        )}
      </div>

      {/* Enhanced Content */}
      <div className="space-y-4">
        <h3 className="font-heading text-2xl font-black text-foreground group-hover:sacred-gradient-text transition-all duration-300">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed text-base font-medium">
          {description}
        </p>
      </div>

      {/* Enhanced Hover Effect */}
      <div className="absolute bottom-0 left-0 w-0 h-2 bg-gradient-primary group-hover:w-full transition-all duration-700 rounded-full shadow-lg"></div>
      <div className="absolute top-0 right-0 w-0 h-0 bg-gradient-accent group-hover:w-4 group-hover:h-4 transition-all duration-500 rounded-full"></div>
    </div>
  );
}

interface FeatureGridProps {
  features: Omit<FeatureCardProps, 'className'>[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export function FeatureGrid({ 
  features, 
  columns = 3,
  className = ''
}: FeatureGridProps) {
  const gridClass = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  }[columns];

  return (
    <div className={`grid ${gridClass} gap-6 ${className}`}>
      {features.map((feature, index) => (
        <FeatureCard 
          key={index} 
          {...feature}
          className="animate-blessed-entrance"

        />
      ))}
    </div>
  );
}

interface DashboardSwitchProps {
  activeTab: 'pilgrim' | 'authority';
  onTabChange: (tab: 'pilgrim' | 'authority') => void;
  className?: string;
}

export function DashboardSwitch({ 
  activeTab, 
  onTabChange,
  className = ''
}: DashboardSwitchProps) {
  return (
    <div className={`relative bg-glass rounded-2xl p-1 border-divine shadow-divine ${className}`}>
      {/* Background Slider */}
      <div 
        className={`absolute top-1 bottom-1 w-1/2 bg-divine rounded-xl transition-all duration-500 ease-out shadow-lg ${
          activeTab === 'authority' ? 'left-1' : 'left-1/2'
        }`}
      />
      
      {/* Buttons */}
      <div className="relative flex">
        <Button
          variant="ghost"
          onClick={() => onTabChange('authority')}
          className={`flex-1 h-14 rounded-xl font-heading font-semibold transition-all duration-300 ${
            activeTab === 'authority' 
              ? 'text-white' 
              : 'text-charcoal hover:text-divine'
          }`}
        >
          <span className="mr-2">🛡️</span>
          Authority Portal
          <span className="ml-2 text-xs">⚡</span>
        </Button>
        
        <Button
          variant="ghost"
          onClick={() => onTabChange('pilgrim')}
          className={`flex-1 h-14 rounded-xl font-heading font-semibold transition-all duration-300 ${
            activeTab === 'pilgrim' 
              ? 'text-white' 
              : 'text-charcoal hover:text-divine'
          }`}
        >
          <span className="mr-2">🙏</span>
          Sadhak Services
          <span className="ml-2 text-xs">🪷</span>
        </Button>
      </div>
    </div>
  );
}