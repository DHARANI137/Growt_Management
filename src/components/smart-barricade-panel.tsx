'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, 
  Map, 
  Users, 
  Settings, 
  Bot, 
  User, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Route,
  Activity,
  TrendingUp,
  Eye,
  RotateCw,
  Zap,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface Barricade {
  id: string;
  gateNumber: number;
  name: string;
  x: number;
  y: number;
  status: 'open' | 'closed' | 'maintenance';
  crowdCount: number;
  crowdThreshold: number;
  isAutoControlled: boolean;
  lastStatusChange: Date;
  alternativeRoutes: number[];
}

interface CrowdData {
  gateId: string;
  count: number;
  density: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
}

interface AIRecommendation {
  id: string;
  action: 'close' | 'open' | 'redirect';
  barricadeId: string;
  reason: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  alternativeRoutes?: number[];
  estimatedImpact: string;
  timestamp: Date;
}

const INITIAL_BARRICADES: Barricade[] = [
  {
    id: 'gate_1',
    gateNumber: 1,
    name: 'Main Entrance Gate',
    x: 20,
    y: 80,
    status: 'open',
    crowdCount: 1250,
    crowdThreshold: 1000,
    isAutoControlled: true,
    lastStatusChange: new Date(Date.now() - 1800000),
    alternativeRoutes: [2, 3]
  },
  {
    id: 'gate_2',
    gateNumber: 2,
    name: 'North Gate',
    x: 50,
    y: 20,
    status: 'open',
    crowdCount: 650,
    crowdThreshold: 800,
    isAutoControlled: true,
    lastStatusChange: new Date(Date.now() - 3600000),
    alternativeRoutes: [1, 4]
  },
  {
    id: 'gate_3',
    gateNumber: 3,
    name: 'East Gate',
    x: 80,
    y: 50,
    status: 'closed',
    crowdCount: 200,
    crowdThreshold: 600,
    isAutoControlled: false,
    lastStatusChange: new Date(Date.now() - 7200000),
    alternativeRoutes: [4, 5]
  },
  {
    id: 'gate_4',
    gateNumber: 4,
    name: 'South Gate',
    x: 50,
    y: 80,
    status: 'open',
    crowdCount: 890,
    crowdThreshold: 1200,
    isAutoControlled: true,
    lastStatusChange: new Date(Date.now() - 1200000),
    alternativeRoutes: [2, 5]
  },
  {
    id: 'gate_5',
    gateNumber: 5,
    name: 'West VIP Gate',
    x: 15,
    y: 45,
    status: 'open',
    crowdCount: 320,
    crowdThreshold: 500,
    isAutoControlled: true,
    lastStatusChange: new Date(Date.now() - 900000),
    alternativeRoutes: [3, 4]
  }
];

