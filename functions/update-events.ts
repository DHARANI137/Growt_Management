import * as admin from 'firebase-admin';
import { Timestamp } from 'firebase-admin/firestore';

// Initialize Firebase Admin if not already initialized
if (!admin.apps.length) {
  admin.initializeApp();
}

const db = admin.firestore();

interface TempleEvent {
  title: string;
  date: string;
  year: number;
}

const newEvents: TempleEvent[] = [
  // 2025 Events
  { title: "Yog Divas", date: "2025-06-21", year: 2025 },
  { title: "Ganga Dussehra", date: "2025-06-05", year: 2025 },
  { title: "Somnath Sthapnadin", date: "2025-05-11", year: 2025 },
  { title: "Parshuramji Janmotsav", date: "2025-04-29", year: 2025 },
  { title: "Ram Janmotsav", date: "2025-04-06", year: 2025 },
  { title: "Golokdham Utsav", date: "2025-03-30", year: 2025 },
  { title: "Vaidik Holika Dahan", date: "2025-03-13", year: 2025 },
  { title: "Mahashivratri", date: "2025-02-26", year: 2025 },
  { title: "Republic Day", date: "2025-01-26", year: 2025 },
  { title: "Makar Sankranti", date: "2025-01-14", year: 2025 },

  // 2024 Events
  { title: "Geeta Jayanti", date: "2024-12-11", year: 2024 },
  { title: "Kartik Purnima", date: "2024-11-15", year: 2024 },
  { title: "Vijayadashami", date: "2024-10-12", year: 2024 },
  { title: "Krishna Janmastami", date: "2024-08-26", year: 2024 },
  { title: "Yog Divas", date: "2024-06-21", year: 2024 },
  { title: "Somnath Sthapnadin", date: "2024-05-11", year: 2024 },
  { title: "Parshuramji Janmotsav", date: "2024-05-10", year: 2024 },
  { title: "Ram Janmotsav", date: "2024-04-17", year: 2024 },
  { title: "Vaidik Holika Dahan", date: "2024-03-24", year: 2024 },

  // 2022 Events
  { title: "Shravan Prarambh", date: "2022-07-29", year: 2022 },
  { title: "Yog Divas", date: "2022-06-21", year: 2022 },
  { title: "Akshay Kumar Visited Somnath Temple", date: "2022-05-31", year: 2022 },
  { title: "Somnath Sthapnadin", date: "2022-05-11", year: 2022 },
  { title: "Sanskrit Sambhasan Varg", date: "2022-05-02", year: 2022 },
  { title: "Ram Janmotsav", date: "2022-04-10", year: 2022 }
];

async function updateEvents() {
  try {
    // Get a reference to the events collection
    const eventsRef = db.collection('events');
    
    // Start a batch operation
    const batch = db.batch();

    // First, delete all existing documents in the events collection
    const existingEvents = await eventsRef.get();
    existingEvents.docs.forEach(doc => {
      batch.delete(doc.ref);
    });

    // Then add all new events
    newEvents.forEach(event => {
      const docRef = eventsRef.doc(); // Auto-generate document ID
      batch.set(docRef, event);
    });

    // Commit the batch operation
    await batch.commit();
    
    console.log('Successfully updated events collection with new data');
  } catch (error) {
    console.error('Error updating events:', error);
    throw error;
  }
}

// Execute the update
updateEvents()
  .then(() => {
    console.log('Update completed successfully');
    process.exit(0);
  })
  .catch(error => {
    console.error('Update failed:', error);
    process.exit(1);
  });