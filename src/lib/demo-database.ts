// Demo Database Service - Simulates real database operations
// In a real application, replace with your preferred database (Firebase, Supabase, etc.)

export interface User {
  id: string;
  email: string;
  role: 'authority' | 'pilgrim';
  name: string;
  avatar?: string;
}

export interface Alert {
  id: string;
  type: 'Medical' | 'Emergency' | 'Security' | 'Traffic';
  message: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'resolved' | 'pending';
  location?: { lat: number; lng: number };
}

export interface HeatPoint {
  id: string;
  templeId: string;
  lat: number;
  lng: number;
  intensity: number;
  timestamp: string;
}

export interface Ticket {
  id: string;
  userId: string;
  type: 'dharshan' | 'general' | 'vip' | 'special';
  slot: string;
  date: string;
  count: number;
  qrCode: string;
  status: 'booked' | 'confirmed' | 'used' | 'cancelled';
  amount: number;
}

export interface SOSRequest {
  id: string;
  userId: string;
  lat: number;
  lng: number;
  message: string;
  timestamp: string;
  status: 'pending' | 'responded' | 'resolved';
  emergencyType: 'medical' | 'security' | 'lost' | 'other';
}

export interface PredictionData {
  id: string;
  timeSlot: string;
  predictedCount: number;
  confidence: number;
  timestamp: string;
  factors: string[];
}

export interface LostItem {
  id: string;
  name: string;
  description: string;
  category: 'electronics' | 'jewelry' | 'clothing' | 'documents' | 'religious' | 'other';
  foundLocation: string;
  foundDate: string;
  status: 'reported' | 'claimed' | 'returned';
  reportedBy: string;
  image?: string;
}

export interface TempleEvent {
  id: string;
  title: string;
  date: string;
  year: number;
  created_at: string;
  updated_at: string;
}

