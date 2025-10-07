
'use client';

import { 
  Calendar,
  MapPin,
  Clock,
  Users,
  Heart,
  Star,
  TrendingUp,
  Activity
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DashboardStats, QuickMetrics, ProgressDashboard } from './modern-dashboard-stats';
import FeatureCard from './FeatureCard';
import Hero from './Hero';
import EnhancedTicketAnalysis from './enhanced-ticket-analysis';

export default function PilgrimDashboard() {
  const pilgrimStats = [
    {
      title: "Your Darshan Queue",
      value: "7",
      subtitle: "Position in line",
      icon: Users,
      trend: "down" as const,
      trendValue: "2 positions",
      gradient: "divine" as const
    },
    {
      title: "Estimated Wait",
      value: "18 min",
      subtitle: "Until your turn",
      icon: Clock,
      trend: "down" as const,
      trendValue: "-3 min",
      gradient: "ethereal" as const
    },
    {
      title: "Temple Capacity",
      value: "67%",
      subtitle: "Current occupancy",
      icon: Activity,
      trend: "neutral" as const,
      trendValue: "Moderate",
      gradient: "sacred" as const
    },
    {
      title: "Today's Blessings",
      value: "3",
      subtitle: "Services attended",
      icon: Heart,
      trend: "up" as const,
      trendValue: "+1 today",
      gradient: "sacred" as const
    }
  ];

  const quickInfo = [
    { label: "Morning Aarti", value: "6:00 AM", color: "divine" as const },
    { label: "Next Seva", value: "11:30 AM", color: "ethereal" as const },
    { label: "Prasad Time", value: "12:00 PM", color: "sacred" as const },
    { label: "Evening Aarti", value: "7:00 PM", color: "success" as const }
  ];

  const spiritualProgress = [
    { label: "Monthly Visits", value: 12, max: 15, color: "divine" as const },
    { label: "Seva Participation", value: 8, max: 10, color: "ethereal" as const },
    { label: "Meditation Hours", value: 25, max: 30, color: "sacred" as const },
    { label: "Sacred Knowledge", value: 18, max: 20, color: "sacred" as const }
  ];

  const upcomingEvents = [
    {
      title: "Maha Aarti",
      time: "7:00 PM",
      date: "Today",
      type: "Daily Service",
      participants: 89
    },
    {
      title: "Spiritual Discourse",
      time: "10:00 AM",
      date: "Tomorrow",
      type: "Special Event",
      participants: 45
    },
    {
      title: "Community Seva",
      time: "9:00 AM",
      date: "Oct 5",
      type: "Volunteer",
      participants: 23
    }
  ];

  const quickActions = [
    {
      icon: Calendar,
      title: "Book Darshan",
      description: "Reserve your next sacred visit with preferred time slots",
      details: "Choose from available darshan slots, select your preferred deities, and receive instant confirmation with queue position updates.",
      gradient: "divine" as const,
      onClick: () => console.log("Booking darshan...")
    },
    {
      icon: MapPin,
      title: "Temple Map",
      description: "Navigate sacred spaces with interactive guidance",
      details: "Explore detailed temple layout, locate specific shrines, find facilities, and get real-time directions to enhance your spiritual journey.",
      gradient: "peacock" as const,
      onClick: () => console.log("Opening map...")
    },
    {
      icon: Star,
      title: "Live Updates",
      description: "Real-time temple notifications and announcements",
      details: "Receive instant updates about aarti timings, special events, crowd levels, and important temple announcements directly to your device.",
      gradient: "lotus" as const,
      onClick: () => console.log("Checking updates...")
    },
    {
      icon: Heart,
      title: "Devotional Guide",
      description: "Learn sacred mantras, prayers, and rituals",
      details: "Access comprehensive spiritual resources including guided mantras, prayer procedures, festival information, and devotional practices.",
      gradient: "maroon" as const,
      onClick: () => console.log("Opening devotional guide...")
    },
    {
      icon: TrendingUp,
      title: "Spiritual Progress",
      description: "Track your devotional journey and achievements",
      details: "Monitor your temple visits, seva participation, meditation hours, and spiritual milestones with personalized insights and recommendations.",
      gradient: "emerald" as const,
      onClick: () => console.log("Opening progress tracker...")
    },
    {
      icon: Activity,
      title: "Community Connect",
      description: "Join fellow pilgrims in spiritual activities",
      details: "Participate in group sevas, spiritual discussions, festival celebrations, and connect with the temple community for shared experiences.",
      gradient: "divine" as const,
      onClick: () => console.log("Opening community...")
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sandalwood-cream to-lotus-pink p-6 space-y-8">
      {/* Interactive Hero Section */}
      <Hero
        title="Welcome, Sacred Pilgrim"
        subtitle="Your personal gateway to divine experiences and spiritual growth at our sacred temple"
        icon="🙏"
        gradient="lotus"
        buttons={[
          { text: "Book Darshan", action: () => console.log("Booking darshan..."), variant: "sacred" },
          { text: "Temple Map", action: () => console.log("Opening map..."), variant: "lotus" },
          { text: "Live Updates", action: () => console.log("Checking updates..."), variant: "peacock" }
        ]}
      />

      {/* Personal Stats */}
      <DashboardStats stats={pilgrimStats} />

      {/* Quick Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <QuickMetrics 
          metrics={quickInfo} 
          title="🕉️ Today's Sacred Schedule" 
        />
        <ProgressDashboard 
          items={spiritualProgress} 
          title="🎯 Your Spiritual Journey" 
        />
      </div>

      {/* Enhanced Ticket Analysis */}
      <EnhancedTicketAnalysis />

      {/* Interactive Feature Cards */}
      <div className="space-y-8">
        <Hero
          title="Sacred Digital Services"
          subtitle="Enhance your spiritual journey with our comprehensive digital offerings"
          icon="⚡"
          gradient="emerald"
          buttons={[
            { text: "Explore All", action: () => console.log("Exploring all features..."), variant: "saffron" }
          ]}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {quickActions.map((action, index) => (
            <FeatureCard
              key={index}
              {...action}
              className="fade-in-up"
            />
          ))}
        </div>
      </div>

      {/* Upcoming Sacred Events */}
      <Card className="temple-card bg-gradient-ocean border-2 border-sacred-blue/50 shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-sacred-blue/20 to-divine-teal/15 rounded-t-xl">
          <CardTitle className="font-heading text-white flex items-center justify-center space-x-3 text-2xl font-black">
            <span className="text-4xl animate-ethereal-float">📅</span>
            <span>Upcoming Sacred Events</span>
            <span className="text-4xl animate-divine-pulse">🎆</span>
          </CardTitle>
          <CardDescription className="text-white/90 text-center text-lg font-semibold">
            Join these divine gatherings and spiritual activities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-6 bg-gradient-to-r from-card to-muted/20 rounded-xl border-2 border-saffron/40 hover-lift group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-saffron to-temple-gold rounded-xl flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                    {event.date === "Today" ? "📍" : "📅"}
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground group-hover:text-saffron transition-colors">
                      {event.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{event.time}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{event.participants} joining</span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant={event.date === "Today" ? "default" : "secondary"}>
                    {event.type}
                  </Badge>
                  <Button size="sm" className="bg-gradient-to-r from-sacred-blue to-divine-teal text-white hover:shadow-lg transition-all">
                    Join
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Sacred Inspiration */}
      <Card className="temple-card bg-gradient-royal border-2 border-spiritual-purple/60 divine-glow shadow-2xl">
        <CardContent className="p-12 text-center space-y-6">
          <div className="text-6xl animate-ethereal-float drop-shadow-2xl">🕉️</div>
          <blockquote className="text-2xl font-sanskrit text-white italic font-bold leading-relaxed drop-shadow-lg">
            "सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः"
          </blockquote>
          <p className="text-white text-xl font-bold">
            "May all beings be happy, may all beings be healthy"
          </p>
          <p className="text-sm text-muted-foreground font-medium">
            Daily Blessing • Sanskrit Wisdom
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
