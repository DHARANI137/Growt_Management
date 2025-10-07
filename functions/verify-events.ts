import * as admin from 'firebase-admin';

// Initialize Firebase Admin if not already initialized
if (!admin.apps.length) {
  admin.initializeApp();
}

const db = admin.firestore();

async function verifyEventsUpdate() {
  try {
    console.log('🔍 Verifying events collection update...\n');
    
    // Fetch all events from Firestore
    const eventsRef = db.collection('events');
    const snapshot = await eventsRef.orderBy('date', 'desc').get();
    
    if (snapshot.empty) {
      console.log('❌ No events found in the collection!');
      return;
    }

    console.log(`✅ Found ${snapshot.size} events in the collection\n`);

    // Group events by year for better display
    const eventsByYear: { [year: number]: any[] } = {};
    
    snapshot.docs.forEach(doc => {
      const event = doc.data();
      const year = event.year;
      
      if (!eventsByYear[year]) {
        eventsByYear[year] = [];
      }
      
      eventsByYear[year].push({
        id: doc.id,
        title: event.title,
        date: event.date,
        year: event.year
      });
    });

    // Display events grouped by year
    const years = Object.keys(eventsByYear).map(Number).sort((a, b) => b - a);
    
    years.forEach(year => {
      console.log(`📅 ${year} Events (${eventsByYear[year].length} events):`);
      
      eventsByYear[year]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .forEach(event => {
          console.log(`   • ${event.title} — ${event.date}`);
        });
      
      console.log('');
    });

    // Verify expected events are present
    const expectedEvents = [
      'Yog Divas',
      'Ganga Dussehra', 
      'Somnath Sthapnadin',
      'Parshuramji Janmotsav',
      'Ram Janmotsav',
      'Mahashivratri',
      'Republic Day',
      'Geeta Jayanti',
      'Krishna Janmastami',
      'Vijayadashami'
    ];

    const allEventTitles = snapshot.docs.map(doc => doc.data().title);
    const missingEvents = expectedEvents.filter(title => !allEventTitles.includes(title));
    
    if (missingEvents.length === 0) {
      console.log('✅ All expected key events are present in the collection');
    } else {
      console.log(`⚠️  Missing expected events: ${missingEvents.join(', ')}`);
    }

    // Check for years coverage
    const expectedYears = [2025, 2024, 2022];
    const actualYears = Object.keys(eventsByYear).map(Number);
    const missingYears = expectedYears.filter(year => !actualYears.includes(year));

    if (missingYears.length === 0) {
      console.log('✅ All expected years (2025, 2024, 2022) are represented');
    } else {
      console.log(`⚠️  Missing events for years: ${missingYears.join(', ')}`);
    }

    console.log('\n🎉 Verification completed!');
    console.log('\n📋 Summary:');
    console.log(`   Total Events: ${snapshot.size}`);
    console.log(`   Years Covered: ${actualYears.join(', ')}`);
    console.log(`   Latest Event: ${snapshot.docs[0]?.data().title} (${snapshot.docs[0]?.data().date})`);

    return {
      success: true,
      totalEvents: snapshot.size,
      eventsByYear,
      years: actualYears
    };

  } catch (error) {
    console.error('❌ Error during verification:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// Export for use in other modules
export { verifyEventsUpdate };

// Execute verification if run directly
if (require.main === module) {
  verifyEventsUpdate()
    .then((result) => {
      if (result && result.success) {
        console.log('\n✅ Events verification passed!');
        process.exit(0);
      } else {
        console.log('\n❌ Events verification failed!');
        process.exit(1);
      }
    })
    .catch(error => {
      console.error('💥 Unexpected error during verification:', error);
      process.exit(1);
    });
}