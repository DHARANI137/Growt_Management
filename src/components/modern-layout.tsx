'use client';

import { useState } from 'react';
import { Moon, Sun, Settings, Bell, Search, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';

interface ModernLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  headerActions?: React.ReactNode;
}

export default function ModernLayout({ 
  children, 
  title = "DivineFlow", 
  subtitle = "Sacred Digital Ashram",
  headerActions 
}: ModernLayoutProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
    toast({
      title: `${isDarkMode ? 'Light' : 'Dark'} Sacred Mode`,
      description: `🌙 Switched to ${isDarkMode ? 'divine light' : 'peaceful night'} theme.`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-silk-white via-cloud-white to-sandalwood-light">
      {/* Floating Sacred Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-divine opacity-5 rounded-full blur-xl animate-ethereal-float"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-ethereal opacity-5 rounded-full blur-lg animate-sacred-glow"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-sacred opacity-5 rounded-full blur-2xl animate-divine-pulse"></div>
        <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-nature opacity-5 rounded-full blur-xl animate-ethereal-float"></div>
      </div>

      {/* Modern Header */}
      <header className="sticky top-0 z-50 bg-glass border-divine backdrop-blur-xl">
        <div className="container-sacred">
          <div className="flex items-center justify-between h-20">
            {/* Logo & Brand */}
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-divine rounded-2xl shadow-divine">
                <span className="text-2xl text-white">🛕</span>
              </div>
              <div className="hidden md:block">
                <h1 className="text-2xl font-display font-bold gradient-text gradient-text-divine">
                  {title}
                </h1>
                <p className="text-sm text-charcoal-light font-medium">{subtitle}</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Button variant="ghost" size="sm" className="hover-glow rounded-full p-3">
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="hover-glow rounded-full p-3 relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-divine rounded-full animate-divine-pulse"></span>
              </Button>
              <Button variant="ghost" size="sm" className="hover-glow rounded-full p-3">
                <Settings className="h-5 w-5" />
              </Button>
              
              {/* Theme Toggle */}
              <div className="flex items-center space-x-2 p-2 bg-glass rounded-full border-ethereal">
                <Sun className="h-4 w-4 text-ethereal" />
                <Switch checked={isDarkMode} onCheckedChange={handleThemeToggle} />
                <Moon className="h-4 w-4 text-divine" />
              </div>

              {headerActions}
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden hover-glow rounded-full p-3"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-glass border-t border-divine backdrop-blur-xl">
            <div className="container-sacred py-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-heading font-semibold text-charcoal">Sacred Settings</span>
                <div className="flex items-center space-x-2">
                  <Sun className="h-4 w-4 text-ethereal" />
                  <Switch checked={isDarkMode} onCheckedChange={handleThemeToggle} />
                  <Moon className="h-4 w-4 text-divine" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <Button variant="ghost" className="flex flex-col items-center space-y-2 h-auto py-4">
                  <Search className="h-6 w-6" />
                  <span className="text-xs">Search</span>
                </Button>
                <Button variant="ghost" className="flex flex-col items-center space-y-2 h-auto py-4">
                  <Bell className="h-6 w-6" />
                  <span className="text-xs">Alerts</span>
                </Button>
                <Button variant="ghost" className="flex flex-col items-center space-y-2 h-auto py-4">
                  <Settings className="h-6 w-6" />
                  <span className="text-xs">Settings</span>
                </Button>
              </div>
              {headerActions && (
                <div className="pt-4 border-t border-divine">
                  {headerActions}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10">
        {children}
      </main>

      {/* Sacred Footer */}
      <footer className="bg-glass border-t border-divine backdrop-blur-xl mt-16">
        <div className="container-sacred py-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-3">
              <span className="text-2xl">🕉️</span>
              <span className="font-display text-lg font-semibold gradient-text gradient-text-divine">
                Tat Tvam Asi
              </span>
              <span className="text-2xl">🕉️</span>
            </div>
            <p className="text-charcoal-light text-sm max-w-md mx-auto">
              "Thou Art That" - Connecting the divine within through sacred technology
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-xs text-charcoal-light">
              <span className="flex items-center space-x-1">
                <span>🔔</span>
                <span>Temple Notifications</span>
              </span>
              <span className="flex items-center space-x-1">
                <span>🪷</span>
                <span>Lotus Design</span>
              </span>
              <span className="flex items-center space-x-1">
                <span>📿</span>
                <span>Mala Integration</span>
              </span>
              <span className="flex items-center space-x-1">
                <span>🙏</span>
                <span>Spiritual Guidance</span>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}