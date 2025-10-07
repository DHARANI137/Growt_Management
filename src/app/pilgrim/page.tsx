'use client';

import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';
import PilgrimLayout from '@/components/pilgrim-layout';
import { Button } from '@/components/ui/button';

export default function PilgrimPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-silk-white via-cloud-white to-sandalwood-light">
      {/* Header with Navigation */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 border-b-2 border-orange-700/50 sticky top-0 z-50 backdrop-blur-lg shadow-xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-3 md:space-y-0">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-white hover:text-yellow-200 hover:bg-white/20 transition-all duration-300 font-medium">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div className="h-6 w-px bg-white/40" />
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-full bg-white/25 border-2 border-white/30 backdrop-blur-sm shadow-lg">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-heading font-bold text-white drop-shadow-lg flex items-center gap-2">
                    🕉️ Pilgrim Dashboard
                  </h1>
                  <p className="text-yellow-100 text-sm font-medium">Sacred Services Portal</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-4 py-2 bg-white/25 rounded-full border-2 border-white/30 backdrop-blur-sm shadow-lg">
                <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse shadow-sm" />
                <span className="text-white text-sm font-semibold">Services Online</span>
              </div>
              <Button className="bg-red-800 hover:bg-red-900 text-white shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-red-700 font-semibold">
                <span className="mr-2">🕉️</span>
                Sacred Profile
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <PilgrimLayout />
    </div>
  );
}