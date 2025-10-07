# DivineFlow Project Architecture

## 📁 Project Structure

```
divineflow/
├── 📄 Configuration Files
│   ├── package.json              # Dependencies and scripts
│   ├── next.config.ts             # Next.js configuration
│   ├── tailwind.config.ts         # Tailwind CSS configuration
│   ├── tsconfig.json              # TypeScript configuration
│   ├── components.json            # Shadcn/ui configuration
│   ├── postcss.config.mjs         # PostCSS configuration
│   └── .env.example               # Environment variables template
│
├── 🚀 Setup & Deployment
│   ├── setup.sh                   # Unix/Linux setup script
│   ├── setup.bat                  # Windows setup script
│   ├── README.md                  # Complete documentation
│   └── apphosting.yaml            # Firebase App Hosting config
│
├── 📱 Source Code (src/)
│   ├── 🎨 App Router (app/)
│   │   ├── layout.tsx             # Root layout with fonts & providers
│   │   ├── page.tsx               # Main dashboard with role switching
│   │   ├── globals.css            # Global styles & theme system
│   │   ├── actions.ts             # Server actions
│   │   └── 📄 Pages
│   │       ├── lost-and-found/
│   │       │   └── page.tsx       # Lost & found dedicated page
│   │       └── queue/
│   │           └── page.tsx       # Queue management page
│   │
│   ├── 🧩 Components (components/)
│   │   ├── 🎛️ Authority Components
│   │   │   ├── header.tsx                    # Main navigation header
│   │   │   ├── authority-dashboard.tsx       # Authority control center
│   │   │   ├── alerts-panel.tsx              # Real-time alert management
│   │   │   ├── parking-panel.tsx             # Interactive parking management
│   │   │   ├── crowd-density-card.tsx        # Crowd monitoring
│   │   │   ├── heatmap-panel.tsx             # Live heatmap visualization
│   │   │   ├── traffic-map-panel.tsx         # Traffic monitoring
│   │   │   ├── automated-alerting-panel.tsx  # AI alert system
│   │   │   ├── crowd-prediction-panel.tsx    # AI crowd predictions
│   │   │   ├── events-panel.tsx              # Event management
│   │   │   ├── sos-panel.tsx                 # Emergency response
│   │   │   └── waste-management-card.tsx     # Cleanliness monitoring
│   │   │
│   │   ├── 🙏 Pilgrim Components
│   │   │   ├── pilgrim-layout.tsx            # Pilgrim sidebar layout
│   │   │   ├── pilgrim-dashboard.tsx         # Pilgrim main dashboard
│   │   │   ├── pilgrim-ticket-page.tsx       # Ticket booking interface
│   │   │   ├── pilgrim-sos-page.tsx          # Emergency assistance
│   │   │   ├── pilgrim-heatmap-page.tsx      # Crowd density for pilgrims
│   │   │   ├── pilgrim-traffic-page.tsx      # Traffic updates
│   │   │   ├── pilgrim-parking-panel.tsx     # Parking finder
│   │   │   ├── somnath-parking-dashboard.tsx # Location-specific parking
│   │   │   ├── book-parking-panel.tsx        # Parking reservation
│   │   │   ├── ticket-booking-panel.tsx      # Ticket booking form
│   │   │   └── recommendation-dialog.tsx     # Smart recommendations
│   │   │
│   │   ├── 🔧 Shared Components
│   │   │   ├── lost-and-found-panel.tsx      # Lost item management
│   │   │   ├── occupancy-chart.tsx           # Occupancy visualization
│   │   │   ├── parking-slot-card.tsx         # Individual parking slot
│   │   │   ├── pilgrim-count-card.tsx        # Live count display
│   │   │   └── route-rerouting-card.tsx      # Navigation assistance
│   │   │
│   │   └── 🎨 UI Components (ui/)
│   │       ├── accordion.tsx          # Collapsible content
│   │       ├── alert-dialog.tsx       # Modal confirmations
│   │       ├── alert.tsx              # Notification alerts
│   │       ├── avatar.tsx             # User profile images
│   │       ├── badge.tsx              # Status indicators
│   │       ├── button.tsx             # Interactive buttons
│   │       ├── calendar.tsx           # Date picker
│   │       ├── card.tsx               # Content containers
│   │       ├── carousel.tsx           # Image/content sliders
│   │       ├── chart.tsx              # Data visualization
│   │       ├── checkbox.tsx           # Form checkboxes
│   │       ├── dialog.tsx             # Modal dialogs
│   │       ├── dropdown-menu.tsx      # Context menus
│   │       ├── form.tsx               # Form components
│   │       ├── input.tsx              # Text inputs
│   │       ├── label.tsx              # Form labels
│   │       ├── progress.tsx           # Progress indicators
│   │       ├── select.tsx             # Dropdown selectors
│   │       ├── sidebar.tsx            # Navigation sidebar
│   │       ├── tabs.tsx               # Tab navigation
│   │       ├── toast.tsx              # Notification toasts
│   │       └── ... (30+ UI components)
│   │
│   ├── 📚 Libraries (lib/)
│   │   ├── demo-database.ts           # Mock database service
│   │   ├── utils.ts                   # Utility functions
│   │   ├── parking-data.ts            # Parking location data
│   │   ├── dummy-data-map.ts          # Demo data mappings
│   │   └── placeholder-images.json    # Image placeholders
│   │
│   ├── 🎣 Hooks (hooks/)
│   │   ├── use-mobile.tsx             # Mobile detection
│   │   └── use-toast.ts               # Toast notifications
│   │
│   ├── 🤖 AI Integration (ai/)
│   │   ├── genkit.ts                  # Google GenKit setup
│   │   ├── dev.ts                     # AI development server
│   │   ├── schemas.ts                 # AI data schemas
│   │   └── 🌊 Flows (flows/)
│   │       ├── index.ts                        # Flow exports
│   │       ├── automated-alerting.ts           # AI alert generation
│   │       ├── intelligent-slot-recommendation.ts # Smart parking
│   │       ├── lost-and-found-flow.ts          # Item matching AI
│   │       ├── occupancy-prediction.ts         # Crowd predictions
│   │       └── automated-alerting.ts           # Emergency detection
│   │
│   └── 🏷️ Types (types/)
│       └── global.d.ts                # Global TypeScript definitions
│
├── 📊 Data & Configuration
│   ├── dummy-data.json                # Demo application data
│   ├── firestore.rules               # Firebase security rules
│   ├── firebase.json                 # Firebase configuration
│   └── functions/                    # Cloud functions
│       ├── index.js                   # Function entry point
│       └── package.json               # Function dependencies
│
└── 🌐 Public Assets (public/)
    └── map(Somnath).jpeg             # Temple location map
```