export default function SmartBarricadePanel() {
  const [barricades, setBarricades] = useState<Barricade[]>(INITIAL_BARRICADES);
  const [aiMode, setAIMode] = useState<'manual' | 'assisted' | 'auto'>('assisted');
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [selectedBarricade, setSelectedBarricade] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  // Real-time crowd monitoring simulation
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setBarricades(prev => prev.map(barricade => ({
        ...barricade,
        crowdCount: Math.max(0, barricade.crowdCount + (Math.random() * 100 - 50))
      })));
    }, 5000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // AI Analysis and Recommendations
  useEffect(() => {
    if (aiMode === 'manual') return;

    const analyzeAndRecommend = () => {
      setIsAnalyzing(true);
      const newRecommendations: AIRecommendation[] = [];

      barricades.forEach(barricade => {
        const crowdRatio = barricade.crowdCount / barricade.crowdThreshold;
        
        if (crowdRatio > 1.2 && barricade.status === 'open') {
          newRecommendations.push({
            id: `rec_${Date.now()}_${barricade.id}`,
            action: 'close',
            barricadeId: barricade.id,
            reason: `Crowd density at ${Math.round(crowdRatio * 100)}% of threshold. Risk of congestion.`,
            priority: crowdRatio > 1.5 ? 'critical' : 'high',
            alternativeRoutes: barricade.alternativeRoutes,
            estimatedImpact: `Redirect ${barricade.crowdCount} pilgrims to Gates ${barricade.alternativeRoutes.join(', ')}`,
            timestamp: new Date()
          });
        } else if (crowdRatio < 0.3 && barricade.status === 'closed') {
          newRecommendations.push({
            id: `rec_${Date.now()}_${barricade.id}`,
            action: 'open',
            barricadeId: barricade.id,
            reason: `Low crowd density at ${Math.round(crowdRatio * 100)}%. Can safely reopen.`,
            priority: 'medium',
            estimatedImpact: `Improve traffic flow and reduce wait times`,
            timestamp: new Date()
          });
        }
      });

      setRecommendations(newRecommendations);
      setIsAnalyzing(false);

      // Auto-execute in auto mode
      if (aiMode === 'auto' && newRecommendations.length > 0) {
        newRecommendations.forEach(rec => {
          if (rec.priority === 'critical' || rec.priority === 'high') {
            executeRecommendation(rec);
          }
        });
      }
    };

    const analysisInterval = setInterval(analyzeAndRecommend, 10000);
    return () => clearInterval(analysisInterval);
  }, [barricades, aiMode]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-500';
      case 'closed': return 'bg-red-500';
      case 'maintenance': return 'bg-yellow-500';
      default: return 'bg-spiritual-purple';
    }
  };

  const getCrowdDensity = (barricade: Barricade) => {
    const ratio = barricade.crowdCount / barricade.crowdThreshold;
    if (ratio > 1.2) return { level: 'critical', color: 'text-red-600', bg: 'bg-red-50' };
    if (ratio > 0.8) return { level: 'high', color: 'text-orange-600', bg: 'bg-orange-50' };
    if (ratio > 0.5) return { level: 'medium', color: 'text-yellow-600', bg: 'bg-yellow-50' };
    return { level: 'low', color: 'text-green-600', bg: 'bg-green-50' };
  };

  const toggleBarricade = (barricadeId: string) => {
    setBarricades(prev => prev.map(b => 
      b.id === barricadeId 
        ? { 
            ...b, 
            status: b.status === 'open' ? 'closed' : 'open',
            lastStatusChange: new Date(),
            isAutoControlled: false
          }
        : b
    ));

    const barricade = barricades.find(b => b.id === barricadeId);
    toast({
      title: 'Barricade Status Updated',
      description: `Gate ${barricade?.gateNumber} is now ${barricade?.status === 'open' ? 'closed' : 'open'}`,
    });
  };

  const executeRecommendation = (recommendation: AIRecommendation) => {
    const action = recommendation.action === 'close' ? 'closed' : 'open';
    setBarricades(prev => prev.map(b => 
      b.id === recommendation.barricadeId 
        ? { 
            ...b, 
            status: action,
            lastStatusChange: new Date()
          }
        : b
    ));

    setRecommendations(prev => prev.filter(r => r.id !== recommendation.id));
    
    toast({
      title: 'AI Recommendation Executed',
      description: recommendation.reason,
      variant: recommendation.priority === 'critical' ? 'destructive' : 'default'
    });
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'high': return <TrendingUp className="h-4 w-4 text-orange-500" />;
      case 'medium': return <Activity className="h-4 w-4 text-yellow-500" />;
      default: return <CheckCircle className="h-4 w-4 text-green-500" />;
    }
  };

  const InteractiveMap = () => (
    <div className="relative h-96 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 rounded-lg border overflow-hidden">
      {/* Temple Structure */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-orange-200 dark:bg-orange-800 rounded-full flex items-center justify-center border-4 border-orange-400">
        <span className="text-sm font-bold text-orange-800 dark:text-orange-200">Temple</span>
      </div>

      {/* Barricades */}
      {barricades.map(barricade => {
        const density = getCrowdDensity(barricade);
        return (
          <div
            key={barricade.id}
            className={cn(
              "absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 hover:scale-110",
              selectedBarricade === barricade.id && "ring-4 ring-blue-400"
            )}
            style={{ left: `${barricade.x}%`, top: `${barricade.y}%` }}
            onClick={() => setSelectedBarricade(selectedBarricade === barricade.id ? null : barricade.id)}
          >
            {/* Gate Icon */}
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs border-2 border-white shadow-lg",
              getStatusColor(barricade.status)
            )}>
              {barricade.gateNumber}
            </div>
            
            {/* Crowd Indicator */}
            <div className={cn(
              "absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
              density.bg,
              density.color
            )}>
              <Users className="h-3 w-3" />
            </div>
            
            {/* Status Badge */}
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
              <Badge variant={barricade.status === 'open' ? 'default' : 'destructive'} className="text-xs">
                {barricade.status}
              </Badge>
            </div>

            {/* Alternative Routes Visualization */}
            {selectedBarricade === barricade.id && barricade.status === 'closed' && (
              <>
                {barricade.alternativeRoutes.map(altGate => {
                  const altBarricade = barricades.find(b => b.gateNumber === altGate);
                  if (!altBarricade) return null;
                  
                  return (
                    <svg
                      key={altGate}
                      className="absolute top-0 left-0 pointer-events-none"
                      style={{
                        width: '400px',
                        height: '400px',
                        transform: 'translate(-50%, -50%)'
                      }}
                    >
                      <defs>
                        <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                          refX="9" refY="3.5" orient="auto">
                          <polygon points="0 0, 10 3.5, 0 7" fill="#3B82F6" />
                        </marker>
                      </defs>
                      <line
                        x1="200"
                        y1="200"
                        x2={200 + (altBarricade.x - barricade.x) * 4}
                        y2={200 + (altBarricade.y - barricade.y) * 4}
                        stroke="#3B82F6"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                        markerEnd="url(#arrowhead)"
                        className="animate-pulse"
                      />
                    </svg>
                  );
                })}
              </>
            )}
          </div>
        );
      })}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-gradient-to-br from-card/90 to-muted/80 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-saffron/30 temple-card">
        <h4 className="font-semibold text-sm mb-2">Legend</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Open Gate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>Closed Gate</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-3 w-3" />
            <span>Crowd Density</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header with Mode Controls */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-blue-500" />
              Smart Barricade Management System
            </CardTitle>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Label htmlFor="ai-mode">AI Mode:</Label>
                <select
                  id="ai-mode"
                  value={aiMode}
                  onChange={(e) => setAIMode(e.target.value as any)}
                  className="px-3 py-1 border rounded-md bg-background"
                >
                  <option value="manual">Manual</option>
                  <option value="assisted">AI Assisted</option>
                  <option value="auto">AI Auto</option>
                </select>
              </div>
              
              {isAnalyzing && (
                <div className="flex items-center gap-2 text-blue-600">
                  <RotateCw className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Analyzing...</span>
                </div>
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="map" className="flex items-center gap-2">
            <Map className="h-4 w-4" />
            Interactive Map
          </TabsTrigger>
          <TabsTrigger value="recommendations" className="flex items-center gap-2">
            <Bot className="h-4 w-4" />
            AI Recommendations
            {recommendations.length > 0 && (
              <Badge variant="destructive" className="ml-1">
                {recommendations.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Status Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {barricades.map(barricade => {
              const density = getCrowdDensity(barricade);
              const crowdRatio = (barricade.crowdCount / barricade.crowdThreshold) * 100;
              
              return (
                <Card key={barricade.id} className={cn(
                  "transition-all duration-200",
                  selectedBarricade === barricade.id && "ring-2 ring-blue-400"
                )}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">Gate {barricade.gateNumber}</CardTitle>
                      <div className={cn(
                        "w-3 h-3 rounded-full",
                        getStatusColor(barricade.status)
                      )}></div>
                    </div>
                    <p className="text-xs text-muted-foreground">{barricade.name}</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Crowd:</span>
                        <span className={density.color}>{barricade.crowdCount}</span>
                      </div>
                      <Progress value={crowdRatio} className="h-2" />
                      <div className="text-xs text-muted-foreground">
                        Threshold: {barricade.crowdThreshold}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <Badge variant={barricade.status === 'open' ? 'default' : 'destructive'}>
                        {barricade.status}
                      </Badge>
                      
                      {aiMode === 'manual' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleBarricade(barricade.id)}
                          className="text-xs"
                        >
                          Toggle
                        </Button>
                      )}
                    </div>
                    
                    <div className="text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {barricade.lastStatusChange.toLocaleTimeString()}
                      </div>
                      {barricade.isAutoControlled && (
                        <div className="flex items-center gap-1 mt-1">
                          <Bot className="h-3 w-3" />
                          AI Controlled
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="map" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Map className="h-5 w-5" />
                Temple Layout - Interactive Barricade Map
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Click on gates to view details and alternative routes. Dashed lines show redirect paths.
              </p>
            </CardHeader>
            <CardContent>
              <InteractiveMap />
              
              {selectedBarricade && (
                <div className="mt-4">
                  {(() => {
                    const barricade = barricades.find(b => b.id === selectedBarricade);
                    if (!barricade) return null;
                    
                    return (
                      <Card className="border-l-4 border-l-blue-500">
                        <CardContent className="p-4">
                          <h3 className="font-semibold mb-2">Gate {barricade.gateNumber} - {barricade.name}</h3>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="font-medium">Status:</span>
                              <Badge className="ml-2" variant={barricade.status === 'open' ? 'default' : 'destructive'}>
                                {barricade.status}
                              </Badge>
                            </div>
                            <div>
                              <span className="font-medium">Crowd Count:</span>
                              <span className="ml-2">{barricade.crowdCount}</span>
                            </div>
                            <div>
                              <span className="font-medium">Alternative Routes:</span>
                              <span className="ml-2">Gates {barricade.alternativeRoutes.join(', ')}</span>
                            </div>
                            <div>
                              <span className="font-medium">Last Updated:</span>
                              <span className="ml-2">{barricade.lastStatusChange.toLocaleTimeString()}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })()}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          {aiMode === 'manual' ? (
            <Card>
              <CardContent className="p-8 text-center">
                <User className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">Manual Mode Active</h3>
                <p className="text-muted-foreground">
                  AI recommendations are disabled. Switch to AI Assisted or AI Auto mode to receive intelligent suggestions.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {recommendations.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                    <h3 className="text-lg font-semibold mb-2">All Systems Optimal</h3>
                    <p className="text-muted-foreground">
                      No immediate actions required. AI is monitoring crowd patterns and will suggest optimizations when needed.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                recommendations.map(rec => {
                  const barricade = barricades.find(b => b.id === rec.barricadeId);
                  return (
                    <Card key={rec.id} className={cn(
                      "border-l-4",
                      rec.priority === 'critical' && "border-l-red-500",
                      rec.priority === 'high' && "border-l-orange-500",
                      rec.priority === 'medium' && "border-l-yellow-500",
                      rec.priority === 'low' && "border-l-green-500"
                    )}>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="flex items-center gap-2">
                              {getPriorityIcon(rec.priority)}
                              Gate {barricade?.gateNumber} - {rec.action.toUpperCase()} Recommendation
                            </CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">
                              {rec.timestamp.toLocaleString()}
                            </p>
                          </div>
                          <Badge variant={rec.priority === 'critical' ? 'destructive' : 'secondary'}>
                            {rec.priority}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-sm">{rec.reason}</p>
                        <p className="text-sm font-medium text-blue-600">
                          <Search className="h-4 w-4 inline mr-1" />
                          {rec.estimatedImpact}
                        </p>
                        
                        {rec.alternativeRoutes && (
                          <div className="text-sm">
                            <span className="font-medium">Alternative Routes: </span>
                            Gates {rec.alternativeRoutes.join(', ')}
                          </div>
                        )}
                        
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => executeRecommendation(rec)}
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            <Zap className="h-4 w-4 mr-1" />
                            Execute
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setRecommendations(prev => prev.filter(r => r.id !== rec.id))}
                          >
                            Dismiss
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>
          )}
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Total Crowd Count</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {barricades.reduce((sum, b) => sum + b.crowdCount, 0).toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">Across all gates</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Active Gates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {barricades.filter(b => b.status === 'open').length}/{barricades.length}
                </div>
                <p className="text-xs text-muted-foreground">Open/Total gates</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">AI Efficiency</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {aiMode === 'manual' ? 'N/A' : '94%'}
                </div>
                <p className="text-xs text-muted-foreground">
                  {aiMode === 'manual' ? 'Manual mode active' : 'Optimization score'}
                </p>
              </CardContent>
            </Card>
          </div>
          
          {/* Crowd Distribution Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Crowd Distribution by Gate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {barricades.map(barricade => {
                  const totalCrowd = barricades.reduce((sum, b) => sum + b.crowdCount, 0);
                  const percentage = (barricade.crowdCount / totalCrowd) * 100;
                  
                  return (
                    <div key={barricade.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Gate {barricade.gateNumber}</span>
                        <span>{barricade.crowdCount} ({percentage.toFixed(1)}%)</span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}