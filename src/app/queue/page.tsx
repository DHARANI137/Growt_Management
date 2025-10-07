'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Ticket, Users, Clock, CheckCircle, Play, UserCheck, Flame } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function QueuePage() {
  const [currentlyServing, setCurrentlyServing] = useState(135);
  const [userToken, setUserToken] = useState<number | null>(null);
  const [estimatedWait, setEstimatedWait] = useState<number | null>(null);
  const { toast } = useToast();

  // Simulate the queue moving forward
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentlyServing((prev) => prev + 1);
    }, 5000); // Increment every 5 seconds
    return () => clearInterval(interval);
  }, []);

  // Update wait time whenever the queue moves or user gets a new token
  useEffect(() => {
    if (userToken && userToken > currentlyServing) {
      const diff = userToken - currentlyServing;
      const waitMinutes = Math.ceil(diff * 5 / 60); // 5 seconds per token
      setEstimatedWait(waitMinutes);
    } else {
      setEstimatedWait(0);
    }
  }, [currentlyServing, userToken]);
  
  const getNewToken = () => {
    const newToken = currentlyServing + Math.floor(Math.random() * 50) + 50; // Assign a token 50-100 places ahead
    setUserToken(newToken);
    toast({
      title: '🕉️ Sacred Token Generated!',
      description: `Your darshan token number is ${newToken}. Please maintain the sanctity of the queue.`,
    });
  };

  const exitQueue = () => {
    setUserToken(null);
    setEstimatedWait(null);
    toast({
      title: 'Exited from Queue',
      description: 'You have successfully exited the sacred darshan queue.',
      variant: 'destructive',
    });
  };

  const calculateProgress = () => {
    if (!userToken) return 0;
    const totalWait = userToken - currentlyServing;
    const completed = Math.max(0, totalWait - (userToken - currentlyServing));
    return totalWait > 0 ? (completed / totalWait) * 100 : 100;
  };

  const getQueuePosition = () => {
    if (!userToken) return 0;
    return Math.max(0, userToken - currentlyServing);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 relative overflow-hidden">
      {/* Enhanced Devotional Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-amber-400/30 to-orange-400/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-32 right-20 w-48 h-48 bg-gradient-to-r from-yellow-400/20 to-red-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute bottom-20 left-32 w-40 h-40 bg-gradient-to-r from-orange-400/25 to-amber-400/25 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <main className="relative z-10 flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Enhanced Header Card */}
          <Card className="bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 text-white border-2 border-amber-400/60 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-800/30 via-red-800/30 to-yellow-800/30" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.15)_0%,transparent_60%)]" />
            
            {/* Floating Sacred Elements */}
            <div className="absolute top-4 right-6 text-3xl animate-bounce drop-shadow-lg">🪔</div>
            <div className="absolute bottom-4 left-6 text-2xl animate-pulse drop-shadow-lg">🕉️</div>
            <div className="absolute top-1/2 right-20 text-xl animate-spin-slow drop-shadow-lg">⭐</div>
            
            <CardHeader className="relative text-center">
              <CardTitle className="text-3xl font-heading font-black flex items-center justify-center gap-3">
                <div className="p-2 bg-white/20 rounded-full border-2 border-white/30 backdrop-blur-sm">
                  <Users className="h-8 w-8" />
                </div>
                🏛️ Sacred Darshan Queue
              </CardTitle>
              <CardDescription className="text-yellow-100/95 text-lg font-bold">
                Join the virtual queue for a peaceful and organized darshan experience.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Main Queue Interface */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Current Status Card */}
            <Card className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 border-2 border-amber-400/60 shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-900 text-xl font-black">
                  <Flame className="h-6 w-6 text-orange-600" />
                  🪔 Live Queue Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center space-y-2">
                  <p className="text-sm font-black text-orange-900">Currently Being Served</p>
                  <div className="bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 text-white rounded-xl p-6 shadow-lg border-2 border-amber-400/60 hover:shadow-xl transition-all duration-300">
                    <p className="text-6xl font-black font-mono drop-shadow-lg">{currentlyServing}</p>
                    <p className="text-yellow-200 text-sm font-bold">Token Number</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-4 p-4 bg-gradient-to-br from-amber-200 via-orange-200 to-yellow-200 rounded-xl border-2 border-amber-400/60 shadow-lg">
                  <Play className="h-6 w-6 text-orange-800" />
                  <div className="text-center">
                    <p className="text-sm font-black text-orange-900">Queue Status</p>
                    <p className="text-lg font-black text-orange-800">Active & Moving</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* User Token Card */}
            <Card className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 border-2 border-amber-400/60 shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-900 text-xl font-black">
                  <Ticket className="h-6 w-6 text-orange-600" />
                  🎫 Your Sacred Token
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center space-y-2">
                  <p className="text-sm font-black text-orange-900">Your Token Number</p>
                  <div className={`rounded-xl p-6 shadow-lg border-2 transition-all duration-300 ${
                    userToken 
                      ? 'bg-gradient-to-br from-green-600 via-emerald-600 to-green-700 text-white border-green-500 hover:shadow-xl' 
                      : 'bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500 text-gray-700 border-gray-400'
                  }`}>
                    <p className="text-6xl font-black font-mono drop-shadow-lg">{userToken ?? '---'}</p>
                    <p className={`text-sm font-bold ${userToken ? 'text-green-200' : 'text-gray-600'}`}>
                      {userToken ? 'Token Assigned' : 'No Token'}
                    </p>
                  </div>
                </div>

                {userToken && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm font-black text-orange-900">
                      <span>🧘 Queue Position</span>
                      <span className="text-red-700">{getQueuePosition()} devotees ahead</span>
                    </div>
                    <Progress 
                      value={calculateProgress()} 
                      className="h-4 bg-orange-200 border border-amber-400/60"
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Wait Time & Action Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Wait Time Card */}
            {userToken && estimatedWait !== null && (
              <Card className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 border-2 border-amber-400/60 shadow-xl hover:shadow-2xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-orange-900 text-xl font-black">
                    <Clock className="h-6 w-6 text-orange-700" />
                    ⏰ Estimated Wait Time
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-4">
                    <div className="bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 text-white rounded-xl p-6 shadow-lg border-2 border-amber-400/60 hover:shadow-xl transition-all duration-300">
                      <p className="text-4xl font-black drop-shadow-lg">~ {estimatedWait}</p>
                      <p className="text-yellow-200 text-lg font-bold">minutes</p>
                    </div>
                    <p className="text-orange-800 text-sm font-bold">
                      Use this time for meditation and spiritual preparation 🙏
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Card */}
            <Card className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 border-2 border-amber-400/60 shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-900 text-xl font-black">
                  <UserCheck className="h-6 w-6 text-orange-700" />
                  🎭 Queue Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {!userToken ? (
                  <Button 
                    onClick={getNewToken} 
                    className="w-full h-14 bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 hover:from-orange-800 hover:via-red-800 hover:to-yellow-800 text-white font-black text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-amber-400/60 transform hover:scale-105"
                    size="lg"
                  >
                    <div className="flex items-center gap-3">
                      <Ticket className="h-6 w-6" />
                      <span>🕉️ Join Sacred Queue 🕉️</span>
                    </div>
                  </Button>
                ) : (
                  <div className="space-y-3">
                    <div className="text-center p-4 bg-gradient-to-br from-green-200 via-emerald-200 to-green-300 rounded-xl border-2 border-green-600 shadow-lg">
                      <CheckCircle className="h-8 w-8 text-green-700 mx-auto mb-2" />
                      <p className="font-black text-green-800">You're in the queue!</p>
                      <p className="text-green-700 text-sm font-bold">Token #{userToken}</p>
                    </div>
                    <Button 
                      onClick={exitQueue}
                      variant="outline"
                      className="w-full border-2 border-red-500 text-red-800 hover:bg-red-100 hover:border-red-600 transition-all duration-300 font-bold"
                    >
                      Exit Queue
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Turn Notification */}
          {userToken && userToken <= currentlyServing && (
            <Card className="bg-gradient-to-br from-green-600 via-emerald-600 to-green-700 text-white border-2 border-green-500 shadow-2xl animate-pulse">
              <CardContent className="p-8 text-center">
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <div className="p-4 bg-white/20 rounded-full border-2 border-white/30 backdrop-blur-sm">
                      <CheckCircle className="h-12 w-12" />
                    </div>
                  </div>
                  <div>
                    <p className="text-3xl font-black drop-shadow-lg">🎉 It's Your Turn! 🎉</p>
                    <p className="text-green-100 text-lg mt-2 font-bold">
                      Please proceed to the temple for your sacred darshan.
                    </p>
                  </div>
                  <div className="bg-white/20 rounded-xl p-4 border border-white/30 backdrop-blur-sm">
                    <p className="text-green-100 text-sm font-bold">
                      🙏 May your darshan be blessed and peaceful 🙏
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Instructions Card */}
          <Card className="bg-gradient-to-br from-yellow-200 via-orange-200 to-red-200 border-2 border-orange-600 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-900 text-xl">
                <span className="text-2xl">📜</span>
                Sacred Queue Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-red-900">
                <div className="space-y-2">
                  <p className="font-bold">🕉️ Queue Etiquette:</p>
                  <ul className="text-sm space-y-1 list-disc list-inside text-red-800 font-medium">
                    <li>Maintain silence and respect</li>
                    <li>Keep your token number safe</li>
                    <li>Arrive 5 minutes before your turn</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="font-bold">🪔 Spiritual Preparation:</p>
                  <ul className="text-sm space-y-1 list-disc list-inside text-red-800 font-medium">
                    <li>Use waiting time for meditation</li>
                    <li>Purify your thoughts and intentions</li>
                    <li>Prepare your offerings mindfully</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
