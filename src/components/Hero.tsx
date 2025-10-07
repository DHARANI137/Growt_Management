'use client';

import { ReactNode } from 'react';

interface ButtonAction {
  text: string;
  action: () => void;
  variant: 'sacred' | 'saffron' | 'peacock' | 'maroon' | 'lotus';
}

interface HeroProps {
  title: string;
  subtitle: string;
  icon?: string;
  gradient?: 'divine' | 'peacock' | 'lotus' | 'maroon' | 'emerald';
  buttons?: ButtonAction[];
  children?: ReactNode;
  primaryAction?: {
    label: string;
    onClick: () => void;
    ariaLabel?: string;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
    ariaLabel?: string;
  };
}

export default function Hero({ 
  title, 
  subtitle,
  icon,
  gradient = 'divine',
  buttons = [],
  children, 
  primaryAction, 
  secondaryAction 
}: HeroProps) {
  const gradientClasses = {
    divine: 'bg-gradient-divine',
    peacock: 'bg-gradient-peacock', 
    lotus: 'bg-gradient-lotus',
    maroon: 'bg-gradient-maroon',
    emerald: 'bg-gradient-emerald'
  };

  const buttonClasses = {
    sacred: 'btn-sacred',
    saffron: 'btn-saffron',
    peacock: 'btn-peacock',
    maroon: 'btn-maroon',
    lotus: 'btn-lotus'
  };

  return (
    <div className={`relative overflow-hidden rounded-3xl p-8 text-white min-h-[300px] flex items-center justify-between ${gradientClasses[gradient]}`}>
      <div className="relative z-10 space-y-4 flex-1">
        <div className="flex items-center gap-4 mb-4">
          {icon && (
            <span className="text-6xl animate-float drop-shadow-2xl" aria-hidden="true">
              {icon}
            </span>
          )}
          <h1 
            className="text-4xl font-bold animate-fade-in-up" 
            aria-label={title}
          >
            {title}
          </h1>
        </div>
        <p 
          className="text-white/90 text-lg max-w-3xl" 
          id="hero-description"
          aria-describedby="hero-description"
        >
          {subtitle}
        </p>
        {(buttons.length > 0 || primaryAction || secondaryAction) && (
          <div className="flex flex-wrap gap-4 pt-4" role="group" aria-label="Hero actions">
            {buttons.map((button, index) => (
              <button 
                key={index}
                className={`${buttonClasses[button.variant]} animate-focus-pop`}
                onClick={button.action}
                aria-label={`${button.text} - Hero action`}
              >
                {button.text}
              </button>
            ))}
            {primaryAction && (
              <button 
                className="btn-sacred animate-focus-pop" 
                onClick={primaryAction.onClick}
                aria-label={primaryAction.ariaLabel || primaryAction.label}
              >
                {primaryAction.label}
              </button>
            )}
            {secondaryAction && (
              <button 
                className="btn-peacock animate-focus-pop" 
                onClick={secondaryAction.onClick}
                aria-label={secondaryAction.ariaLabel || secondaryAction.label}
              >
                {secondaryAction.label}
              </button>
            )}
          </div>
        )}
      </div>
      
      {children && (
        <div className="hidden lg:block animate-float" aria-hidden="true">
          {children}
        </div>
      )}
      
      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-in-up, 
          .animate-float,
          .animate-focus-pop {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}