
'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Map, 
  Users, 
  ParkingCircle, 
  Siren, 
  Bell, 
  Bot, 
  Calendar,
  Search, 
  Trash2, 
  Shield,
  Activity,
  AlertTriangle,
  Eye,
  Settings,
  TrendingUp,
  Clock,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Sparkles
} from 'lucide-react';

import { cn } from '@/lib/utils';
import ModernSidebar from './modern-sidebar';
import { DashboardStats, QuickMetrics, ProgressDashboard } from './modern-dashboard-stats';
import FeatureCard from './FeatureCard';
import Hero from './Hero';
import AlertsPanel from './alerts-panel';
import AutomatedAlertingPanel from './automated-alerting-panel';
import CrowdPredictionPanel from './crowd-prediction-panel';
import ParkingPanel from './parking-panel';
import PilgrimCountCard from './pilgrim-count-card';
import SosPanel from './sos-panel';
import { Skeleton } from './ui/skeleton';
import EventsPanel from './events-panel';
import LostAndFoundPanel from './lost-and-found-panel';
import WasteManagementCard from './waste-management-card';
import SmartBarricadePanel from './smart-barricade-panel';

const HeatmapPanel = dynamic(() => import('./heatmap-panel'), {
  ssr: false,
  loading: () => <Skeleton className="h-[450px] w-full" />,
});

const TrafficMapPanel = dynamic(() => import('./traffic-map-panel'), {
  ssr: false,
  loading: () => <Skeleton className="h-[450px] w-full" />,
});

type AuthorityPage = 'dashboard' | 'counts' | 'parking' | 'barricades' | 'sos' | 'alerts' | 'events' | 'lost-and-found' | 'waste' | 'ai';

