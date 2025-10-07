'use client';

import { useState } from 'react';
import { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronLeft, 
  ChevronRight,
  Accessibility,
  Siren,
  HelpCircle as Help
} from 'lucide-react';

interface SidebarItemProps {
  id: string;
  label: string;
  icon: LucideIcon | string;
  isActive?: boolean;
  onClick?: () => void;
  badge?: string | number;
  disabled?: boolean;
}

interface SidebarSectionProps {
  title: string;
  items: SidebarItemProps[];
  activeItem?: string;
  onItemClick?: (id: string) => void;
}

interface ModernSidebarProps {
  sections: SidebarSectionProps[];
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  footer?: React.ReactNode;
  className?: string;
}

function SidebarItem({ 
  id, 
  label, 
  icon: Icon, 
  isActive = false, 
  onClick, 
  badge, 
  disabled = false 
}: SidebarItemProps) {
  return (
    <Button
      variant="ghost"
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full justify-start h-12 px-4 rounded-xl group relative overflow-hidden
        transition-all duration-300 hover-lift
        ${isActive 
          ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg border-2 border-orange-400 hover:shadow-xl' 
          : 'bg-gradient-to-r from-yellow-50 to-orange-50 text-red-900 hover:text-white hover:bg-gradient-to-r hover:from-orange-400 hover:to-amber-400 border-2 border-orange-200 hover:border-orange-300 hover:shadow-lg'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      {/* Background Glow Effect */}
      {isActive && (
        <div className="absolute inset-0 bg-orange-300/20 rounded-xl animate-pulse" />
      )}
      
      {/* Icon */}
      <div className="relative z-10 flex items-center space-x-3 w-full">
        <div className={`flex-shrink-0 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`}>
          {typeof Icon === 'string' ? (
            <span className="text-xl">{Icon}</span>
          ) : (
            <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-red-900 group-hover:text-white'}`} />
          )}
        </div>
        
        <span className={`font-semibold truncate group-data-[collapsible=icon]:hidden ${isActive ? 'text-white' : 'text-red-900 group-hover:text-white'}`}>
          {label}
        </span>
        
        {badge && (
          <Badge 
            variant={isActive ? "secondary" : "default"}
            className="ml-auto group-data-[collapsible=icon]:hidden"
          >
            {badge}
          </Badge>
        )}
      </div>
    </Button>
  );
}

function SidebarSection({ title, items, activeItem, onItemClick }: SidebarSectionProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-xs font-bold uppercase tracking-wider text-red-800 px-4 group-data-[collapsible=icon]:hidden">
        {title}
      </h3>
      <div className="space-y-2">
        {items.map((item) => (
          <SidebarItem
            key={item.id}
            {...item}
            isActive={item.id === activeItem}
            onClick={() => onItemClick?.(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default function ModernSidebar({
  sections,
  isCollapsed = false,
  onToggleCollapse,
  footer,
  className = ''
}: ModernSidebarProps) {
  const [isAccessibilityOn, setIsAccessibilityOn] = useState(false);

  return (
    <div 
      className={`
        bg-gradient-to-b from-amber-50 via-yellow-50 to-orange-100 border-r-2 border-orange-300 backdrop-blur-xl shadow-xl
        transition-all duration-300 ease-out flex flex-col
        ${isCollapsed ? 'w-16' : 'w-72'}
        ${className}
      `}
      data-collapsible={isCollapsed ? 'icon' : 'expanded'}
    >
      {/* Header */}
      <div className="p-4 border-b-2 border-orange-300 bg-gradient-to-r from-orange-200 to-amber-200">
        <div className="flex items-center justify-between">
          <div className={`flex items-center space-x-3 ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="p-2.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl shadow-lg border border-orange-400">
              <span className="text-lg text-white">🛕</span>
            </div>
            {!isCollapsed && (
              <div>
                <h2 className="font-heading font-bold text-red-900 text-lg">Sacred Menu</h2>
                <p className="text-xs text-red-800 font-medium">Navigate your journey</p>
              </div>
            )}
          </div>
          
          {onToggleCollapse && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleCollapse}
              className="hover:bg-orange-300 text-red-900 hover:text-red-800 rounded-full p-2 transition-all duration-300 border border-orange-300 hover:border-orange-400"
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {sections.map((section, index) => (
          <SidebarSection key={index} {...section} />
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t-2 border-orange-300 space-y-3 bg-gradient-to-r from-orange-200 to-amber-200">
        {/* Accessibility Toggle */}
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} p-3 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl border-2 border-orange-300 shadow-lg`}>
          <div className={`flex items-center space-x-3 ${isCollapsed ? 'justify-center' : ''}`}>
            <Accessibility className="h-5 w-5 text-red-800" />
            {!isCollapsed && (
              <span className="text-sm font-semibold text-red-900">Accessibility</span>
            )}
          </div>
          {!isCollapsed && (
            <Switch
              checked={isAccessibilityOn}
              onCheckedChange={setIsAccessibilityOn}
            />
          )}
        </div>

        {/* Emergency SOS */}
        <Button
          variant="destructive"
          className={`w-full ${isCollapsed ? 'p-3' : 'justify-center h-12'} rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 bg-red-600 hover:bg-red-700 border-2 border-red-500`}
        >
          <Siren className="h-5 w-5" />
          {!isCollapsed && <span className="ml-2">Sacred Emergency</span>}
        </Button>

        {/* Help */}
        {!isCollapsed && (
          <Button
            variant="ghost"
            className="w-full justify-start h-10 text-charcoal hover:text-divine"
          >
            <Help className="h-4 w-4 mr-2" />
            Help & Support
          </Button>
        )}

        {footer}
      </div>
    </div>
  );
}