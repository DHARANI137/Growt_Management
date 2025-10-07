'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  AlertCircle,
  AlertTriangle,
  MapPin,
  Clock,
  Phone,
  Users,
  Send,
  Shield,
  FileText,
  Activity,
  Zap,
  Timer,
  UserCheck,
  CheckCircle2,
  Circle
} from 'lucide-react';

const SosPanel = () => {
  const [selectedIncident, setSelectedIncident] = useState<number | null>(null);

  // Enhanced emergency data with priority system
  const emergencies = [
    {
      id: 1,
      message: "Medical emergency at Gate 3 - Patient unconscious",
      location: "Temple Entrance Gate 3",
      priority: "Critical",
      status: "Active",
      timestamp: "2 minutes ago",
      responders: 2,
      responseTime: "00:02:15",
      assignedTeam: "Medical Team Alpha",
      description: "Elderly pilgrim collapsed near entrance. Ambulance dispatched.",
      updates: [
        { time: "00:00:30", action: "SOS Alert Received", status: "received" },
        { time: "00:01:15", action: "Medical Team Dispatched", status: "active" },
        { time: "00:02:15", action: "On-site Assessment", status: "active" }
      ]
    },
    {
      id: 2,
      message: "Lost child reported near parking area",
      location: "Parking Zone A",
      priority: "High",
      status: "Acknowledged",
      timestamp: "5 minutes ago",
      responders: 1,
      responseTime: "00:05:30",
      assignedTeam: "Security Team B",
      description: "6-year-old child separated from parents. Search in progress.",
      updates: [
        { time: "00:00:45", action: "Missing Child Alert", status: "received" },
        { time: "00:02:30", action: "Search Team Deployed", status: "active" },
        { time: "00:04:15", action: "Area Cordoned", status: "completed" }
      ]
    },
    {
      id: 3,
      message: "Overcrowding detected in darshan queue",
      location: "Main Temple Queue",
      priority: "Medium",
      status: "Resolved",
      timestamp: "15 minutes ago",
      responders: 3,
      responseTime: "00:08:45",
      assignedTeam: "Crowd Control Unit",
      description: "Queue density exceeded safe limits. Flow regulation implemented.",
      updates: [
        { time: "00:01:00", action: "Crowd Alert Triggered", status: "received" },
        { time: "00:03:30", action: "Barricades Deployed", status: "completed" },
        { time: "00:08:45", action: "Situation Resolved", status: "completed" }
      ]
    },
    {
      id: 4,
      message: "Equipment malfunction at security checkpoint",
      location: "Security Gate 2",
      priority: "Low",
      status: "Acknowledged", 
      timestamp: "30 minutes ago",
      responders: 1,
      responseTime: "00:25:00",
      assignedTeam: "Technical Support",
      description: "Metal detector showing false positives. Manual screening active.",
      updates: [
        { time: "00:02:00", action: "Equipment Alert", status: "received" },
        { time: "00:10:30", action: "Technician Assigned", status: "active" },
        { time: "00:25:00", action: "Manual Override", status: "active" }
      ]
    }
  ];

  // Use color-focused urgency indicators. Removed motion-based cues (animate-*)
  // Mapping: Critical => Red (Immediate Action), High/Medium => Orange (Attention), Low => Blue (Informational)
  const priorityConfig = {
    Critical: {
      bg: 'from-red-600 via-red-500 to-red-600',
      border: 'border-red-500',
      glow: 'shadow-red-500/30',
      icon: AlertCircle,
      color: 'text-red-700',
      badgeBg: 'bg-red-600',
      badgeText: 'text-white'
    },
    High: {
      bg: 'from-orange-500 via-amber-500 to-orange-500',
      border: 'border-orange-400',
      glow: 'shadow-orange-300/25',
      icon: AlertTriangle,
      color: 'text-orange-700',
      badgeBg: 'bg-orange-500',
      badgeText: 'text-white'
    },
    Medium: {
      bg: 'from-amber-400 via-amber-300 to-orange-300',
      border: 'border-amber-300',
      glow: 'shadow-amber-200/20',
      icon: AlertTriangle,
      color: 'text-amber-700',
      badgeBg: 'bg-amber-400',
      badgeText: 'text-white'
    },
    Low: {
      bg: 'from-blue-500 via-cyan-500 to-teal-500',
      border: 'border-blue-500',
      glow: 'shadow-blue-300/15',
      icon: AlertCircle,
      color: 'text-blue-600',
      badgeBg: 'bg-blue-500',
      badgeText: 'text-white'
    }
  };

  // Status colors: Active => red (when critical), Acknowledged => orange, Resolved => green
  const statusConfig = {
    Active: { color: 'bg-red-600 text-white', icon: Activity },
    Acknowledged: { color: 'bg-amber-500 text-white', icon: UserCheck },
    Resolved: { color: 'bg-green-500 text-white', icon: CheckCircle2 }
  };

  const quickStats = [
    { label: 'Active Incidents', value: emergencies.filter(e => e.status === 'Active').length, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Avg Response Time', value: '3:45', color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Teams Deployed', value: emergencies.reduce((acc, e) => acc + e.responders, 0), color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Resolved Today', value: emergencies.filter(e => e.status === 'Resolved').length, color: 'text-green-600', bg: 'bg-green-50' }
  ];

  const getTimelineIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case 'active': return <Activity className="h-4 w-4 text-amber-600" />;
      case 'received': return <Circle className="h-4 w-4 text-blue-600" />;
      default: return <Circle className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Quick Stats Dashboard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <Card key={index} className="temple-card hover:scale-105 transition-all duration-300">
            <CardContent className="p-4">
              <div className={`${stat.bg} rounded-lg p-3 text-center`}>
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-sm font-medium text-gray-600 mt-1">{stat.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Emergency Control Actions */}
      <Card className="temple-card bg-gradient-to-r from-red-50 via-orange-50 to-amber-50 border-2 border-red-200/50">
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-4 justify-center">
            <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <Send className="h-4 w-4 mr-2" />
              Send Mass Notification
            </Button>
            <Button className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <Shield className="h-4 w-4 mr-2" />
              Deploy Response Team
            </Button>
            <Button variant="outline" className="border-2 border-red-300 text-red-700 hover:bg-red-50 shadow-md hover:shadow-lg transition-all duration-300">
              <FileText className="h-4 w-4 mr-2" />
              View All Emergency Logs
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Incidents Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Zap className="h-5 w-5 text-red-600" />
            Live Emergency Feed
          </h2>
          
          {emergencies.map((emergency) => {
            const config = priorityConfig[emergency.priority as keyof typeof priorityConfig];
            const statusConf = statusConfig[emergency.status as keyof typeof statusConfig];
            const IconComponent = config.icon;
            const StatusIcon = statusConf.icon;
            
            return (
              <Card 
                key={emergency.id} 
                className={`cursor-pointer transition-all duration-300 hover:shadow-2xl border-l-8 ${config.border} ${selectedIncident === emergency.id ? 'ring-2 ring-red-400 shadow-2xl' : ''}`}
                onClick={() => setSelectedIncident(selectedIncident === emergency.id ? null : emergency.id)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {/* Priority and Status Badges */}
                      <div className="flex items-center space-x-3 mb-3">
                        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full bg-gradient-to-r ${config.bg} ${config.badgeText} shadow-lg ${config.glow}`}>
                          <IconComponent className={`h-4 w-4 ${config.color}`} />
                          <span className={`font-bold text-sm ${config.color}`}>{emergency.priority}</span>
                        </div>
                        <Badge className={`${statusConf.color} shadow-md`}> 
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {emergency.status}
                        </Badge>
                      </div>

                      {/* Emergency Details */}
                      <h3 className="font-bold text-gray-800 mb-2 text-lg">{emergency.message}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600 mb-3">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-red-500" />
                          <span className="font-medium">{emergency.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Timer className="h-4 w-4 text-amber-500" />
                          <span>Response: {emergency.responseTime}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-blue-500" />
                          <span>{emergency.responders} active responders</span>
                        </div>
                      </div>

                      {/* Team Assignment */}
                      <div className="flex items-center space-x-2 mb-4">
                        <Shield className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-green-700">Assigned: {emergency.assignedTeam}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col space-y-2 ml-4">
                      <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white shadow-md hover:shadow-lg transition-all duration-200">
                        <Phone className="h-3 w-3 mr-1" />
                        Contact
                      </Button>
                      {emergency.status !== 'Resolved' && (
                        <>
                          <Button size="sm" variant="outline" className="border-amber-500 text-amber-700 hover:bg-amber-50">
                            Update
                          </Button>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                            Resolve
                          </Button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {selectedIncident === emergency.id && (
                    <div className="mt-6 pt-6 border-t border-gray-200 transition-all duration-200">
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <h4 className="font-semibold text-gray-800 mb-2">Incident Details</h4>
                        <p className="text-gray-700 text-sm">{emergency.description}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Real-time Timeline Sidebar */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Clock className="h-5 w-5 text-blue-600" />
            Live Activity Timeline
          </h2>
          
          <Card className="temple-card bg-gradient-to-b from-blue-50 to-indigo-50 max-h-[600px] overflow-y-auto">
            <CardContent className="p-4">
              <div className="space-y-4">
                {emergencies.flatMap(emergency => 
                  emergency.updates.map((update, index) => (
                    <div key={`${emergency.id}-${index}`} className="flex items-start space-x-3 pb-4 border-b border-blue-200/50 last:border-b-0">
                      <div className="flex-shrink-0 mt-1">
                        {getTimelineIcon(update.status)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-800">{update.action}</p>
                          <span className="text-xs text-gray-500 font-mono">{update.time}</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">
                          Location: {emergency.location}
                        </p>
                        <div className="flex items-center space-x-2 mt-2">
                          <Badge variant="outline" size="sm" className="text-xs">
                            ID: {emergency.id}
                          </Badge>
                          <Badge variant="outline" size="sm" className={`text-xs ${priorityConfig[emergency.priority as keyof typeof priorityConfig].color}`}>
                            {emergency.priority}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SosPanel;