export default function AuthorityDashboard() {
  const [activePage, setActivePage] = useState<AuthorityPage>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(['Command Center', 'Operations Management', 'Support Systems']);

  // --- UI/UX Upgrade: Authority Panel (Left Sidebar) ---
  
  // Responsive detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const authorityStats = [
    {
      title: "Temple Occupancy",
      value: "78%",
      subtitle: "Current capacity level",
      icon: Users,
      trend: "up" as const,
      trendValue: "+5%",
      gradient: "saffron" as const,
      iconColor: "text-amber-400",
      bgGradient: "from-amber-500/20 via-orange-500/20 to-yellow-500/20"
    },
    {
      title: "Active Alerts",
      value: "2",
      subtitle: "Requires attention",
      icon: AlertTriangle,
      trend: "down" as const,
      trendValue: "-3 resolved",
      gradient: "maroon" as const,
      iconColor: "text-red-400",
      bgGradient: "from-red-500/20 via-rose-500/20 to-pink-500/20"
    },
    {
      title: "Security Status",
      value: "Secure",
      subtitle: "All systems operational",
      icon: Shield,
      trend: "neutral" as const,
      trendValue: "Normal",
      gradient: "teal" as const,
      iconColor: "text-teal-400",
      bgGradient: "from-teal-500/20 via-cyan-500/20 to-blue-500/20"
    },
    {
      title: "Response Time",
      value: "2.3 min",
      subtitle: "Average emergency response",
      icon: Activity,
      trend: "down" as const,
      trendValue: "-30s",
      gradient: "deepBlue" as const,
      iconColor: "text-indigo-400",
      bgGradient: "from-indigo-500/20 via-blue-500/20 to-purple-500/20"
    }
  ];

  const quickMetrics = [
    { label: "Staff on Duty", value: "45", color: "divine" as const },
    { label: "Security Cameras", value: "32", color: "ethereal" as const },
    { label: "Emergency Exits", value: "8", color: "sacred" as const },
    { label: "Active Volunteers", value: "23", color: "success" as const }
  ];

  const systemStatus = [
    { label: "CCTV System", value: 98, max: 100, color: "divine" as const },
    { label: "Access Control", value: 100, max: 100, color: "ethereal" as const },
    { label: "Emergency Systems", value: 95, max: 100, color: "sacred" as const },
    { label: "Communication", value: 100, max: 100, color: "sacred" as const }
  ];

  // Enhanced menu sections for modern sidebar
  const menuSections = [
    {
      title: 'Command Center',
      icon: '⚡',
      items: [
        { 
          id: 'dashboard', 
          label: 'Operations Overview', 
          icon: LayoutDashboard,
          badge: activePage === 'dashboard' ? 'Active' : undefined
        },
        { 
          id: 'counts', 
          label: 'Crowd Analytics', 
          icon: Users,
          badge: 'Live'
        },
        { 
          id: 'sos', 
          label: 'Emergency Response', 
          icon: Siren,
          badge: '2'
        },
        { 
          id: 'alerts', 
          label: 'Alert Management', 
          icon: Bell,
          badge: '5'
        }
      ]
    },
    {
      title: 'Operations Management',
      icon: '🎛️',
      items: [
        { 
          id: 'parking', 
          label: 'Parking Control', 
          icon: ParkingCircle,
          badge: 'Live'
        },
        { 
          id: 'events', 
          label: 'Event Coordination', 
          icon: Calendar,
          badge: '3 Active'
        },
        { 
          id: 'barricades', 
          label: 'Smart Barricades', 
          icon: Shield
        },
        { 
          id: 'waste', 
          label: 'Waste Management', 
          icon: Trash2
        }
      ]
    },
    {
      title: 'Support Systems',
      icon: '🔧',
      items: [
        { 
          id: 'lost-and-found', 
          label: 'Lost & Found', 
          icon: Search
        },
        { 
          id: 'ai', 
          label: 'AI Analytics', 
          icon: Bot,
          badge: 'Advanced'
        }
      ]
    }
  ];

  const toggleSection = (sectionTitle: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionTitle) 
        ? prev.filter(s => s !== sectionTitle)
        : [...prev, sectionTitle]
    );
  };

  const getBadgeColor = (badge?: string) => {
    if (!badge) return '';
    
    if (badge === 'Live' || badge.includes('Active')) {
      return 'bg-emerald-500 text-white animate-pulse';
    }
    if (badge === 'Advanced') {
      return 'bg-purple-500 text-white';
    }
    if (badge.match(/^\d+$/)) {
      return 'bg-red-500 text-white animate-bounce';
    }
    return 'bg-blue-500 text-white';
  };

  // Sidebar animation variants
  const sidebarVariants = {
    expanded: {
      width: isMobile ? '100%' : '320px',
      transition: {
        type: 'spring' as const,
        stiffness: 400,
        damping: 30
      }
    },
    collapsed: {
      width: isMobile ? 0 : '80px',
      transition: {
        type: 'spring' as const,
        stiffness: 400,
        damping: 30
      }
    }
  };

  const contentVariants = {
    expanded: {
      opacity: 1,
      transition: {
        delay: 0.1,
        staggerChildren: 0.05
      }
    },
    collapsed: {
      opacity: isMobile ? 0 : 1,
      transition: {
        staggerChildren: 0.02
      }
    }
  };

  const itemVariants = {
    expanded: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 400,
        damping: 30
      }
    },
    collapsed: {
      x: isMobile ? -20 : 0,
      opacity: isMobile ? 0 : 1,
      transition: {
        type: 'spring' as const,
        stiffness: 400,
        damping: 30
      }
    }
  };



  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return (
          <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 relative overflow-hidden page-transition">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-amber-400/20 to-orange-400/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute top-32 right-20 w-48 h-48 bg-gradient-to-r from-teal-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
              <div className="absolute bottom-20 left-32 w-40 h-40 bg-gradient-to-r from-red-400/20 to-rose-400/20 rounded-full blur-3xl animate-pulse delay-2000" />
              <div className="absolute bottom-32 right-10 w-36 h-36 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse delay-500" />
            </div>

            <div className="relative z-10 p-6 space-y-8">
              {/* Enhanced Devotional Top Bar with Better Layout */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 p-8 shadow-2xl border-2 border-amber-400/50">
                {/* Enhanced Background Pattern with Devotional Colors */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-800/30 via-red-800/30 to-yellow-800/30" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.15)_0%,transparent_60%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,153,51,0.1)_0%,transparent_25%,transparent_75%,rgba(128,0,0,0.1)_100%)]" />
                
                {/* Enhanced Floating Devotional Elements */}
                <div className="absolute top-6 right-6 text-4xl animate-bounce drop-shadow-lg">🪔</div>
                <div className="absolute bottom-6 left-6 text-3xl animate-pulse drop-shadow-lg">🕉️</div>
                <div className="absolute top-1/2 right-20 text-2xl animate-spin-slow drop-shadow-lg">⭐</div>
                <div className="absolute top-12 left-1/3 text-xl animate-pulse delay-500 drop-shadow-lg">🌺</div>
                <div className="absolute bottom-12 right-1/3 text-xl animate-bounce delay-1000 drop-shadow-lg">🙏</div>
                
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                  <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-gold-400/30 to-amber-400/30 rounded-full blur-xl"></div>
                        <span className="relative text-6xl animate-pulse drop-shadow-2xl filter brightness-110">🛕</span>
                      </div>
                      <div className="space-y-2">
                        <h1 className="text-4xl lg:text-5xl xl:text-6xl font-black text-yellow-100 drop-shadow-lg tracking-tight filter brightness-110">
                          Temple Operations
                        </h1>
                        <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-amber-200 drop-shadow-md filter brightness-110">
                          Sacred Command Center
                        </h2>
                      </div>
                    </div>
                    
                    <p className="text-xl text-yellow-100/95 font-medium leading-relaxed max-w-3xl drop-shadow-md filter brightness-110">
                      Divine oversight and management of sacred operations, pilgrim guidance, and emergency response systems
                    </p>
                    
                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4 pt-6">
                      <button 
                        onClick={() => setActivePage('counts')}
                        className="btn-saffron transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        📊 Live Monitor
                      </button>
                      <button 
                        onClick={() => setActivePage('sos')}
                        className="btn-peacock transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        🚨 Emergency Response
                      </button>
                      <button 
                        onClick={() => setActivePage('alerts')}
                        className="btn-maroon transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        🔔 Alert Management
                      </button>
                    </div>
                  </div>
                  
                  {/* Enhanced Hero Side Element */}
                  <div className="hidden lg:flex justify-center items-center">
                    <div className="w-48 h-48 relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-gold-400/30 to-amber-400/30 rounded-full animate-spin-slow shadow-2xl" />
                      <div className="absolute inset-4 bg-gradient-to-r from-white/20 to-amber-200/20 rounded-full animate-pulse" />
                      <div className="absolute inset-8 flex items-center justify-center">
                        <div className="relative">
                          <div className="absolute inset-0 bg-gold-300/50 rounded-full blur-lg animate-pulse"></div>
                          <span className="relative text-8xl filter drop-shadow-2xl animate-bounce">🏛️</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 🧭 Live Analytics Section */}
              <div className="space-y-6">
                {/* Enhanced Live Analytics Header Card */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 p-6 shadow-2xl border-2 border-amber-400/50">
                  {/* Enhanced Background Pattern matching Temple Operations box */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-800/30 via-red-800/30 to-yellow-800/30" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.15)_0%,transparent_60%)]" />
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,153,51,0.1)_0%,transparent_25%,transparent_75%,rgba(128,0,0,0.1)_100%)]" />
                  
                  {/* Floating Analytics Elements */}
                  <div className="absolute top-4 right-4 text-3xl animate-bounce drop-shadow-lg">🧭</div>
                  <div className="absolute bottom-4 left-4 text-2xl animate-pulse drop-shadow-lg">📊</div>
                  <div className="absolute top-1/2 right-16 text-xl animate-spin-slow drop-shadow-lg">⚡</div>
                  
                  <div className="relative z-10 text-center space-y-3">
                    <div className="flex items-center justify-center space-x-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-gold-400/30 to-amber-400/30 rounded-full blur-xl animate-pulse"></div>
                        <span className="relative text-4xl filter drop-shadow-2xl animate-pulse">🧭</span>
                      </div>
                      <div className="space-y-1">
                        <h2 className="text-3xl lg:text-4xl font-black text-yellow-100 drop-shadow-lg tracking-tight filter brightness-110 font-heading">
                          Live Analytics
                        </h2>
                        <div className="w-32 h-0.5 bg-gradient-to-r from-gold-400 via-amber-300 to-orange-400 rounded-full mx-auto shadow-lg"></div>
                      </div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-400/30 to-blue-400/30 rounded-full blur-xl animate-pulse delay-500"></div>
                        <span className="relative text-4xl filter drop-shadow-2xl animate-pulse delay-300">📈</span>
                      </div>
                    </div>
                    <p className="text-lg text-yellow-100/95 font-medium leading-relaxed drop-shadow-md filter brightness-110">
                      Real-time crowd and traffic visualization
                    </p>
                  </div>
                </div>
                
                {/* Enhanced Analytics Maps Grid */}
                <div className="grid gap-8 grid-cols-1 lg:grid-cols-2">
                  {/* Live Crowd Heatmap */}
                  <div className="group relative overflow-hidden rounded-3xl bg-white/95 backdrop-blur-xl border-2 border-teal-300/60 hover:border-teal-400/80 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 hover:rotate-1">
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-blue-500/10 group-hover:from-teal-500/20 group-hover:to-blue-500/20 transition-all duration-500" />
                    <div className="absolute inset-0 backdrop-blur-lg opacity-0 group-hover:opacity-30 transition-all duration-500" />
                    {/* Glowing border effect */}
                    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-[0_0_30px_rgba(20,184,166,0.5)]" />
                    
                    <div className="relative z-10 p-6">
                      <div className="flex items-center justify-center mb-6">
                        <div className="relative">
                          <div className="absolute inset-0 bg-teal-400/30 rounded-full blur-lg animate-pulse"></div>
                          <span className="relative text-4xl animate-pulse mr-3 filter drop-shadow-lg">🗺️</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mx-3">Live Crowd Heatmap</h3>
                        <div className="relative">
                          <div className="absolute inset-0 bg-emerald-400/30 rounded-full blur-lg animate-pulse delay-300"></div>
                          <span className="relative text-2xl animate-bounce ml-3 filter drop-shadow-lg">📈</span>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-white/80 to-teal-50/80 rounded-2xl p-4 backdrop-blur-sm border border-teal-200/50 shadow-inner">
                        <HeatmapPanel />
                      </div>
                    </div>
                  </div>

                  {/* Traffic Management */}
                  <div className="group relative overflow-hidden rounded-3xl bg-white/95 backdrop-blur-xl border-2 border-orange-300/60 hover:border-orange-400/80 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 hover:-rotate-1">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10 group-hover:from-orange-500/20 group-hover:to-red-500/20 transition-all duration-500" />
                    <div className="absolute inset-0 backdrop-blur-lg opacity-0 group-hover:opacity-30 transition-all duration-500" />
                    {/* Glowing border effect */}
                    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-[0_0_30px_rgba(249,115,22,0.5)]" />
                    
                    <div className="relative z-10 p-6">
                      <div className="flex items-center justify-center mb-6">
                        <div className="relative">
                          <div className="absolute inset-0 bg-orange-400/30 rounded-full blur-lg animate-pulse"></div>
                          <span className="relative text-4xl animate-pulse mr-3 filter drop-shadow-lg">🚦</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mx-3">Traffic Management</h3>
                        <div className="relative">
                          <div className="absolute inset-0 bg-red-400/30 rounded-full blur-lg animate-pulse delay-300"></div>
                          <span className="relative text-2xl animate-bounce ml-3 filter drop-shadow-lg">🚗</span>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-white/80 to-orange-50/80 rounded-2xl p-4 backdrop-blur-sm border border-orange-200/50 shadow-inner">
                        <TrafficMapPanel />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Dashboard Stats */}
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">📈 Live Operations Dashboard</h3>
                  <p className="text-gray-600 font-medium">Real-time metrics and system status monitoring</p>
                </div>
                <DashboardStats stats={authorityStats} />
              </div>

              {/* Enhanced Feature Cards Section */}
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">🎛️ Management Controls</h3>
                  <p className="text-gray-600 font-medium">Access comprehensive temple management systems</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-500/10 via-cyan-500/10 to-blue-500/10 backdrop-blur-xl border-2 border-teal-300/60 hover:border-teal-400/80 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-400/30 to-blue-400/30 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    <div className="absolute inset-0 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    <div className="relative z-10 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-teal-500/20 to-blue-500/20 group-hover:scale-110 transition-transform duration-500">
                          <Map className="h-6 w-6 text-teal-600" />
                        </div>
                        <span className="text-2xl animate-pulse">📊</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2">Crowd Analytics</h4>
                      <p className="text-gray-600 text-sm mb-4">Real-time monitoring with AI predictions</p>
                      <button 
                        onClick={() => setActivePage('counts')}
                        className="btn-peacock w-full text-sm py-2"
                      >
                        View Analytics
                      </button>
                    </div>
                  </div>

                  <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-500/10 via-rose-500/10 to-pink-500/10 backdrop-blur-xl border-2 border-red-300/60 hover:border-red-400/80 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-400/30 to-rose-400/30 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    <div className="absolute inset-0 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    <div className="relative z-10 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-red-500/20 to-rose-500/20 group-hover:scale-110 transition-transform duration-500">
                          <Shield className="h-6 w-6 text-red-600" />
                        </div>
                        <span className="text-2xl animate-pulse">🛡️</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2">Security Control</h4>
                      <p className="text-gray-600 text-sm mb-4">CCTV monitoring & emergency response</p>
                      <button 
                        onClick={() => setActivePage('sos')}
                        className="btn-maroon w-full text-sm py-2"
                      >
                        Security Center
                      </button>
                    </div>
                  </div>

                  <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-yellow-500/10 backdrop-blur-xl border-2 border-amber-300/60 hover:border-amber-400/80 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-400/30 to-orange-400/30 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    <div className="absolute inset-0 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    <div className="relative z-10 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 group-hover:scale-110 transition-transform duration-500">
                          <Bell className="h-6 w-6 text-amber-600" />
                        </div>
                        <span className="text-2xl animate-pulse">🔔</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2">Alert Management</h4>
                      <p className="text-gray-600 text-sm mb-4">Smart notifications & escalations</p>
                      <button 
                        onClick={() => setActivePage('alerts')}
                        className="btn-saffron w-full text-sm py-2"
                      >
                        Manage Alerts
                      </button>
                    </div>
                  </div>

                  {/* Events Management moved to main Authority Panel sidebar */}

                  <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500/10 via-violet-500/10 to-indigo-500/10 backdrop-blur-xl border-2 border-purple-300/60 hover:border-purple-400/80 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-400/30 to-indigo-400/30 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    <div className="absolute inset-0 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    <div className="relative z-10 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 group-hover:scale-110 transition-transform duration-500">
                          <Bot className="h-6 w-6 text-purple-600" />
                        </div>
                        <span className="text-2xl animate-pulse">🤖</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2">AI Analytics</h4>
                      <p className="text-gray-600 text-sm mb-4">Predictive insights & automation</p>
                      <button 
                        onClick={() => setActivePage('ai')}
                        className="btn-lotus w-full text-sm py-2"
                      >
                        AI Dashboard
                      </button>
                    </div>
                  </div>
                </div>
              </div>


            </div>
          </div>
        );
      
      case 'counts':
        return (
          <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-orange-50/70 to-yellow-50/80 p-6 page-transition">
            {/* Enhanced Devotional Header Section */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-800 via-red-800 to-amber-800 p-8 shadow-2xl border-2 border-gold-400/60 mb-8">
              {/* Animated Background Pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-saffron-600/20 via-maroon-600/20 to-gold-400/20" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,215,0,0.2)_0%,transparent_60%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(255,153,51,0.15)_0%,transparent_50%)]" />
              
              {/* Floating Devotional Elements */}
              <div className="absolute top-6 right-8 text-4xl animate-bounce drop-shadow-lg">🏛️</div>
              <div className="absolute bottom-6 left-8 text-3xl animate-pulse drop-shadow-lg">📊</div>
              <div className="absolute top-1/2 right-24 text-2xl animate-spin-slow drop-shadow-lg">✨</div>
              
              <div className="relative z-10 text-center space-y-6">
                <div className="flex items-center justify-center space-x-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gold-400/30 rounded-full blur-xl animate-pulse"></div>
                    <span className="relative text-6xl animate-ethereal-float filter drop-shadow-2xl">👥</span>
                  </div>
                  <div className="space-y-2">
                    <h1 className="text-4xl lg:text-5xl xl:text-6xl font-black text-gold-100 drop-shadow-lg tracking-tight filter brightness-110 font-heading">
                      Sacred Crowd Analytics
                    </h1>
                    <div className="w-48 h-1 bg-gradient-to-r from-gold-400 via-amber-300 to-orange-400 rounded-full mx-auto shadow-lg"></div>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-amber-400/30 rounded-full blur-xl animate-pulse delay-500"></div>
                    <span className="relative text-6xl animate-divine-pulse filter drop-shadow-2xl">🔮</span>
                  </div>
                </div>
                <p className="text-xl text-gold-100/95 font-semibold leading-relaxed max-w-4xl mx-auto drop-shadow-md filter brightness-110">
                  AI-powered spiritual crowd monitoring with divine insights and predictive analytics for sacred gatherings
                </p>
              </div>
            </div>

            {/* Quick Metrics Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Current Crowd Density */}
              <div className="group relative overflow-hidden rounded-2xl bg-white/90 backdrop-blur-xl border-2 border-teal-300/60 hover:border-teal-400/80 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/15 to-blue-500/15 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="absolute inset-0 backdrop-blur-lg opacity-0 group-hover:opacity-20 transition-all duration-500" />
                <div className="relative z-10 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-teal-500/20 to-blue-500/20 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                      <Users className="h-8 w-8 text-teal-600" />
                    </div>
                    <span className="text-3xl animate-pulse filter drop-shadow-sm">🌊</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-gray-800 drop-shadow-sm">Current Density</h3>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-3xl font-black text-teal-700 drop-shadow-sm">78%</span>
                      <span className="text-sm text-teal-600 font-semibold bg-teal-100 px-2 py-1 rounded-full">Moderate</span>
                    </div>
                    <p className="text-sm text-gray-600 font-medium">4,582 / 5,000 capacity</p>
                  </div>
                </div>
              </div>

              {/* Peak Flow Time */}
              <div className="group relative overflow-hidden rounded-2xl bg-white/90 backdrop-blur-xl border-2 border-amber-300/60 hover:border-amber-400/80 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/15 to-orange-500/15 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="absolute inset-0 backdrop-blur-lg opacity-0 group-hover:opacity-20 transition-all duration-500" />
                <div className="relative z-10 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                      <Clock className="h-8 w-8 text-amber-600" />
                    </div>
                    <span className="text-3xl animate-pulse filter drop-shadow-sm">⏰</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-gray-800 drop-shadow-sm">Peak Flow Time</h3>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-3xl font-black text-amber-700 drop-shadow-sm">16:30</span>
                      <span className="text-sm text-amber-600 font-semibold bg-amber-100 px-2 py-1 rounded-full">Today</span>
                    </div>
                    <p className="text-sm text-gray-600 font-medium">Evening prayer rush</p>
                  </div>
                </div>
              </div>

              {/* Average Waiting Time */}
              <div className="group relative overflow-hidden rounded-2xl bg-white/90 backdrop-blur-xl border-2 border-purple-300/60 hover:border-purple-400/80 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/15 to-indigo-500/15 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="absolute inset-0 backdrop-blur-lg opacity-0 group-hover:opacity-20 transition-all duration-500" />
                <div className="relative z-10 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                      <Activity className="h-8 w-8 text-purple-600" />
                    </div>
                    <span className="text-3xl animate-pulse filter drop-shadow-sm">⏳</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-gray-800 drop-shadow-sm">Avg Wait Time</h3>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-3xl font-black text-purple-700 drop-shadow-sm">12m</span>
                      <span className="text-sm text-purple-600 font-semibold bg-purple-100 px-2 py-1 rounded-full">Normal</span>
                    </div>
                    <p className="text-sm text-gray-600 font-medium">Queue processing time</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Chart Panels */}
            <div className="grid gap-8 grid-cols-1 lg:grid-cols-2">
              <div className="group relative overflow-hidden rounded-2xl bg-white/95 backdrop-blur-xl border-2 border-gradient-to-r from-gold-400/60 to-amber-400/60 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-102">
                <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 to-amber-500/10 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="relative z-10 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-gold-500/20 to-amber-500/20 shadow-lg">
                        <Users className="h-6 w-6 text-gold-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 drop-shadow-sm">Live Pilgrim Count</h3>
                        <p className="text-sm text-gray-600">Real-time occupancy monitoring</p>
                      </div>
                    </div>
                    <span className="text-2xl animate-bounce filter drop-shadow-sm">📈</span>
                  </div>
                  <div className="bg-white/80 rounded-xl p-4 backdrop-blur-sm border border-gold-200/50">
                    <PilgrimCountCard />
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-2xl bg-white/95 backdrop-blur-xl border-2 border-gradient-to-r from-blue-400/60 to-teal-400/60 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-102">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-500/10 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="relative z-10 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-teal-500/20 shadow-lg">
                        <TrendingUp className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 drop-shadow-sm">Crowd Predictions</h3>
                        <p className="text-sm text-gray-600">AI-powered forecasting</p>
                      </div>
                    </div>
                    <span className="text-2xl animate-bounce filter drop-shadow-sm">🔮</span>
                  </div>
                  <div className="bg-white/80 rounded-xl p-4 backdrop-blur-sm border border-blue-200/50">
                    <CrowdPredictionPanel />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'parking':
        // Parking is now integrated into the main dashboard view above
        return (
          <div className="space-y-8 p-6">
            <div className="text-center space-y-6 temple-card p-10 bg-gradient-emerald border-2 border-emerald-green/50 shadow-2xl">
              <div className="flex items-center justify-center space-x-4">
                <span className="text-5xl animate-divine-pulse">🅿️</span>
                <h1 className="text-4xl font-heading font-black text-charcoal-black drop-shadow-lg">
                  Smart Parking Management
                </h1>
                <span className="text-5xl animate-ethereal-float">🚗</span>
              </div>
              <p className="text-charcoal-black text-xl font-bold">Automated parking control and real-time space monitoring</p>
              <p className="text-sm text-gray-600 italic">Note: Parking management is now integrated into the main dashboard view for better visibility.</p>
            </div>
            <ParkingPanel />
          </div>
        );

      case 'barricades':
        return (
          <div className="space-y-8 p-6">
            <div className="text-center space-y-6 temple-card p-10 bg-gradient-to-r from-royal-indigo/20 to-spiritual-purple/15 border-2 border-royal-indigo/40 shadow-2xl">
              <div className="flex items-center justify-center space-x-4">
                <span className="text-5xl animate-sacred-glow">🛡️</span>
                <h1 className="text-4xl font-heading font-black text-foreground drop-shadow-lg">
                  Smart Barricade System
                </h1>
                <span className="text-5xl animate-divine-pulse">⚠️</span>
              </div>
              <p className="text-foreground text-xl font-bold">Intelligent crowd control and safety barrier management</p>
            </div>
            <SmartBarricadePanel />
          </div>
        );

      case 'sos':
        return (
          <div className="space-y-8 p-6">
            <div className="text-center space-y-6 temple-card p-10 bg-gradient-to-r from-error/20 to-coral-orange/15 border-2 border-error/50 shadow-2xl">
              <div className="flex items-center justify-center space-x-4">
                <span className="text-5xl animate-divine-pulse">🆘</span>
                <h1 className="text-4xl font-heading font-black text-foreground drop-shadow-lg">
                  Emergency Response Center
                </h1>
                <span className="text-5xl animate-sacred-glow">🚨</span>
              </div>
              <p className="text-foreground text-xl font-bold">Real-time emergency management and response coordination</p>
            </div>
            <SosPanel />
          </div>
        );

      case 'alerts':
        return (
          <div className="space-y-8 p-6">
            <div className="text-center space-y-6 temple-card p-10 bg-gradient-to-r from-sunset-amber/20 to-warning/15 border-2 border-sunset-amber/50 shadow-2xl">
              <div className="flex items-center justify-center space-x-4">
                <span className="text-5xl animate-ethereal-float">🔔</span>
                <h1 className="text-4xl font-heading font-black text-charcoal-black drop-shadow-lg">
                  Alert Management System
                </h1>
                <span className="text-5xl animate-divine-pulse">⚠️</span>
              </div>
              <p className="text-charcoal-black text-xl font-bold">Centralized alert monitoring and notification management</p>
            </div>
            <AlertsPanel />
          </div>
        );
      
      case 'events':
        return (
          <div className="space-y-8 p-6">
            <div className="text-center space-y-6 temple-card p-10 bg-gradient-royal border-2 border-spiritual-purple/60 divine-glow">
              <div className="flex items-center justify-center space-x-4">
                <span className="text-5xl animate-sacred-glow">🎆</span>
                <h1 className="text-4xl font-heading font-black text-white drop-shadow-lg">
                  Event Coordination Center
                </h1>
                <span className="text-5xl animate-ethereal-float">📅</span>
              </div>
              <p className="text-white text-xl font-bold">Festival planning and ceremony management tools</p>
            </div>
            <EventsPanel />
          </div>
        );

      case 'lost-and-found':
        return (
          <div className="space-y-8 p-6">
            <div className="text-center space-y-6 temple-card p-10 bg-gradient-accent border-2 border-lotus-pink/50 shadow-2xl">
              <div className="flex items-center justify-center space-x-4">
                <span className="text-5xl animate-divine-pulse">🔍</span>
                <h1 className="text-4xl font-heading font-black text-charcoal-black drop-shadow-lg">
                  Lost & Found Management
                </h1>
                <span className="text-5xl animate-sacred-glow">🎯</span>
              </div>
              <p className="text-charcoal-black text-xl font-bold">AI-powered item recovery and tracking system</p>
            </div>
            <LostAndFoundPanel />
          </div>
        );

      case 'waste':
        return (
          <div className="space-y-8 p-6">
            <div className="text-center space-y-6 temple-card p-10 bg-gradient-emerald border-2 border-emerald-green/50 shadow-2xl">
              <div className="flex items-center justify-center space-x-4">
                <span className="text-5xl animate-ethereal-float">🗺️</span>
                <h1 className="text-4xl font-heading font-black text-charcoal-black drop-shadow-lg">
                  Waste Management System
                </h1>
                <span className="text-5xl animate-divine-pulse">♾️</span>
              </div>
              <p className="text-charcoal-black text-xl font-bold">Smart waste monitoring and environmental management</p>
            </div>
            <WasteManagementCard />
          </div>
        );

      case 'ai':
        return (
          <div className="space-y-8 p-6">
            <div className="text-center space-y-6 temple-card p-10 bg-gradient-primary border-2 border-saffron/60 divine-glow">
              <div className="flex items-center justify-center space-x-4">
                <span className="text-5xl animate-divine-pulse">🤖</span>
                <h1 className="text-4xl font-heading font-black text-charcoal-black drop-shadow-lg">
                  AI Analytics & Automation
                </h1>
                <span className="text-5xl animate-ethereal-float">✨</span>
              </div>
              <p className="text-charcoal-black text-xl font-bold">Advanced AI tools for predictive analysis and automation</p>
            </div>
            <AutomatedAlertingPanel />
          </div>
        );

      default:
        return (
          <div className="space-y-8 p-6">
            <DashboardStats stats={authorityStats} />
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 relative overflow-hidden">
      {/* Enhanced Sidebar Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-amber-400/30 to-orange-400/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-teal-400/30 to-blue-400/30 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* --- UI/UX Upgrade: Authority Panel (Left Sidebar) --- */}
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobile && !sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarCollapsed(true)}
          />
        )}
      </AnimatePresence>

      {/* Enhanced Sidebar with Modern Glassmorphism */}
      <motion.aside
        variants={sidebarVariants}
        animate={sidebarCollapsed ? 'collapsed' : 'expanded'}
        className={cn(
          'relative flex flex-col h-screen z-30',
          'bg-gradient-to-br from-orange-50/80 via-amber-100/80 to-yellow-50/80 backdrop-blur-2xl',
          'border-r border-amber-200/40 shadow-2xl',
          'overflow-hidden',
          'w-72 md:w-80 lg:w-80',
          sidebarCollapsed && 'w-16 md:w-20 lg:w-20',
          isMobile && sidebarCollapsed && 'translate-x-[-100%]'
        )}
        style={{
          backdropFilter: 'blur(16px) saturate(180%)',
        }}
        aria-label="Authority Panel Sidebar"
      >
        {/* Animated Background Glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-gradient-to-r from-amber-400/20 to-orange-400/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-1/3 -right-10 w-24 h-24 bg-gradient-to-r from-yellow-400/20 to-amber-400/20 rounded-full blur-2xl animate-pulse delay-1000" />
          <div className="absolute bottom-20 -left-8 w-28 h-28 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-full blur-3xl animate-pulse delay-2000" />
        </div>

        {/* Header Section with Enhanced Branding */}
        <motion.div
          variants={contentVariants}
          className="relative z-10 p-6 border-b border-amber-200/30 bg-gradient-to-r from-amber-100/50 to-orange-100/30 backdrop-blur-sm"
        >
          <div className={cn(
            'flex items-center transition-all duration-300',
            sidebarCollapsed && !isMobile ? 'justify-center' : 'space-x-4'
          )}>
            {/* Logo with Enhanced Glow */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/30 to-orange-400/30 rounded-2xl blur-lg animate-pulse" />
              <div className="relative p-3 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl shadow-lg border border-amber-300/50">
                <span className="text-2xl filter drop-shadow-lg animate-pulse">🛕</span>
              </div>
            </div>

            <AnimatePresence>
              {(!sidebarCollapsed || isMobile) && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex-1"
                >
                  <h2 className="font-bold text-amber-900 text-xl drop-shadow-sm tracking-tight">
                    Authority Panel
                  </h2>
                  <div className="flex items-center space-x-2">
                    <Sparkles className="h-3 w-3 text-amber-600 animate-pulse" />
                    <p className="text-sm text-amber-700 font-medium">Sacred Command Center</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Enhanced Toggle Button */}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className={cn(
                'p-2 rounded-xl transition-all duration-300 border border-amber-300/50',
                'bg-gradient-to-r from-amber-100/70 to-orange-100/70',
                'hover:from-amber-200/70 hover:to-orange-200/70',
                'hover:scale-110 hover:shadow-lg',
                'text-amber-800 hover:text-amber-900',
                'focus:outline-none focus:ring-2 focus:ring-amber-400/50'
              )}
              title={sidebarCollapsed ? 'Expand Panel' : 'Collapse Panel'}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isMobile ? (
                sidebarCollapsed ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />
              ) : (
                sidebarCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* User Status Indicator */}
          <AnimatePresence>
            {(!sidebarCollapsed || isMobile) && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-4 p-3 bg-white/50 rounded-xl backdrop-blur-sm border border-amber-200/30"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-amber-800">System Active</span>
                  </div>
                  <Eye className="h-4 w-4 text-amber-600" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Navigation Menu - Scrollable with Enhanced Sections */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-track-amber-100/50 scrollbar-thumb-amber-400/70 hover:scrollbar-thumb-amber-500 min-h-0">
          <motion.nav
            variants={contentVariants}
            className="p-4 space-y-6"
            role="navigation"
            aria-label="Authority panel navigation"
          >
            {menuSections.map((section) => (
              <div key={section.title} className="space-y-2">
                {/* Section Header - Collapsible */}
                <button
                  onClick={() => toggleSection(section.title)}
                  className={cn(
                    'w-full flex items-center text-left transition-all duration-300 rounded-xl p-3',
                    'bg-gradient-to-r from-amber-50/70 to-orange-50/70',
                    'hover:from-amber-100/70 hover:to-orange-100/70',
                    'border border-amber-200/30 hover:border-amber-300/50',
                    'hover:shadow-md focus:outline-none focus:ring-2 focus:ring-amber-400/50',
                    sidebarCollapsed && !isMobile && 'justify-center'
                  )}
                  aria-expanded={expandedSections.includes(section.title)}
                >
                  <span className="text-lg mr-3 filter drop-shadow-sm">{section.icon}</span>
                  <AnimatePresence>
                    {(!sidebarCollapsed || isMobile) && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-sm font-bold text-amber-900 uppercase tracking-wider flex-1"
                      >
                        {section.title}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {(!sidebarCollapsed || isMobile) && (
                    <motion.div
                      animate={{ rotate: expandedSections.includes(section.title) ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="h-4 w-4 text-amber-700" />
                    </motion.div>
                  )}
                </button>

                {/* Section Items - Animated Collapse */}
                <AnimatePresence>
                  {((sidebarCollapsed && !isMobile) || expandedSections.includes(section.title)) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ 
                        height: 'auto', 
                        opacity: 1,
                        transition: {
                          height: { duration: 0.3 },
                          opacity: { delay: 0.1, duration: 0.2 }
                        }
                      }}
                      exit={{ 
                        height: 0, 
                        opacity: 0,
                        transition: {
                          height: { delay: 0.1, duration: 0.3 },
                          opacity: { duration: 0.1 }
                        }
                      }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2 pl-2">
                        {section.items.map((item) => {
                          const IconComponent = item.icon;
                          const isActive = activePage === item.id;

                          return (
                            <motion.button
                              key={item.id}
                              whileHover={{ scale: 1.02, x: 4 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setActivePage(item.id as AuthorityPage)}
                              className={cn(
                                'w-full flex items-center transition-all duration-300 rounded-xl p-3 group',
                                'border border-transparent hover:border-amber-300/30',
                                'focus:outline-none focus:ring-2 focus:ring-amber-400/50',
                                'overflow-hidden',
                                sidebarCollapsed && !isMobile ? 'justify-center' : 'space-x-3',
                                isActive 
                                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30 border-amber-400/50 scale-105'
                                  : 'bg-white/40 hover:bg-white/60 text-amber-900 hover:text-amber-950 hover:shadow-md backdrop-blur-sm'
                              )}
                              title={sidebarCollapsed && !isMobile ? item.label : ''}
                              aria-current={isActive ? 'page' : undefined}
                              style={{ textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}
                            >
                              {/* Icon with enhanced glow for active state */}
                              <div className={cn(
                                'flex-shrink-0 relative',
                                isActive && 'animate-pulse'
                              )}>
                                {isActive && (
                                  <div className="absolute inset-0 bg-white/30 rounded-lg blur-sm" />
                                )}
                                <IconComponent className={cn(
                                  'h-5 w-5 relative z-10 transition-colors duration-300',
                                  isActive ? 'text-white drop-shadow-lg' : 'text-amber-700 group-hover:text-amber-800'
                                )} />
                                
                                {/* Badge for collapsed mode */}
                                {item.badge && sidebarCollapsed && !isMobile && (
                                  <span className={cn(
                                    'absolute -top-1 -right-1 text-xs px-1.5 py-0.5 rounded-full font-bold text-white min-w-[18px] text-center',
                                    getBadgeColor(item.badge)
                                  )}>
                                    {item.badge.match(/^\d+$/) ? item.badge : '!'}
                                  </span>
                                )}
                              </div>

                              {/* Label and Badge for expanded mode */}
                              <AnimatePresence>
                                {(!sidebarCollapsed || isMobile) && (
                                  <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    className="flex-1 flex items-center justify-between min-w-0"
                                  >
                                    <span 
                                      className={cn(
                                        'font-semibold truncate transition-colors duration-300 overflow-hidden',
                                        isActive ? 'text-white drop-shadow-sm' : 'text-amber-900 group-hover:text-amber-950'
                                      )}
                                      style={{ textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}
                                    >
                                      {item.label}
                                    </span>
                                    
                                    {item.badge && (
                                      <span className={cn(
                                        'text-xs px-2 py-1 rounded-full font-bold flex-shrink-0 ml-2',
                                        getBadgeColor(item.badge),
                                        isActive && 'bg-white/20 text-white'
                                      )}>
                                        {item.badge}
                                      </span>
                                    )}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </motion.button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.nav>
        </div>

        {/* Enhanced Footer with Status */}
        <motion.div
          variants={contentVariants}
          className="mt-auto p-4 border-t border-amber-200/30 bg-gradient-to-r from-amber-50/50 to-orange-50/50 backdrop-blur-sm"
        >
          <div className={cn(
            'p-4 rounded-xl transition-all duration-300',
            'bg-gradient-to-br from-amber-100/70 to-orange-100/70',
            'border border-amber-200/30 shadow-inner',
            'text-center'
          )}>
            <div className="flex items-center justify-center space-x-2 mb-2">
              <div className="text-2xl animate-pulse filter drop-shadow-lg">🛡️</div>
              <AnimatePresence>
                {(!sidebarCollapsed || isMobile) && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Settings className="h-4 w-4 text-amber-700 animate-spin" style={{ animationDuration: '3s' }} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <AnimatePresence>
              {(!sidebarCollapsed || isMobile) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="space-y-1"
                >
                  <p className="text-sm font-bold text-amber-900 drop-shadow-sm">Authority Control</p>
                  <p className="text-xs text-amber-700 font-medium">Divine Protection Active</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.aside>

      {/* --- END UI/UX Upgrade --- */}
      
      <main className="flex-1 overflow-auto relative z-10">
        <div className="page-transition">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
