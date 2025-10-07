'use client';

import { useEffect, useRef } from 'react';

interface BackgroundVideoProps {
  src: string;
  poster?: string;
  className?: string;
  overlay?: boolean;
  overlayOpacity?: number;
}

export default function BackgroundVideo({ 
  src, 
  poster, 
  className = "",
  overlay = true,
  overlayOpacity = 0.6
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      // Ensure video plays and handle any errors
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log('Video autoplay failed:', error);
          // Fallback: try to play on user interaction
        });
      }
    }
  }, []);

  return (
    <div className={`absolute inset-0 w-full h-full overflow-hidden ${className}`}>
      {/* Background Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster={poster}
        preload="auto"
      >
        <source src={src} type="video/webm" />
        <source src={src.replace('.webm', '.mp4')} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Overlay for content readability */}
      {overlay && (
        <div 
          className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"
          style={{ opacity: overlayOpacity }}
        />
      )}
      
      {/* Divine pattern overlay for spiritual aesthetic */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-saffron/10 to-divine-blue/15 pointer-events-none" />
    </div>
  );
}
