
'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { 
  Home, 
  Map, 
  Thermometer, 
  Ticket, 
  Siren, 
  ParkingCircle, 
  Search, 
  Users, 
  Route, 
  Book,
  Sparkles,
  Heart,
  Calendar
} from 'lucide-react';

import ModernSidebar from './modern-sidebar';
import PilgrimDashboard from './pilgrim-dashboard';
import TicketPage from './pilgrim-ticket-page';
import SOSPage from './pilgrim-sos-page';
import { Skeleton } from './ui/skeleton';
import SomnathParkingDashboard from './somnath-parking-dashboard';
import LostAndFoundPage from '@/app/lost-and-found/page';
import QueuePage from '@/app/queue/page';
import { useToast } from '@/hooks/use-toast';

// Enhanced components
import EnhancedSacredParking from './enhanced-sacred-parking';
import EnhancedLostAndFound from './enhanced-lost-and-found';
import EnhancedCrowdInsights from './enhanced-crowd-insights';

const HeatmapPage = dynamic(() => import('./pilgrim-heatmap-page'), {
  ssr: false,
  loading: () => <Skeleton className="m-4 h-[70vh] w-[calc(100%-2rem)]" />,
});

const LiveBusTimings = dynamic(() => import('./live-bus-timings'), {
  ssr: false,
  loading: () => <Skeleton className="m-4 h-[70vh] w-[calc(100%-2rem)]" />,
});

const EnhancedMantraBot = dynamic(() => import('./enhanced-mantra-bot'), {
  ssr: false,
  loading: () => <Skeleton className="m-4 h-[70vh] w-[calc(100%-2rem)]" />,
});

const TempleAssistantChatbot = dynamic(() => import('./temple-assistant-chatbot'), {
  ssr: false,
  loading: () => <Skeleton className="m-4 h-[70vh] w-[calc(100%-2rem)]" />,
});

type Page = 'dashboard' | 'heatmap' | 'tickets' | 'sos' | 'parking' | 'lost-and-found' | 'queue' | 'routes' | 'mantrabot' | 'temple-assistant';

export default function PilgrimLayout() {
  const [activePage, setActivePage] = useState<Page>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { toast } = useToast();

  const sidebarSections = [
    {
      title: "Sacred Services",
      items: [
        { 
          id: 'dashboard', 
          label: 'Sacred Dashboard', 
          icon: Home,
          badge: activePage === 'dashboard' ? 'Active' : undefined
        },
        { 
          id: 'tickets', 
          label: 'Darshan Booking', 
          icon: Ticket,
          badge: '3'
        },
        { 
          id: 'queue', 
          label: 'Sacred Queue', 
          icon: Users,
          badge: 'Live'
        },
        { 
          id: 'temple-assistant', 
          label: 'AI Temple Guide', 
          icon: Sparkles,
          badge: 'New'
        }
      ],
      activeItem: activePage,
      onItemClick: (id: string) => setActivePage(id as Page)
    },
    {
      title: "Spiritual Tools",
      items: [
        { 
          id: 'mantrabot', 
          label: 'Mantra & Chants', 
          icon: Book
        },
        { 
          id: 'routes', 
          label: 'Sacred Routes', 
          icon: Route
        },
        { 
          id: 'heatmap', 
          label: 'Crowd Insights', 
          icon: Thermometer
        }
      ],
      activeItem: activePage,
      onItemClick: (id: string) => setActivePage(id as Page)
    },
    {
      title: "Support Services",
      items: [
        { 
          id: 'lost-and-found', 
          label: 'Lost & Found', 
          icon: Search
        },
        { 
          id: 'parking', 
          label: 'Sacred Parking', 
          icon: ParkingCircle
        }
      ],
      activeItem: activePage,
      onItemClick: (id: string) => setActivePage(id as Page)
    }
  ];

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <PilgrimDashboard />;
      case 'heatmap':
        return (
          <div className="p-6">
            <EnhancedCrowdInsights />
          </div>
        );
      case 'tickets':
        return (
          <div className="p-6">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h1 className="text-3xl font-heading font-bold gradient-text gradient-text-divine">
                  Sacred Darshan Booking
                </h1>
                <p className="text-muted-foreground">Reserve your divine darshan experience with ease</p>
              </div>
              <TicketPage />
            </div>
          </div>
        );
      case 'sos':
        return <SOSPage />;
      case 'parking':
        return (
          <div className="p-6">
            <EnhancedSacredParking />
          </div>
        );
      case 'lost-and-found':
        return (
          <div className="p-6">
            <EnhancedLostAndFound />
          </div>
        );
      case 'queue':
        return (
          <div className="p-6">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h1 className="text-3xl font-heading font-bold gradient-text gradient-text-royal">
                  Sacred Darshan Queue
                </h1>
                <p className="text-muted-foreground">Real-time queue status and waiting time estimates</p>
              </div>
              <QueuePage />
            </div>
          </div>
        );
      case 'routes':
        return (
          <div className="p-6">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h1 className="text-3xl font-heading font-bold gradient-text gradient-text-ethereal">
                  Sacred Transport Routes
                </h1>
                <p className="text-muted-foreground">Live bus timings and temple shuttle services</p>
              </div>
              <LiveBusTimings />
            </div>
          </div>
        );
      case 'mantrabot':
        return (
          <div className="p-6">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h1 className="text-3xl font-heading font-bold gradient-text gradient-text-sacred">
                  Sacred Mantra Guide
                </h1>
                <p className="text-muted-foreground">Learn divine mantras with AI-powered pronunciation and guidance</p>
              </div>
              <EnhancedMantraBot />
            </div>
          </div>
        );
      case 'temple-assistant':
        return (
          <div className="p-6">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h1 className="text-3xl font-heading font-bold gradient-text gradient-text-divine">
                  AI Temple Assistant
                </h1>
                <p className="text-muted-foreground">24/7 spiritual guidance and temple information companion</p>
              </div>
              <div className="flex items-center justify-center">
                <TempleAssistantChatbot />
              </div>
            </div>
          </div>
        );
      default:
        return <PilgrimDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-sandalwood-cream via-ivory-white to-pearl-white">
      <ModernSidebar
        sections={sidebarSections}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        footer={
          <div className="space-y-2">
            <div className="text-center p-3 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-xl border-2 border-orange-300 shadow-lg">
              <div className="text-2xl animate-pulse">🕉️</div>
              <p className="text-xs text-red-800 font-bold mt-1">Sacred Blessings</p>
            </div>
          </div>
        }
      />
      
      <main className="flex-1 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
}