## 🏗️ Architecture Overview

### Frontend Architecture
- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS with custom spiritual theme
- **UI Library**: Shadcn/ui + Radix UI primitives
- **State Management**: React hooks + local state
- **Icons**: Lucide React with custom spiritual elements

### Backend Architecture
- **API**: Next.js API routes + Server Actions
- **Database**: Demo service (easily replaceable with real DB)
- **AI**: Google GenKit integration
- **File Storage**: Next.js static files + external services

### Design System
- **Colors**: Spiritual palette (saffron, sacred blue, gold)
- **Typography**: Playfair Display (headlines) + PT Sans (body)
- **Components**: 40+ reusable UI components
- **Animations**: Smooth transitions + spiritual floating effects
- **Accessibility**: WCAG 2.1 AA compliant

## 🔄 Data Flow

### Authority Dashboard Flow
```
User Interaction → Component → Demo Database → UI Update
     ↓
Real-time Updates → WebSocket (future) → Live Sync
```

### Pilgrim Service Flow
```
Service Request → Form Validation → Database Action → Confirmation
     ↓
AI Recommendations → Analysis → Suggestion Display
```

### Alert Management Flow
```
Alert Trigger → Classification → Priority Assignment → Notification
     ↓
Response Action → Status Update → Resolution Tracking
```

## 🎨 Theme System

### Color Palette
- **Primary**: Sacred Saffron (#F97316) - Temple tradition
- **Accent**: Sacred Blue (#3B82F6) - Sky and water
- **Success**: Emerald (#10B981) - Nature and growth  
- **Warning**: Amber (#F59E0B) - Caution and attention
- **Error**: Red (#EF4444) - Alerts and emergencies

### Typography Scale
- **Display**: 4xl-6xl for hero sections
- **Headline**: xl-3xl for section titles  
- **Body**: sm-base for content
- **Caption**: xs-sm for metadata

### Spacing System
- **Micro**: 0.25rem - 0.5rem (1-2)
- **Small**: 0.75rem - 1rem (3-4)
- **Medium**: 1.25rem - 2rem (5-8)
- **Large**: 2.5rem - 4rem (10-16)
- **Macro**: 5rem+ (20+)

## 🚀 Performance Features

### Optimization
- **Code Splitting**: Component-level lazy loading
- **Image Optimization**: Next.js automatic optimization
- **Bundle Analysis**: Built-in webpack analysis
- **Caching**: Aggressive caching strategies

### Mobile Experience
- **Responsive Design**: Mobile-first approach
- **Touch Optimization**: Larger tap targets
- **Offline Support**: PWA ready (future)
- **Performance**: <3s load time target

## 🔒 Security Features

### Authentication Ready
- **Role-based Access**: Authority vs Pilgrim roles
- **Session Management**: JWT token ready
- **API Security**: Rate limiting ready
- **Data Validation**: Zod schema validation

### Emergency Features
- **SOS System**: One-click emergency activation
- **Alert Priority**: Critical alert handling
- **Location Services**: GPS integration ready
- **Offline Mode**: Critical features work offline

## 🧪 Testing Strategy

### Component Testing
- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: Component interaction testing
- **E2E Tests**: Playwright for full user journeys
- **Accessibility Tests**: axe-core integration

### Performance Testing
- **Lighthouse**: Automated performance audits
- **Core Web Vitals**: Real user monitoring
- **Bundle Size**: Automated bundle analysis
- **Load Testing**: Stress testing for events

## 📈 Scalability Considerations

### Database Scaling
- **Horizontal Scaling**: Multi-region support ready
- **Caching Layer**: Redis integration points
- **CDN Ready**: Static asset optimization
- **Microservices**: Service decomposition ready

### Feature Expansion
- **Plugin Architecture**: Modular feature addition
- **API Versioning**: Backward compatibility
- **Multi-tenant**: Temple chain support ready
- **Internationalization**: i18n framework ready

## 🔧 Development Workflow

### Local Development
1. **Setup**: `npm install` + environment configuration
2. **Development**: `npm run dev` for hot reloading
3. **TypeScript**: `npm run typecheck` for type safety
4. **Building**: `npm run build` for production testing

### Code Quality
- **ESLint**: Code style enforcement
- **Prettier**: Automatic formatting
- **TypeScript**: Type safety
- **Git Hooks**: Pre-commit validation

This architecture ensures DivineFlow is maintainable, scalable, and ready for production deployment while maintaining the spiritual essence and user experience focus.