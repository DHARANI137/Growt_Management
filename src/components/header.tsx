'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  Building2, 
  Siren, 
  Search, 
  Calendar, 
  Accessibility, 
  Moon, 
  Sun, 
  Settings, 
  User, 
  LogOut,
  Bell,
  HelpCircle as Help
} from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  const { toast } = useToast();
  const [isAccessibilityOn, setIsAccessibilityOn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleAccessibilityToggle = (checked: boolean) => {
    setIsAccessibilityOn(checked);
    toast({
      title: `Accessibility Mode ${checked ? 'Enabled' : 'Disabled'}`,
      description: checked
        ? '🙏 High contrast and screen reader support are now active for better dharmic experience.'
        : '✨ Default sacred viewing mode has been restored.',
    });
  };

  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
    toast({
      title: `${isDarkMode ? 'Light' : 'Dark'} Sacred Mode Enabled`,
      description: `🌙 Switched to ${isDarkMode ? 'divine light' : 'peaceful night'} theme for optimal spiritual viewing.`,
    });
  };

  const handleSOSConfirm = () => {
    toast({
      variant: 'destructive',
      title: '🚨 Divine Emergency Response Activated',
      description: '🕉️ Temple authorities and emergency services have been immediately notified. Help is on the way.',
    });
  };

  return (
    <header className="sticky top-0 z-50 flex h-20 items-center gap-4 sacred-header divine-shadow px-4 md:px-8">
      {/* Sacred Om Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="text-6xl absolute top-2 left-10 text-current">🕉️</div>
        <div className="text-4xl absolute top-3 right-20 text-current">🪷</div>
        <div className="text-3xl absolute top-4 left-1/2 text-current">✨</div>
      </div>
      
      {/* Sacred Logo and Title */}
      <div className="flex items-center gap-4 relative z-10">
        <div className="p-3 rounded-xl divine-bg divine-shadow">
          <span className="text-2xl text-white">🛕</span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold sacred-heading tracking-tight">
            <span className="divine-bg bg-clip-text text-transparent">DivineFlow</span>
          </h1>
          <div className="flex items-center gap-2">
            <span className="text-xs divine-text font-medium">Sacred Digital Ashram</span>
            <span className="text-xs">🙏</span>
          </div>
        </div>
      </div>

      {/* Sacred Navigation */}
      <nav className="ml-auto flex items-center gap-3 relative z-10">
        {/* Divine Quick Actions */}
        <div className="hidden md:flex items-center gap-2 mr-4">
          <Button variant="ghost" size="sm" className="h-10 w-10 p-0 hover:aura-glow rounded-full group">
            <Bell className="h-4 w-4 group-hover:animate-pulse" />
          </Button>
          <Button variant="ghost" size="sm" className="h-10 w-10 p-0 hover:aura-glow rounded-full group">
            <Search className="h-4 w-4 group-hover:scale-110 transition-transform" />
          </Button>
          <Button variant="ghost" size="sm" className="h-10 w-10 p-0 hover:aura-glow rounded-full group">
            <Calendar className="h-4 w-4 group-hover:scale-110 transition-transform" />
          </Button>
        </div>

        {/* Sacred Emergency SOS */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button 
              variant="destructive" 
              size="sm" 
              className="pulse-glow hidden md:flex items-center gap-2 h-10 px-4 font-semibold sacred-heading rounded-full"
            >
              <span className="text-sm">🚨</span>
              Sacred Emergency
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="sacred-card divine-shadow">
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center gap-2 text-destructive sacred-heading">
                <span className="text-xl">🚨</span>
                Divine Emergency Response
              </AlertDialogTitle>
              <AlertDialogDescription className="text-base divine-text">
                <span className="text-lg mb-2 block">🕉️ Om Gam Ganapataye Namaha 🕉️</span>
                Are you sure you need to activate the sacred emergency system? This will immediately alert all temple authorities 
                and emergency services with your exact location.
                <br /><br />
                <strong className="sacred-heading">🙏 Only use this in a genuine emergency situation where divine intervention is needed.</strong>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="sacred-border">Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleSOSConfirm} className="bg-destructive hover:bg-destructive/90">
                <span className="mr-2">🚨</span>
                Yes, I need divine help now
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Sacred Theme Toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleThemeToggle}
          className="h-10 w-10 p-0 hover:aura-glow rounded-full group"
          title={isDarkMode ? "Switch to Divine Light Mode" : "Switch to Peaceful Night Mode"}
        >
          {isDarkMode ? <span className="text-lg group-hover:scale-110 transition-transform">☀️</span> : <span className="text-lg group-hover:scale-110 transition-transform">🌙</span>}
        </Button>

        {/* Sacred Accessibility Toggle */}
        <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg sacred-bg sacred-border">
          <span className="text-sm">♿</span>
          <Switch
            id="accessibility-mode"
            size="sm"
            checked={isAccessibilityOn}
            onCheckedChange={handleAccessibilityToggle}
          />
        </div>

        {/* Sacred User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-12 w-12 rounded-full p-0 hover:aura-glow">
              <Avatar className="h-10 w-10 sacred-border divine-shadow">
                <AvatarImage src="https://picsum.photos/seed/divine-admin/40/40" alt="Sacred Admin" />
                <AvatarFallback className="divine-bg text-white font-semibold">
                  🕉️
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64 sacred-card divine-shadow" align="end">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-2 text-center">
                <div className="text-2xl">🙏</div>
                <p className="text-sm font-medium sacred-heading">Sacred Administrator</p>
                <p className="text-xs divine-text">
                  admin@divineflow.temple
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">
              <span className="mr-2">👤</span>
              <span>Sadhak Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <span className="mr-2">⚙️</span>
              <span>Sacred Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <span className="mr-2">📿</span>
              <span>Spiritual Guidance</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <span className="mr-2">🛕</span>
              <span>Temple Support</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive">
              <span className="mr-2">🚪</span>
              <span>Sacred Sign out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </header>
  );
}