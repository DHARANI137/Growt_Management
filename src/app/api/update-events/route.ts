import { NextRequest, NextResponse } from 'next/server';
import * as admin from 'firebase-admin';

// Initialize Firebase Admin if not already initialized
if (!admin.apps.length) {
  admin.initializeApp({
    // Add your Firebase Admin configuration here if needed
    // credential: admin.credential.cert(serviceAccount),
    // projectId: 'your-project-id'
  });
}

const db = admin.firestore();

interface TempleEvent {
  title: string;
  date: string; // ISO format YYYY-MM-DD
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

async function updateEventsCollection() {
  const eventsRef = db.collection('events');
  const batch = db.batch();

  // Delete all existing documents
  const existingEvents = await eventsRef.get();
  existingEvents.docs.forEach(doc => {
    batch.delete(doc.ref);
  });

  // Add all new events
  newEvents.forEach(event => {
    const docRef = eventsRef.doc();
    batch.set(docRef, {
      ...event,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
  });

  await batch.commit();

  // Verify the update
  const verification = await eventsRef.get();
  return {
    deleted: existingEvents.size,
    added: newEvents.length,
    current: verification.size,
    success: verification.size === newEvents.length
  };
}

export async function POST(request: NextRequest) {
  try {
    // Optional: Add authentication check here
    // const authHeader = request.headers.get('authorization');
    // if (!authHeader || !validateToken(authHeader)) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    // }

    console.log('🔄 Starting events collection update via API...');
    
    const result = await updateEventsCollection();

    if (result.success) {
      console.log('✅ Events collection updated successfully via API');
      
      return NextResponse.json({
        success: true,
        message: `Successfully updated events collection. Deleted ${result.deleted} old events and added ${result.added} new events.`,
        data: {
          deletedCount: result.deleted,
          addedCount: result.added,
          currentCount: result.current,
          events: newEvents
        }
      }, { status: 200 });
    } else {
      throw new Error('Verification failed after update');
    }

  } catch (error) {
    console.error('❌ API Error updating events:', error);
    
    return NextResponse.json({
      success: false,
      message: `Failed to update events: ${error instanceof Error ? error.message : 'Unknown error'}`,
      error: process.env.NODE_ENV === 'development' ? error : undefined
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    // Fetch current events from Firestore for verification
    const eventsRef = db.collection('events');
    const snapshot = await eventsRef.orderBy('date', 'desc').get();
    
    const currentEvents = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return NextResponse.json({
      success: true,
      message: 'Events retrieved successfully',
      data: {
        count: currentEvents.length,
        events: currentEvents
      }
    });

  } catch (error) {
    console.error('❌ API Error fetching events:', error);
    
    return NextResponse.json({
      success: false,
      message: `Failed to fetch events: ${error instanceof Error ? error.message : 'Unknown error'}`,
      error: process.env.NODE_ENV === 'development' ? error : undefined
    }, { status: 500 });
  }
}