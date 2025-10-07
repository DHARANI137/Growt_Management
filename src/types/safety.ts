export interface PanicAlert {
  id?: string;
  userId: string;
  timestamp: string;
  location: {
    lat: number;
    lng: number;
  };
  description?: string;
  status: 'active' | 'assigned' | 'resolved';
  priority: 'high' | 'medium' | 'low';
}

export interface Barricade {
  id: string;
  location: {
    lat: number;
    lng: number;
  };
  status: 'open' | 'caution' | 'closed';
  crowdDensity: number;
  lastUpdated: string;
  isManualOverride: boolean;
}

export interface ResponderAssignment {
  id?: string;
  alertId: string;
  responderId: string;
  responderType: 'medical' | 'fire' | 'security';
  status: 'assigned' | 'en-route' | 'arrived' | 'completed';
  assignedAt: string;
  eta: number; // in minutes
  location: {
    lat: number;
    lng: number;
  };
}

export interface MedicalStation {
  id: string;
  name: string;
  type: 'firstAid' | 'medicalCenter' | 'ambulance';
  location: {
    lat: number;
    lng: number;
  };
  status: 'available' | 'busy';
  capacity: number;
  currentPatients: number;
}