class DemoDatabase {
  private data = {
    users: [
      { 
        id: 'auth_001', 
        email: 'admin@divineflow.com', 
        role: 'authority' as const, 
        name: 'Temple Administrator',
        avatar: 'https://picsum.photos/seed/admin/100/100'
      },
      { 
        id: 'pilgrim_001', 
        email: 'devotee@example.com', 
        role: 'pilgrim' as const, 
        name: 'Dedicated Devotee',
        avatar: 'https://picsum.photos/seed/devotee/100/100'
      },
    ] as User[],
    
    alerts: [
      {
        id: 'alert_001',
        type: 'Medical' as const,
        message: 'Medical assistance required near Main Gate - Elderly person feeling dizzy',
        timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
        severity: 'high' as const,
        status: 'active' as const,
        location: { lat: 20.8880, lng: 70.4012 }
      },
      {
        id: 'alert_002',
        type: 'Emergency' as const,
        message: 'Unattended bag found near main sanctum - Security team dispatched',
        timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        severity: 'critical' as const,
        status: 'pending' as const,
        location: { lat: 20.8878, lng: 70.4015 }
      },
      {
        id: 'alert_003',
        type: 'Traffic' as const,
        message: 'Heavy congestion detected at South Entrance - Alternate routes recommended',
        timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        severity: 'medium' as const,
        status: 'active' as const,
        location: { lat: 20.8875, lng: 70.4020 }
      }
    ] as Alert[],
    
    tickets: [
      {
        id: 'TKT001',
        userId: 'pilgrim_001',
        type: 'dharshan' as const,
        slot: '10:00 AM',
        date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        count: 2,
        qrCode: 'DF-TKT001-PIL001',
        status: 'booked' as const,
        amount: 100
      }
    ] as Ticket[],
    
    sosRequests: [
      {
        id: 'SOS001',
        userId: 'pilgrim_001',
        lat: 20.8880,
        lng: 70.4012,
        message: 'Lost child - 5 year old boy in red shirt',
        timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
        status: 'pending' as const,
        emergencyType: 'lost' as const
      }
    ] as SOSRequest[],
    
    predictions: [
      {
        id: 'PRED001',
        timeSlot: '09:00-10:00',
        predictedCount: 750,
        confidence: 0.85,
        timestamp: new Date().toISOString(),
        factors: ['Weather: Sunny', 'Festival: None', 'Day: Weekday']
      },
      {
        id: 'PRED002',
        timeSlot: '10:00-11:00',
        predictedCount: 1200,
        confidence: 0.78,
        timestamp: new Date().toISOString(),
        factors: ['Weather: Sunny', 'Peak Hours', 'Day: Weekday']
      }
    ] as PredictionData[],
    
    lostItems: [
      {
        id: 'LOST001',
        name: 'Gold Chain',
        description: 'Traditional gold chain with pendant',
        category: 'jewelry' as const,
        foundLocation: 'Near Main Entrance',
        foundDate: new Date(Date.now() - 86400000).toISOString().split('T')[0],
        status: 'reported' as const,
        reportedBy: 'Security Guard Ram',
        image: 'https://picsum.photos/seed/goldchain/200/200'
      },
      {
        id: 'LOST002',
        name: 'Mobile Phone',
        description: 'Black Samsung smartphone in blue case',
        category: 'electronics' as const,
        foundLocation: 'Temple Courtyard',
        foundDate: new Date().toISOString().split('T')[0],
        status: 'reported' as const,
        reportedBy: 'Volunteer Sita'
      }
    ] as LostItem[],

    events: [
      {
        id: 'evt_1',
        title: 'Mahashivratri',
        date: '2025-02-26',
        year: 2025,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'evt_2', 
        title: 'Ram Janmotsav',
        date: '2025-04-06',
        year: 2025,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ] as TempleEvent[]
  };

  // Simulate async operations with delays
  private delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Alerts
  async getAlerts(): Promise<Alert[]> {
    await this.delay(300);
    return [...this.data.alerts].sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  async createAlert(alert: Omit<Alert, 'id' | 'timestamp'>): Promise<Alert> {
    await this.delay(500);
    const newAlert: Alert = {
      ...alert,
      id: `alert_${Date.now()}`,
      timestamp: new Date().toISOString()
    };
    this.data.alerts.unshift(newAlert);
    return newAlert;
  }

  async updateAlertStatus(id: string, status: Alert['status']): Promise<Alert | null> {
    await this.delay(300);
    const alert = this.data.alerts.find(a => a.id === id);
    if (alert) {
      alert.status = status;
    }
    return alert || null;
  }

  // Tickets
  async getTickets(userId?: string): Promise<Ticket[]> {
    await this.delay(300);
    if (userId) {
      return this.data.tickets.filter(t => t.userId === userId);
    }
    return [...this.data.tickets];
  }

  async bookTicket(ticket: Omit<Ticket, 'id' | 'qrCode' | 'status'>): Promise<Ticket> {
    await this.delay(800);
    const newTicket: Ticket = {
      ...ticket,
      id: `TKT${Date.now()}`,
      qrCode: `DF-${Date.now()}-${ticket.userId.slice(-3)}`,
      status: 'booked'
    };
    this.data.tickets.push(newTicket);
    return newTicket;
  }

  // SOS Requests
  async getSosRequests(): Promise<SOSRequest[]> {
    await this.delay(300);
    return [...this.data.sosRequests].sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  async createSosRequest(sos: Omit<SOSRequest, 'id' | 'timestamp'>): Promise<SOSRequest> {
    await this.delay(500);
    const newSos: SOSRequest = {
      ...sos,
      id: `SOS${Date.now()}`,
      timestamp: new Date().toISOString()
    };
    this.data.sosRequests.unshift(newSos);
    return newSos;
  }

  // Predictions
  async getPredictions(): Promise<PredictionData[]> {
    await this.delay(300);
    return [...this.data.predictions];
  }

  // Lost Items
  async getLostItems(): Promise<LostItem[]> {
    await this.delay(300);
    return [...this.data.lostItems];
  }

  async reportLostItem(item: Omit<LostItem, 'id' | 'foundDate' | 'status'>): Promise<LostItem> {
    await this.delay(500);
    const newItem: LostItem = {
      ...item,
      id: `LOST${Date.now()}`,
      foundDate: new Date().toISOString().split('T')[0],
      status: 'reported'
    };
    this.data.lostItems.push(newItem);
    return newItem;
  }

  // Metrics
  async getCurrentMetrics() {
    await this.delay(200);
    return {
      pilgrimCount: Math.floor(Math.random() * 1000) + 3500,
      activeAlerts: this.data.alerts.filter(a => a.status === 'active').length,
      pendingSos: this.data.sosRequests.filter(s => s.status === 'pending').length,
      availableParking: Math.floor(Math.random() * 100) + 150,
      timestamp: new Date().toISOString()
    };
  }
}

export const demoDb = new DemoDatabase();