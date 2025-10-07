'use client';

import { useState } from 'react';
import { Users, Shield, Crown, Key } from 'lucide-react';

interface ModernSwitchButtonProps {
  activeTab: 'pilgrim' | 'authority';
  onTabChange: (tab: 'pilgrim' | 'authority') => void;
  className?: string;
}

export default function ModernSwitchButton({ 
  activeTab, 
  onTabChange, 
  className = '' 
}: ModernSwitchButtonProps) {
  return (
    <div className={`relative bg-surface border border-border rounded-sacred p-1 shadow-soft ${className}`}>
      {/* Background Slider */}
      <div 
        className={`absolute top-1 bottom-1 w-1/2 bg-gradient-primary rounded-sacred transition-all duration-300 ease-out shadow-medium ${
          activeTab === 'authority' ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      
      {/* Switch Options */}
      <div className="relative flex">
        {/* Pilgrim Option */}
        <button
          onClick={() => onTabChange('pilgrim')}
          className={`
            flex-1 flex items-center justify-center space-x-3 py-4 px-6 rounded-sacred font-heading font-bold text-lg transition-all duration-300 ease-out relative z-10
            ${activeTab === 'pilgrim' 
              ? 'text-primary-foreground' 
              : 'text-muted-foreground hover:text-foreground'
            }
          `}
        >
          <Users className={`h-6 w-6 transition-all duration-300 ${
            activeTab === 'pilgrim' ? 'scale-110' : 'scale-100'
          }`} />
          <div className="flex flex-col items-start">
            <span className="text-lg">Pilgrim</span>
            <span className={`text-xs opacity-80 ${
              activeTab === 'pilgrim' ? 'text-primary-foreground' : 'text-muted-foreground'
            }`}>
              Devotee Portal
            </span>
          </div>
          {activeTab === 'pilgrim' && (
            <Crown className="h-5 w-5 animate-divine-pulse" />
          )}
        </button>
        
        {/* Authority Option */}
        <button
          onClick={() => onTabChange('authority')}
          className={`
            flex-1 flex items-center justify-center space-x-3 py-4 px-6 rounded-sacred font-heading font-bold text-lg transition-all duration-300 ease-out relative z-10
            ${activeTab === 'authority' 
              ? 'text-primary-foreground' 
              : 'text-muted-foreground hover:text-foreground'
            }
          `}
        >
          <Shield className={`h-6 w-6 transition-all duration-300 ${
            activeTab === 'authority' ? 'scale-110' : 'scale-100'
          }`} />
          <div className="flex flex-col items-start">
            <span className="text-lg">Authority</span>
            <span className={`text-xs opacity-80 ${
              activeTab === 'authority' ? 'text-primary-foreground' : 'text-muted-foreground'
            }`}>
              Admin Control
            </span>
          </div>
          {activeTab === 'authority' && (
            <Key className="h-5 w-5 animate-divine-pulse" />
          )}
        </button>
      </div>
      
      {/* Status Indicator */}
      <div className="absolute -top-2 -right-2">
        <div className={`w-4 h-4 rounded-full shadow-soft animate-divine-pulse ${
          activeTab === 'pilgrim' ? 'bg-saffron' : 'bg-sacred-blue'
        }`} />
      </div>
    </div>
  );
}

// Large Standalone Switch Button
export function LargeSwitchButton({ 
  activeTab, 
  onTabChange, 
  className = '' 
}: ModernSwitchButtonProps) {
  return (
    <div className={`flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto ${className}`}>
      {/* Pilgrim Button */}
      <button
        onClick={() => onTabChange('pilgrim')}
        className={`
          flex-1 group relative overflow-hidden rounded-sacred p-8 text-left transition-all duration-500 ease-out transform hover:scale-105 hover:-translate-y-2
          ${activeTab === 'pilgrim' 
            ? 'bg-gradient-primary text-primary-foreground shadow-glow' 
            : 'bg-surface text-foreground border border-border shadow-soft hover:shadow-medium'
          }
        `}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 text-6xl">🕉️</div>
          <div className="absolute bottom-4 left-4 text-4xl">🪷</div>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center space-x-4 mb-4">
            <div className={`p-3 rounded-sacred transition-all duration-300 ${
              activeTab === 'pilgrim' 
                ? 'bg-gradient-to-r from-temple-gold/30 to-saffron/40 text-primary-foreground divine-glow' 
                : 'bg-gradient-to-r from-saffron/15 to-temple-gold/20 text-saffron border border-saffron/30'
            }`}>
              <Users className="h-8 w-8" />
            </div>
            {activeTab === 'pilgrim' && (
              <Crown className="h-6 w-6 animate-divine-pulse" />
            )}
          </div>
          
          <h3 className="text-2xl font-heading font-bold mb-2">
            Pilgrim Dashboard
          </h3>
          
          <p className={`text-sm mb-4 ${
            activeTab === 'pilgrim' 
              ? 'text-primary-foreground/80' 
              : 'text-muted-foreground'
          }`}>
            Sacred journey planning, darshan booking, and spiritual guidance
          </p>
          
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              activeTab === 'pilgrim' ? 'bg-temple-gold divine-glow' : 'bg-saffron'
            }`} />
            <span className={`text-xs font-medium ${
              activeTab === 'pilgrim' 
                ? 'text-primary-foreground' 
                : 'text-saffron'
            }`}>
              {activeTab === 'pilgrim' ? 'ACTIVE' : 'SELECT'}
            </span>
          </div>
        </div>
      </button>
      
      {/* Authority Button */}
      <button
        onClick={() => onTabChange('authority')}
        className={`
          flex-1 group relative overflow-hidden rounded-sacred p-8 text-left transition-all duration-500 ease-out transform hover:scale-105 hover:-translate-y-2
          ${activeTab === 'authority' 
            ? 'bg-gradient-secondary text-secondary-foreground shadow-glow' 
            : 'bg-surface text-foreground border border-border shadow-soft hover:shadow-medium'
          }
        `}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 text-6xl">⚡</div>
          <div className="absolute bottom-4 left-4 text-4xl">🛡️</div>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center space-x-4 mb-4">
            <div className={`p-3 rounded-sacred transition-all duration-300 ${
              activeTab === 'authority' 
                ? 'bg-gradient-to-r from-divine-teal/30 to-sacred-blue/40 text-secondary-foreground divine-glow' 
                : 'bg-gradient-to-r from-sacred-blue/15 to-divine-teal/20 text-sacred-blue border border-sacred-blue/30'
            }`}>
              <Shield className="h-8 w-8" />
            </div>
            {activeTab === 'authority' && (
              <Key className="h-6 w-6 animate-divine-pulse" />
            )}
          </div>
          
          <h3 className="text-2xl font-heading font-bold mb-2">
            Authority Control
          </h3>
          
          <p className={`text-sm mb-4 ${
            activeTab === 'authority' 
              ? 'text-secondary-foreground/80' 
              : 'text-muted-foreground'
          }`}>
            Temple operations, crowd management, and administrative oversight
          </p>
          
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              activeTab === 'authority' ? 'bg-divine-teal divine-glow' : 'bg-sacred-blue'
            }`} />
            <span className={`text-xs font-medium ${
              activeTab === 'authority' 
                ? 'text-secondary-foreground' 
                : 'text-sacred-blue'
            }`}>
              {activeTab === 'authority' ? 'ACTIVE' : 'SELECT'}
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}