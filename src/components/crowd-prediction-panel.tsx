'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Users, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

// This would typically come from Firestore, but we use a mock for now.
const dummyPredictions = [
    { id: "cp01", time_slot: "09:00-10:00", predicted_count: 750, confidence: 0.85 },
    { id: "cp02", time_slot: "10:00-11:00", predicted_count: 1200, confidence: 0.78 },
    { id: "cp03", time_slot: "11:00-12:00", predicted_count: 950, confidence: 0.88 },
    { id: "cp04", time_slot: "12:00-13:00", predicted_count: 600, confidence: 0.90 },
    { id: "cp05", time_slot: "13:00-14:00", predicted_count: 400, confidence: 0.92 },
    { id: "cp06", time_slot: "16:00-17:00", predicted_count: 1500, confidence: 0.81 },
];

type Prediction = {
    id: string;
    time_slot: string;
    predicted_count: number;
    confidence: number;
};

const TEMPLE_CAPACITY = 1000;

export default function CrowdPredictionPanel() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);

  useEffect(() => {
    // In a real app, you would fetch this from Firestore:
    // const q = query(collection(db, 'crowd_predictions'), orderBy('timestamp'));
    // const unsubscribe = onSnapshot(q, (querySnapshot) => { ... });
    // For now, we just use the dummy data.
    setPredictions(dummyPredictions);
  }, []);

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-white/95 via-blue-50/80 to-teal-50/90 backdrop-blur-xl border-2 border-blue-300/50 hover:border-blue-400/70 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-r from-blue-400/30 to-teal-400/30 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-6 left-6 w-12 h-12 bg-gradient-to-r from-indigo-400/25 to-purple-400/25 rounded-full blur-xl animate-pulse delay-1000" />
      </div>
      
      <CardHeader className="relative z-10">
        <CardTitle className="flex items-center gap-3 text-xl font-black font-heading">
          <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/80 to-teal-600/80 shadow-lg border border-blue-400/50">
            <TrendingUp className="h-6 w-6 text-white drop-shadow-sm" />
          </div>
          <div>
            <span className="text-blue-800 drop-shadow-sm">Divine Predictions</span>
            <div className="w-24 h-0.5 bg-gradient-to-r from-blue-400 to-teal-400 rounded-full mt-1"></div>
          </div>
        </CardTitle>
        <CardDescription className="text-blue-700/80 font-medium drop-shadow-sm">AI-powered sacred crowd forecasting for upcoming prayer sessions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 relative z-10">
        <div className="h-48 w-full p-4 bg-gradient-to-br from-blue-100/50 to-teal-100/50 rounded-xl border border-blue-200/50 backdrop-blur-sm">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart 
                    data={predictions}
                    margin={{ top: 10, right: 30, left: 0, bottom: 20 }}
                >
                    <defs>
                        <linearGradient id="predictionGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.8}/>
                            <stop offset="50%" stopColor="#06B6D4" stopOpacity={0.6}/>
                            <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.4}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#3B82F6" opacity={0.3} />
                    <XAxis 
                        dataKey="time_slot" 
                        stroke="#1E40AF" 
                        fontSize={11} 
                        fontWeight={600}
                        tickLine={false} 
                        axisLine={false}
                        interval={0}
                        angle={-25}
                        textAnchor="end"
                        height={50}
                    />
                    <YAxis 
                        stroke="#1E40AF" 
                        fontSize={12} 
                        fontWeight={600}
                        tickLine={false} 
                        axisLine={false} 
                        tickFormatter={(value) => `${(value/1000).toFixed(1)}K`}
                    />
                    <Tooltip
                        contentStyle={{
                            background: "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(239,246,255,0.95))",
                            border: "2px solid #3B82F6",
                            borderRadius: "12px",
                            boxShadow: "0 8px 32px rgba(59,130,246,0.3)",
                            backdropFilter: "blur(8px)",
                            fontWeight: "600",
                            color: "#1E40AF"
                        }}
                        labelStyle={{ color: "#1E40AF", fontWeight: "700" }}
                        formatter={(value, name) => [`${value} pilgrims`, `🔮 ${name}`]}
                    />
                                        <Line 
                        type="monotone" 
                        dataKey="predicted_count" 
                        name="Sacred Predictions" 
                        stroke="url(#predictionGradient)" 
                        strokeWidth={4} 
                        dot={{ r: 6, fill: "#3B82F6", strokeWidth: 3, stroke: "#ffffff" }}
                        activeDot={{ r: 8, fill: "#06B6D4", strokeWidth: 3, stroke: "#ffffff" }}
                        animationBegin={500}
                        animationDuration={2000}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
        <div className="w-full overflow-auto bg-gradient-to-br from-white/80 to-blue-50/80 rounded-xl border border-blue-200/50 backdrop-blur-sm">
          <Table>
            <TableHeader>
              <TableRow className="border-blue-200/60 bg-gradient-to-r from-blue-100/50 to-teal-100/50">
                <TableHead className="text-blue-800 font-bold text-sm">🕐 Prayer Time</TableHead>
                <TableHead className="text-right text-blue-800 font-bold text-sm">👥 Prediction</TableHead>
                <TableHead className="text-right text-blue-800 font-bold text-sm">🎯 Confidence</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {predictions.map((p) => (
                <TableRow 
                  key={p.id} 
                  className={cn(
                    "border-blue-200/40 hover:bg-blue-50/60 transition-all duration-300",
                    p.predicted_count > TEMPLE_CAPACITY && 'bg-gradient-to-r from-orange-100/60 to-red-100/60 text-red-800 border-orange-300/60'
                  )}
                >
                  <TableCell className="font-semibold text-blue-700">{p.time_slot}</TableCell>
                  <TableCell className="text-right">
                    <span className={cn(
                      "font-bold text-lg",
                      p.predicted_count > TEMPLE_CAPACITY ? "text-red-700" : "text-teal-700"
                    )}>
                      {p.predicted_count.toLocaleString()}
                    </span>
                    {p.predicted_count > TEMPLE_CAPACITY && <span className="ml-2 text-xs bg-red-200 text-red-800 px-2 py-1 rounded-full font-bold">High</span>}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <div className="w-12 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full transition-all duration-1000" 
                          style={{ width: `${p.confidence * 100}%` }}
                        ></div>
                      </div>
                      <span className="font-bold text-emerald-700">{(p.confidence * 100).toFixed(0)}%</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
