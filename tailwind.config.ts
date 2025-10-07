import type {Config} from 'tailwindcss';

export default {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        sanskrit: ['Noto Sans Devanagari', 'sans-serif'],
      },
      colors: {
        // Authentic Indian Devotional Color System
        'sacred-saffron': {
          DEFAULT: 'hsl(var(--sacred-saffron))',
          light: 'hsl(var(--saffron-light))',
          dark: 'hsl(var(--saffron-dark))',
        },
        'deep-vermillion': 'hsl(var(--deep-vermillion))',
        'golden-yellow': 'hsl(var(--golden-yellow))',
        'sacred-red': 'hsl(var(--sacred-red))',
        'spiritual-orange': 'hsl(var(--spiritual-orange))',
        'tulsi-green': 'hsl(var(--tulsi-green))',
        'peacock-blue': 'hsl(var(--peacock-blue))',
        'lotus-pink': 'hsl(var(--lotus-pink))',
        'sandalwood-cream': 'hsl(var(--sandalwood-cream))',
        'copper-brown': 'hsl(var(--copper-brown))',
        'temple-gold': {
          DEFAULT: 'hsl(var(--temple-gold))',
          light: 'hsl(var(--temple-gold-light))',
          dark: 'hsl(var(--temple-gold-dark))',
        },
        // Interactive UI Colors - Vibrant Palette
        'divine-saffron': '#FF6D00',
        'divine-gold': '#FFB300', 
        'lotus-bloom': '#EC407A',
        'peacock-royal': '#00ACC1',
        'maroon-sacred': '#800020',
        'krishna-blue': '#1976D2',
        'tulsi-vibrant': '#43A047',
        'royal-amber': '#FFC107',
        'sunset-orange': '#FF5722',
        'emerald-temple': '#00796B',
        
        // Backward compatibility aliases
        'saffron': 'hsl(var(--sacred-saffron))',
        'sacred-blue': 'hsl(var(--peacock-blue))',
        'divine-teal': 'hsl(var(--tulsi-green))',
        'spiritual-purple': 'hsl(var(--deep-vermillion))',
        
        // Neutral Colors - High Contrast
        'pure-white': 'hsl(var(--pure-white))',
        'cream-white': 'hsl(var(--cream-white))',
        'light-gray': 'hsl(var(--light-gray))',
        'medium-gray': 'hsl(var(--medium-gray))',
        'dark-gray': 'hsl(var(--dark-gray))',
        'charcoal-black': 'hsl(var(--charcoal-black))',
        
        // Enhanced Vibrant Colors
        'emerald-green': 'hsl(var(--emerald-green))',
        'coral-orange': 'hsl(var(--coral-orange))',
        'royal-indigo': 'hsl(var(--royal-indigo))',
        'sunset-amber': 'hsl(var(--sunset-amber))',
        
        // Status Colors
        'success': 'hsl(var(--success-green))',
        'warning': 'hsl(var(--warning-orange))',
        'error': 'hsl(var(--error-red))',
        
        // System Colors
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      backgroundImage: {
        // Authentic Indian Devotional Gradients
        'devotional-gradient': 'var(--devotional-gradient)',
        'temple-gold-gradient': 'var(--temple-gold-gradient)',
        'sacred-peace-gradient': 'var(--sacred-peace-gradient)',
        'divine-wisdom-gradient': 'var(--divine-wisdom-gradient)',
        'spiritual-energy-gradient': 'var(--spiritual-energy-gradient)',
        'nature-harmony-gradient': 'var(--nature-harmony-gradient)',
        'temple-pillar-gradient': 'var(--temple-pillar-gradient)',
        'sacred-flame-gradient': 'var(--sacred-flame-gradient)',
        'divine-lotus-gradient': 'var(--divine-lotus-gradient)',
        'temple-dome-gradient': 'var(--temple-dome-gradient)',
        
        // Interactive UI Gradients - Vibrant
        'gradient-divine': 'linear-gradient(135deg, #FFB300 0%, #FF6D00 50%, #FFC107 100%)',
        'gradient-peacock': 'linear-gradient(135deg, #00ACC1 0%, #1976D2 50%, #7B1FA2 100%)',
        'gradient-lotus': 'linear-gradient(135deg, #EC407A 0%, #AB47BC 50%, #FF6D00 100%)',
        'gradient-maroon': 'linear-gradient(135deg, #800020 0%, #A52A2A 50%, #D32F2F 100%)',
        'gradient-emerald': 'linear-gradient(135deg, #43A047 0%, #00796B 50%, #1976D2 100%)',
        
        // Backward compatibility
        'gradient-primary': 'var(--devotional-gradient)',
        'gradient-secondary': 'var(--divine-wisdom-gradient)',
        'gradient-accent': 'var(--sacred-peace-gradient)',
        'gradient-sunset': 'var(--spiritual-energy-gradient)',
        'gradient-ocean': 'var(--nature-harmony-gradient)',
        'gradient-royal': 'var(--temple-dome-gradient)',
      },
      boxShadow: {
        'divine': 'var(--shadow-divine)',
        'ethereal': 'var(--shadow-ethereal)',
        'sacred': 'var(--shadow-sacred)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'divine-pulse': {
          '0%, 100%': {
            boxShadow: 'var(--shadow-md)',
            transform: 'scale(1)',
          },
          '50%': {
            boxShadow: 'var(--glow-divine)',
            transform: 'scale(1.02)',
          },
        },
        'ethereal-float': {
          '0%, 100%': {
            transform: 'translateY(0px) rotateY(0deg)',
          },
          '33%': {
            transform: 'translateY(-10px) rotateY(2deg)',
          },
          '66%': {
            transform: 'translateY(5px) rotateY(-1deg)',
          },
        },
        'sacred-glow': {
          '0%, 100%': {
            boxShadow: 'var(--shadow-lg)',
          },
          '50%': {
            boxShadow: 'var(--glow-sacred)',
          },
        },
        'blessed-entrance': {
          '0%': {
            opacity: '0',
            transform: 'translateY(40px) scale(0.9) rotateX(10deg)',
            filter: 'blur(10px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0) scale(1) rotateX(0deg)',
            filter: 'blur(0)',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'divine-pulse': 'divine-pulse 3s ease-in-out infinite',
        'ethereal-float': 'ethereal-float 8s ease-in-out infinite',
        'sacred-glow': 'sacred-glow 4s ease-in-out infinite',
        'blessed-entrance': 'blessed-entrance 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} as Config;
