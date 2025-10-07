import * as admin from 'firebase-admin';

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

async function updateEventsCollection(): Promise<{ success: boolean; message: string; eventsCount: number }> {
  try {
    console.log('🔄 Starting Firestore events collection update...');
    
    // Get a reference to the events collection
    const eventsRef = db.collection('events');
    
    // Start a batch operation for atomic updates
    const batch = db.batch();

    console.log('🗑️  Deleting all existing event documents...');
    
    // First, delete all existing documents in the events collection
    const existingEvents = await eventsRef.get();
    let deletedCount = 0;
    
    existingEvents.docs.forEach(doc => {
      batch.delete(doc.ref);
      deletedCount++;
    });

    console.log(`✅ Prepared to delete ${deletedCount} existing event documents`);

    console.log('📝 Adding new event documents...');
    
    // Then add all new events
    newEvents.forEach((event, index) => {
      const docRef = eventsRef.doc(); // Auto-generate document ID
      batch.set(docRef, {
        ...event,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
    });

    console.log(`✅ Prepared to add ${newEvents.length} new event documents`);

    // Commit the batch operation atomically
    await batch.commit();
    
    console.log('✅ Successfully committed batch operation to Firestore');

    // Verification: Check that the events were added correctly
    const verificationSnapshot = await eventsRef.get();
    const actualCount = verificationSnapshot.size;
    
    if (actualCount === newEvents.length) {
      console.log(`✅ VERIFICATION PASSED: ${actualCount} events in collection match expected ${newEvents.length}`);
      
      // Log sample of events for verification
      console.log('📋 Sample events added:');
      verificationSnapshot.docs.slice(0, 3).forEach(doc => {
        const data = doc.data();
        console.log(`   - ${data.title} (${data.date})`);
      });
      
      return {
        success: true,
        message: `Successfully updated events collection. Deleted ${deletedCount} old events and added ${actualCount} new events.`,
        eventsCount: actualCount
      };
    } else {
      throw new Error(`Verification failed: Expected ${newEvents.length} events, but found ${actualCount}`);
    }
    
  } catch (error) {
    console.error('❌ Error updating events collection:', error);
    return {
      success: false,
      message: `Failed to update events: ${error instanceof Error ? error.message : 'Unknown error'}`,
      eventsCount: 0
    };
  }
}

// Execute the update if run directly
if (require.main === module) {
  updateEventsCollection()
    .then((result) => {
      if (result.success) {
        console.log('🎉 Update completed successfully!');
        console.log(`📊 Final result: ${result.message}`);
        process.exit(0);
      } else {
        console.error('💥 Update failed!');
        console.error(`📊 Error details: ${result.message}`);
        process.exit(1);
      }
    })
    .catch(error => {
      console.error('💥 Unexpected error during update:', error);
      process.exit(1);
    });
}

// Export for use in API routes
export { updateEventsCollection, newEvents };