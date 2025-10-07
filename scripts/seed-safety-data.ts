import * as admin from 'firebase-admin';
import { Barricade, MedicalStation } from '../src/types/safety';

// Initialize Firebase Admin (use your service account)
admin.initializeApp();
const db = admin.firestore();

const dummyBarricades: Barricade[] = [
  {
    id: 'BAR001',
    location: { lat: 20.888855, lng: 70.408179 },
    status: 'open',
    crowdDensity: 30,
    lastUpdated: new Date().toISOString(),
    isManualOverride: false
  },
  {
    id: 'BAR002',
    location: { lat: 20.889012, lng: 70.408356 },
    status: 'caution',
    crowdDensity: 65,
    lastUpdated: new Date().toISOString(),
    isManualOverride: false
  },
  {
    id: 'BAR003',
    location: { lat: 20.888723, lng: 70.408567 },
    status: 'closed',
    crowdDensity: 90,
    lastUpdated: new Date().toISOString(),
    isManualOverride: true
  }
];

const dummyMedicalStations: MedicalStation[] = [
  {
    id: 'MED001',
    name: 'Main Medical Center',
    type: 'medicalCenter',
    location: { lat: 20.888934, lng: 70.408245 },
    status: 'available',
    capacity: 50,
    currentPatients: 12
  },
  {
    id: 'MED002',
    name: 'First Aid Station 1',
    type: 'firstAid',
    location: { lat: 20.889156, lng: 70.408432 },
    status: 'available',
    capacity: 10,
    currentPatients: 3
  },
  {
    id: 'MED003',
    name: 'Emergency Response Unit',
    type: 'ambulance',
    location: { lat: 20.888789, lng: 70.408654 },
    status: 'busy',
    capacity: 2,
    currentPatients: 2
  }
];

async function seedDummyData() {
  try {
    // Seed barricades
    const barricadeBatch = db.batch();
    dummyBarricades.forEach(barricade => {
      const ref = db.collection('barricades').doc(barricade.id);
      barricadeBatch.set(ref, barricade);
    });
    await barricadeBatch.commit();

    // Seed medical stations
    const medicalBatch = db.batch();
    dummyMedicalStations.forEach(station => {
      const ref = db.collection('medical_stations').doc(station.id);
      medicalBatch.set(ref, station);
    });
    await medicalBatch.commit();

    console.log('Successfully seeded dummy safety data');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding dummy data:', error);
    process.exit(1);
  }
}

seedDummyData();