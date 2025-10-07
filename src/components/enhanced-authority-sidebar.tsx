'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  Siren, 
  Bell, 
  Calendar,
  ParkingCircle, 
  Shield,
  Search, 
  Trash2, 
  Bot,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Settings,
  Eye,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

type AuthorityPage = 'dashboard' | 'counts' | 'parking' | 'barricades' | 'sos' | 'alerts' | 'events' | 'lost-and-found' | '        </motion.div>
    </aside>
  );' | 'ai';

interface MenuItem {
  id: AuthorityPage;
  label: string;
  icon: React.ComponentType<any>;
  badge?: string;
}

interface MenuSection {
  title: string;
  icon: string;
  items: MenuItem[];
}

interface EnhancedAuthoritySidebarProps {
  activePage: AuthorityPage;
  onPageChange: (page: AuthorityPage) => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

export default function EnhancedAuthoritySidebar({
  activePage,
  onPageChange,
  sidebarCollapsed,
  onToggleSidebar
}: EnhancedAuthoritySidebarProps) {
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

  // Menu sections with enhanced organization
  const menuSections: MenuSection[] = [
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
        type: 'spring',
        stiffness: 400,
        damping: 30
      }
    },
    collapsed: {
      width: isMobile ? 0 : '80px',
      transition: {
        type: 'spring',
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
        type: 'spring',
        stiffness: 400,
        damping: 30
      }
    },
    collapsed: {
      x: isMobile ? -20 : 0,
      opacity: isMobile ? 0 : 1,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 30
      }
    }
  };

  return (
  (
      <aside
        className={cn(
          'relative flex flex-col min-h-screen w-72 md:w-80 lg:w-80 transition-all duration-300 z-30',
          'bg-gradient-to-br from-orange-50/80 via-amber-100/80 to-yellow-50/80 backdrop-blur-2xl',
          'border-r border-amber-200/40 shadow-2xl',
          'overflow-hidden',
          sidebarCollapsed ? 'w-16 md:w-20 lg:w-20' : 'w-72 md:w-80 lg:w-80'
        )}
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
              onClick={onToggleSidebar}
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
                  {(expandedSections.includes(section.title) || (sidebarCollapsed && !isMobile)) && (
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
                        {section.items.map((item, index) => {
                          const IconComponent = item.icon;
                          const isActive = activePage === item.id;

                          return (
                            <motion.button
                              key={item.id}
                              whileHover={{ scale: 1.02, x: 4 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => onPageChange(item.id)}
                              className={cn(
                                'w-full flex items-center transition-all duration-300 rounded-xl p-3 group',
                                'border border-transparent hover:border-amber-300/30',
                                'focus:outline-none focus:ring-2 focus:ring-amber-400/50',
                                sidebarCollapsed && !isMobile ? 'justify-center' : 'space-x-3',
                                isActive 
                                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30 border-amber-400/50 scale-105'
                                  : 'bg-white/40 hover:bg-white/60 text-amber-900 hover:text-amber-950 hover:shadow-md backdrop-blur-sm',
                                'overflow-hidden'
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
                                    <span className={cn(
                                      'font-semibold truncate transition-colors duration-300',
                                      isActive ? 'text-white drop-shadow-sm' : 'text-amber-900 group-hover:text-amber-950',
                                      'overflow-hidden',
                                    )}>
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
      </motion.div>

      {/* --- END UI/UX Upgrade --- */}
    </aside>
  );
}