# DivineFlow - Complete Temple Management System

A comprehensive, modern temple management system built with Next.js 15, featuring AI-powered analytics, real-time crowd monitoring, multilingual voice chatbot, and spiritual-themed UI design with glassmorphism effects.

![DivineFlow Dashboard](https://picsum.photos/seed/divineflow/800/400)

## 🌟 Enhanced Features

### ✨ Latest Additions
- **Divine Assistant**: Multilingual AI chatbot with voice interaction (English, Hindi, Gujarati, Tamil)
- **Modern Spiritual UI**: Glassmorphism effects with sacred golden color palette
- **Complete Demo Database**: Comprehensive data service for all features
- **Voice Navigation**: Hands-free interaction and accessibility
- **Real-time Translation**: Seamless multilingual communication

### Authority Portal
- **Real-time Dashboard** - Live heatmaps and traffic monitoring
- **Crowd Analytics** - AI-powered predictions and occupancy tracking
- **Alert System** - Medical, security, and emergency notifications
- **Parking Management** - Visual slot monitoring with real-time updates
- **Event Coordination** - Schedule and manage temple events
- **Lost & Found** - Track and manage lost items
- **Waste Management** - Monitor cleanliness and waste collection

### Pilgrim Services
- **Divine Assistant** - Multilingual AI chatbot with voice interaction
- **Digital Tickets** - Online darshan and event booking with smart recommendations
- **Queue Management** - Real-time wait times and digital queues
- **Navigation** - Interactive maps and route optimization
- **Emergency SOS** - One-click emergency assistance
- **Lost & Found** - Report and search for lost items
- **Accessibility** - Enhanced accessibility features

### Technical Features
- **Modern UI/UX** - Glassmorphism design with sacred golden theme
- **Multilingual AI** - Voice-enabled chatbot in 4 Indian languages
- **Complete Backend** - FastAPI service with OpenAI and Google Cloud integration
- **Demo Database** - Comprehensive mock data service for all features
- **Responsive Design** - Works on all devices with accessibility
- **AI Integration** - Google GenKit for predictive analytics
- **Real-time Updates** - Live data synchronization
- **Progressive Web App** - Mobile-first experience
- **Accessibility** - WCAG compliant with screen reader support

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/divineflow.git
cd divineflow
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Set up environment variables**
```bash
# Copy the example environment file
cp .env.example .env.local

# Edit .env.local with your configuration
# You can start with demo data - most features will work without external APIs
```

4. **Start development server**
```bash
npm run dev
# or
yarn dev
```

5. **Open your browser**
```
http://localhost:9002
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file with the following variables:

```bash
# Firebase Configuration (Optional - for production)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id

# Google AI Configuration (Optional - for AI features)
GOOGLE_GENAI_API_KEY=your_google_genai_api_key

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:9002
NEXT_PUBLIC_APP_NAME=DivineFlow
```

**Note:** The app includes a demo database that works without any external services. You can start using it immediately!

## 📱 Usage Guide

### Getting Started

1. **Open the application** in your browser
2. **Choose your role:**
   - **Authority Portal** - For temple administrators
   - **Pilgrim Services** - For visitors and devotees

### Authority Dashboard

1. **Dashboard Tab** - View live heatmaps and traffic
2. **Counts Tab** - Monitor pilgrim counts and predictions
3. **Parking Tab** - Manage parking slots in real-time
4. **Alerts Tab** - Handle emergency and security alerts
5. **Events Tab** - Schedule and manage events
6. **Lost & Found** - Track lost items
7. **AI Tools** - Access predictive analytics

### Pilgrim Interface

1. **Dashboard** - Overview of services and status
2. **Book Tickets** - Digital darshan reservations
3. **Queue Management** - Real-time queue status
4. **Navigation** - Maps and route guidance
5. **Emergency SOS** - Quick access to help
6. **Lost & Found** - Report or find lost items

## 🛠️ Development

### Project Structure

```
src/
├── app/                # Next.js app router
│   ├── globals.css    # Global styles and theme
│   ├── layout.tsx     # Root layout
│   └── page.tsx       # Main application
├── components/         # React components
│   ├── ui/            # Shadcn/ui components
│   ├── header.tsx     # Application header
│   └── ...            # Feature components
├── lib/               # Utility functions and services
│   ├── demo-database.ts  # Demo data service
│   ├── utils.ts       # Utility functions
│   └── ...            # Other utilities
├── hooks/             # Custom React hooks
└── types/             # TypeScript type definitions
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript check

### AI Features Setup

To enable AI-powered features:

1. **Get Google AI API Key**
   - Visit [Google AI Studio](https://aistudio.google.com/)
   - Create an API key
   - Add to `.env.local` as `GOOGLE_GENAI_API_KEY`

2. **Start AI Development Server**
```bash
npm run genkit:dev
```

## 🎨 Customization

### Theme Colors

The app uses a spiritual-themed color palette. Edit `src/app/globals.css` to customize:

```css
:root {
  --primary: 23 84% 60%; /* Sacred Saffron */
  --accent: 196 75% 55%; /* Sacred Blue */
  /* ... other colors */
}
```

### Components

All components are built with:
- **Tailwind CSS** for styling
- **Radix UI** for accessibility
- **Shadcn/ui** for base components
- **Lucide React** for icons

### Add New Features

1. Create component in `src/components/`
2. Add route if needed in `src/app/`
3. Update navigation in relevant dashboard
4. Add data types to `src/lib/demo-database.ts`

## 🔄 Data Management

### Demo Database

The app includes a comprehensive demo database (`src/lib/demo-database.ts`) with:
- User management
- Alert system
- Ticket booking
- SOS requests
- Predictions
- Lost items

### Real Database Integration

To integrate with a real database:

1. **Choose your database** (Firebase, Supabase, MongoDB, etc.)
2. **Replace demo service** in `src/lib/demo-database.ts`
3. **Update components** to use real data
4. **Add authentication** if needed

## 📊 Analytics & Monitoring

The app includes mock AI analytics. For production:

1. **Integrate real AI services**
2. **Set up monitoring** (Vercel Analytics, Google Analytics)
3. **Add error tracking** (Sentry, LogRocket)
4. **Configure alerts** for system monitoring

## 🔒 Security Features

- **Emergency SOS** with confirmation dialogs
- **Real-time alerts** for security incidents
- **Access control** ready for authentication
- **Data validation** on all forms
- **HTTPS ready** for production deployment

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
2. **Connect to Vercel**
3. **Set environment variables**
4. **Deploy automatically**

### Manual Deployment

```bash
# Build the application
npm run build

# Start production server
npm run start
```

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📚 API Reference

### Demo Database Methods

```typescript
// Alerts
demoDb.getAlerts()                    // Get all alerts
demoDb.createAlert(alert)             // Create new alert
demoDb.updateAlertStatus(id, status)  // Update alert status

// Tickets
demoDb.getTickets(userId?)            // Get tickets
demoDb.bookTicket(ticket)             // Book new ticket

// SOS
demoDb.getSosRequests()               // Get SOS requests
demoDb.createSosRequest(sos)          // Create SOS request

// Metrics
demoDb.getCurrentMetrics()            // Get current metrics
```

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit changes** (`git commit -m 'Add amazing feature'`)
4. **Push to branch** (`git push origin feature/amazing-feature`)
5. **Open Pull Request**

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Shadcn/ui** for beautiful components
- **Radix UI** for accessibility
- **Tailwind CSS** for styling
- **Lucide** for icons
- **Google GenKit** for AI features
- **Vercel** for hosting platform

## 📞 Support

- **Documentation:** [GitHub Wiki](https://github.com/your-username/divineflow/wiki)
- **Issues:** [GitHub Issues](https://github.com/your-username/divineflow/issues)
- **Discussions:** [GitHub Discussions](https://github.com/your-username/divineflow/discussions)

---

**Made with 🧡 for the spiritual community**

*Bringing technology and devotion together in perfect harmony*
