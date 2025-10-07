'use client';

import { useState } from 'react';
import { 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Settings, 
  User, 
  Bell, 
  Search,
  Crown,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ModernNavbarProps {
  title?: string;
  subtitle?: string;
  activeTab?: 'pilgrim' | 'authority';
  onThemeToggle?: () => void;
  isDarkMode?: boolean;
}

export default function ModernNavbar({ 
  title = "DivineFlow", 
  subtitle = "Sacred Digital Ashram",
  activeTab = 'pilgrim',
  onThemeToggle,
  isDarkMode = false
}: ModernNavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', href: '#', active: true },
    { label: 'Services', href: '#' },
    { label: 'Events', href: '#' },
    { label: 'About', href: '#' },
  ];

  return (
    <header className="sacred-header sticky top-0 z-50 w-full">
      <div className="container-sacred">
        <div className="flex h-20 items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center space-x-6">
            {/* Enhanced Sacred Logo */}
            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 bg-devotional-gradient rounded-2xl shadow-2xl hover:scale-110 transition-all duration-300">
                <span className="text-3xl animate-divine-pulse drop-shadow-lg">🕉️</span>
              </div>
              <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full shadow-lg border-2 border-sandalwood-cream animate-sacred-glow ${
                activeTab === 'pilgrim' ? 'bg-sacred-saffron' : 'bg-peacock-blue'
              }`} />
            </div>
            
            {/* Enhanced Title & Subtitle */}
            <div className="hidden sm:block space-y-1">
              <h1 className="text-3xl font-display font-black sacred-gradient-text drop-shadow-lg">
                {title}
              </h1>
              <p className="text-base text-foreground font-bold">
                {subtitle}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`relative px-6 py-3 rounded-xl font-heading font-bold transition-all duration-300 ${
                  item.active
                    ? 'text-white bg-spiritual-energy-gradient shadow-lg'
                    : 'text-foreground hover:text-sacred-saffron hover:bg-sacred-saffron/15 hover:shadow-md'
                }`}
              >
                {item.label}
                {item.active && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-devotional-gradient rounded-full shadow-lg animate-divine-pulse" />
                )}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            {/* Search Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="relative text-foreground hover:text-sacred-saffron hover:bg-sacred-saffron/15 hover:scale-110 transition-all duration-300 rounded-xl"
            >
              <Search className="h-6 w-6" />
            </Button>

            {/* Enhanced Notifications */}
            <Button
              variant="ghost"
              size="icon"
              className="relative text-foreground hover:text-peacock-blue hover:bg-peacock-blue/15 hover:scale-110 transition-all duration-300 rounded-xl"
            >
              <Bell className="h-6 w-6" />
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-error to-coral-orange rounded-full animate-divine-pulse shadow-lg border-2 border-white" />
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onThemeToggle}
              className="text-foreground hover:text-temple-gold hover:bg-temple-gold/10 hover:scale-110 transition-all duration-300 rounded-xl"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            {/* Role Indicator */}
            <div className={`hidden sm:flex items-center space-x-2 px-3 py-2 rounded-sacred ${
              activeTab === 'pilgrim' 
                ? 'bg-gradient-primary text-primary-foreground' 
                : 'bg-gradient-secondary text-secondary-foreground'
            }`}>
              {activeTab === 'pilgrim' ? (
                <Crown className="h-4 w-4" />
              ) : (
                <Shield className="h-4 w-4" />
              )}
              <span className="text-sm font-heading font-semibold capitalize">
                {activeTab}
              </span>
            </div>

            {/* User Menu */}
            <Button
              variant="ghost"
              size="icon"
              className="text-medium-contrast hover:text-high-contrast hover:bg-muted"
            >
              <User className="h-5 w-5" />
            </Button>

            {/* Settings */}
            <Button
              variant="ghost"
              size="icon"
              className="text-medium-contrast hover:text-high-contrast hover:bg-muted"
            >
              <Settings className="h-5 w-5" />
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-medium-contrast hover:text-high-contrast hover:bg-muted"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Search Bar (Expandable) */}
        {isSearchOpen && (
          <div className="pb-4 animate-slide-up">
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search temple services, events, guides..."
                className="w-full px-4 py-3 pl-12 bg-surface border border-border rounded-sacred focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                autoFocus
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-border bg-surface shadow-strong">
          <div className="container-sacred py-4">
            <nav className="space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`block px-4 py-3 rounded-sacred font-heading font-medium transition-all duration-300 ${
                    item.active
                      ? 'text-primary bg-primary/10'
                      : 'text-medium-contrast hover:text-high-contrast hover:bg-muted'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            
            {/* Mobile Role Indicator */}
            <div className={`mt-4 flex items-center justify-center space-x-2 px-4 py-3 rounded-sacred ${
              activeTab === 'pilgrim' 
                ? 'bg-gradient-primary text-primary-foreground' 
                : 'bg-gradient-secondary text-secondary-foreground'
            }`}>
              {activeTab === 'pilgrim' ? (
                <Crown className="h-5 w-5" />
              ) : (
                <Shield className="h-5 w-5" />
              )}
              <span className="font-heading font-semibold capitalize">
                {activeTab} Mode Active
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}