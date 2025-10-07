'use client';

import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';
import AuthorityDashboard from '@/components/authority-dashboard';
import { Button } from '@/components/ui/button';

export default function AuthorityPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Enhanced Header with Navigation */}
      <div className="bg-gradient-to-r from-gray-900/95 via-red-900/90 to-orange-900/95 border-b-2 border-amber-400/60 sticky top-0 z-50 backdrop-blur-xl shadow-2xl overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-10 w-24 h-24 bg-gradient-to-r from-amber-400/30 to-orange-400/30 rounded-full blur-2xl animate-pulse" />
          <div className="absolute top-0 right-20 w-32 h-32 bg-gradient-to-r from-gold-400/20 to-yellow-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute bottom-0 left-1/3 w-20 h-20 bg-gradient-to-r from-emerald-400/25 to-teal-400/25 rounded-full blur-2xl animate-pulse delay-500" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 py-5">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-6 lg:space-y-0">
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-yellow-100 hover:text-white hover:bg-amber-500/30 font-semibold border border-amber-400/40 hover:border-amber-300 shadow-lg backdrop-blur-sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div className="hidden sm:block h-6 w-px bg-amber-400/60 shadow-sm" />
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-full bg-gradient-to-br from-amber-500/40 to-orange-500/40 border-2 border-gold-400/50 shadow-lg backdrop-blur-sm">
                  <Home className="w-6 h-6 text-yellow-100 filter drop-shadow-sm" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-heading font-black text-white drop-shadow-lg filter brightness-110">Authority Dashboard</h1>
                  <p className="text-yellow-100/90 text-xs sm:text-sm font-semibold drop-shadow-sm">Temple Operations Command Center</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <div className="flex items-center space-x-2 px-4 py-2 bg-emerald-600/30 rounded-full border-2 border-emerald-400/60 shadow-lg backdrop-blur-sm">
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg" />
                <span className="text-emerald-100 text-sm font-semibold drop-shadow-sm">System Active</span>
              </div>
              <Button className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold shadow-xl border border-amber-400/50 hover:shadow-2xl transform hover:scale-105 transition-all duration-300 w-full sm:w-auto">
                <span className="mr-2 text-lg filter drop-shadow-sm">🛡️</span>
                Admin Panel
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <AuthorityDashboard />
    </div>
  );
}