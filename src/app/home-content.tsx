'use client';
import Link from 'next/link';
import { Shield, Users } from 'lucide-react';

export default function HomeContent() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Video - Only on Landing Page */}
      <div className="absolute inset-0 w-full h-full">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/map(Somnath).jpeg"
          preload="auto"
        >
          <source src="/somnath-bg-video-1.webm" type="video/webm" />
          <source src="/somnath-bg-video-1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Enhanced overlay for better contrast */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70" />
        
        {/* Sacred pattern overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-saffron/10 via-transparent to-sacred-blue/15 pointer-events-none" />
      </div>
      
      {/* Landing Page Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 space-y-12">
        {/* Title Section */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center space-x-3 md:space-x-4 px-4 md:px-6 py-2 md:py-3 bg-black/20 backdrop-blur-sm rounded-full border border-white/10">
            <span className="text-2xl md:text-3xl animate-divine-pulse">🕉️</span>
            <span className="text-lg md:text-2xl font-cinzel text-white font-light tracking-wide">Sacred Digital Ashram</span>
            <span className="text-2xl md:text-3xl animate-sacred-glow">🪷</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-cinzel font-bold leading-tight">
            <span className="text-yellow-300 animate-divine-pulse drop-shadow-lg">Divine</span>
            <span className="text-blue-300 animate-ethereal-float drop-shadow-lg">Flow</span>
          </h1>
          
          <p className="text-white/90 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed backdrop-blur-sm bg-black/10 rounded-2xl p-6 border border-white/10">
            Where ancient wisdom meets modern technology. Choose your sacred path to experience 
            seamless temple management and spiritual guidance.
          </p>
        </div>

        {/* Dashboard Selection Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto w-full px-4">
          {/* Authority Dashboard Card */}
          <Link href="/authority" className="group">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-900/80 via-red-800/70 to-orange-900/80 backdrop-blur-md border border-red-500/30 shadow-2xl hover:shadow-red-500/25 transition-all duration-500 hover:scale-105 hover:border-red-400/50 cursor-pointer min-h-[400px] lg:min-h-[350px]">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-orange-500/10 group-hover:from-red-400/20 group-hover:to-orange-400/20 transition-all duration-500" />
              
              <div className="relative p-8 lg:p-10 space-y-6 text-center h-full flex flex-col justify-center">
                <div className="flex justify-center">
                  <div className="p-6 lg:p-8 rounded-full bg-red-500/20 border border-red-400/30 group-hover:bg-red-400/30 group-hover:border-red-300/50 transition-all duration-300">
                    <Shield className="w-16 h-16 lg:w-20 lg:h-20 text-red-200 group-hover:text-red-100 transition-colors duration-300" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-3xl lg:text-4xl font-heading font-bold text-white group-hover:text-red-100 transition-colors duration-300">
                    Authority Dashboard
                  </h2>
                  <p className="text-red-100/80 text-lg lg:text-xl leading-relaxed group-hover:text-red-50/90 transition-colors duration-300">
                    Complete temple operations management, security monitoring, and administrative control center.
                  </p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-3 pt-4">
                  <span className="px-4 py-2 bg-red-500/20 text-red-200 text-sm lg:text-base rounded-full border border-red-400/30">
                    🛡️ Security
                  </span>
                  <span className="px-4 py-2 bg-red-500/20 text-red-200 text-sm lg:text-base rounded-full border border-red-400/30">
                    📊 Analytics
                  </span>
                  <span className="px-4 py-2 bg-red-500/20 text-red-200 text-sm lg:text-base rounded-full border border-red-400/30">
                    🚨 Alerts
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Pilgrim Dashboard Card */}
          <Link href="/pilgrim" className="group">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900/80 via-teal-800/70 to-green-900/80 backdrop-blur-md border border-blue-500/30 shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 hover:scale-105 hover:border-blue-400/50 cursor-pointer min-h-[400px] lg:min-h-[350px]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-green-500/10 group-hover:from-blue-400/20 group-hover:to-green-400/20 transition-all duration-500" />
              
              <div className="relative p-8 lg:p-10 space-y-6 text-center h-full flex flex-col justify-center">
                <div className="flex justify-center">
                  <div className="p-6 lg:p-8 rounded-full bg-blue-500/20 border border-blue-400/30 group-hover:bg-blue-400/30 group-hover:border-blue-300/50 transition-all duration-300">
                    <Users className="w-16 h-16 lg:w-20 lg:h-20 text-blue-200 group-hover:text-blue-100 transition-colors duration-300" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-3xl lg:text-4xl font-heading font-bold text-white group-hover:text-blue-100 transition-colors duration-300">
                    Pilgrim Dashboard
                  </h2>
                  <p className="text-blue-100/80 text-lg lg:text-xl leading-relaxed group-hover:text-blue-50/90 transition-colors duration-300">
                    Sacred services portal for darshan booking, queue management, and spiritual guidance.
                  </p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-3 pt-4">
                  <span className="px-4 py-2 bg-blue-500/20 text-blue-200 text-sm lg:text-base rounded-full border border-blue-400/30">
                    🎫 Booking
                  </span>
                  <span className="px-4 py-2 bg-blue-500/20 text-blue-200 text-sm lg:text-base rounded-full border border-blue-400/30">
                    🕉️ Spiritual
                  </span>
                  <span className="px-4 py-2 bg-blue-500/20 text-blue-200 text-sm lg:text-base rounded-full border border-blue-400/30">
                    📱 Services
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Features Highlight */}
        <div className="text-center space-y-4 max-w-4xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 text-white/70">
            <div className="flex items-center space-x-2">
              <span className="text-xl md:text-2xl">✨</span>
              <span className="text-base md:text-lg">Guided by tradition</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xl md:text-2xl">🔮</span>
              <span className="text-base md:text-lg">Powered by AI</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xl md:text-2xl">🙏</span>
              <span className="text-base md:text-lg">Serving devotion</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
