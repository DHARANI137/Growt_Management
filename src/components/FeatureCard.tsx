'use client';

import { useState, KeyboardEvent } from 'react';
import React from 'react';

interface FeatureCardProps {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  details?: string;
  gradient?: 'divine' | 'peacock' | 'lotus' | 'maroon' | 'emerald';
  onClick?: () => void;
  className?: string;
}

export default function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  details, 
  gradient = "divine",
  onClick,
  className = ""
}: FeatureCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const gradientClasses = {
    divine: 'bg-gradient-divine',
    peacock: 'bg-gradient-peacock', 
    lotus: 'bg-gradient-lotus',
    maroon: 'bg-gradient-maroon',
    emerald: 'bg-gradient-emerald'
  };

  const buttonClasses = {
    divine: 'btn-saffron',
    peacock: 'btn-peacock',
    lotus: 'btn-lotus', 
    maroon: 'btn-maroon',
    emerald: 'btn-sacred'
  };

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
    if (onClick) onClick();
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleToggle();
    }
  };

  const cardId = `card-details-${title.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <div className={`group relative overflow-hidden rounded-2xl ${gradientClasses[gradient]} p-1 interactive-card ${className}`}>
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 h-full border border-white/20">
        <button
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded-lg"
          aria-expanded={isExpanded}
          aria-controls={cardId}
          aria-describedby={`${cardId}-description`}
          tabIndex={0}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/20 rounded-xl micro-shimmer">
              <Icon className="h-6 w-6 text-white" aria-hidden={true} />
            </div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
          </div>
          
          <p 
            id={`${cardId}-description`}
            className="text-white/90 leading-relaxed mb-4"
          >
            {description}
          </p>
          
          <div 
            id={cardId}
            className={`transition-all duration-300 overflow-hidden ${
              isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
            aria-live="polite"
            role="region"
            aria-label={`Additional details for ${title}`}
          >
            <div className="pt-4 border-t border-white/20 text-white/80">
              {details || "Experience enhanced functionality with advanced features and seamless integration designed for optimal user experience."}
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4">
            <span className="text-sm text-white/70">
              {isExpanded ? 'Show Less' : 'Show More'}
            </span>
            <span 
              className={`transform transition-transform duration-300 text-white/70 ${
                isExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            >
              ↓
            </span>
          </div>
        </button>
        
        {/* Action button */}
        <div className="mt-4 pt-4 border-t border-white/20">
          <button 
            className={`${buttonClasses[gradient]} w-full text-center`}
            onClick={onClick}
            aria-label={`Access ${title} feature`}
          >
            Access Feature
          </button>
        </div>
      </div>
    </div>
  );
}