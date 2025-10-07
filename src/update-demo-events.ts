import { demoDb } from './lib/demo-database';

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
  { title: "Holi", date: "2025-03-14", year: 2025 },
  { title: "Shivaratri", date: "2025-02-26", year: 2025 },
  
  // 2024 Events
  { title: "Jalabhishek", date: "2024-07-22", year: 2024 },
  { title: "Ramayan Path", date: "2024-05-20", year: 2024 },
  { title: "Bhajans/Kirtans", date: "2024-03-25", year: 2024 },
  { title: "Satsang", date: "2024-02-18", year: 2024 },
  { title: "Gau Seva", date: "2024-01-30", year: 2024 },
  { title: "Prasadam Distribution", date: "2024-01-15", year: 2024 },
  { title: "Festivals (Navratri/Diwali/etc.)", date: "2024-10-15", year: 2024 },
  { title: "Cultural Programs", date: "2024-08-10", year: 2024 },
  { title: "Educational Seminars", date: "2024-09-05", year: 2024 },
  { title: "Health Camps", date: "2024-11-12", year: 2024 },
  { title: "Tree Plantation Drives", date: "2024-07-08", year: 2024 },
  { title: "Community Clean-Up", date: "2024-06-22", year: 2024 },
  { title: "Volunteer Training Programs", date: "2024-04-14", year: 2024 },
  { title: "Marriage Ceremonies", date: "2024-12-07", year: 2024 },
  
  // 2022 Events
  { title: "Annadanam", date: "2022-09-18", year: 2022 },
  { title: "Spiritual Retreats", date: "2022-03-12", year: 2022 },
  { title: "Youth Programs", date: "2022-11-05", year: 2022 }
];

// Function to update demo database events
export function updateDemoEvents() {
  try {
    console.log('🔄 Updating demo database events...');
    
    // Access the demo database instance
    const data = (demoDb as any).data;
    
    if (!data) {
      throw new Error('Demo database not accessible');
    }
    
    // Clear existing events and add new ones
    data.events = newEvents.map((event, index) => ({
      id: `evt_${index + 1}`,
      ...event,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }));
    
    console.log(`✅ Successfully updated ${newEvents.length} events in demo database`);
    console.log('\n📊 Events by year:');
    
    // Group and display events by year
    const eventsByYear = newEvents.reduce((acc, event) => {
      acc[event.year] = (acc[event.year] || 0) + 1;
      return acc;
    }, {} as Record<number, number>);
    
    Object.entries(eventsByYear)
      .sort(([a], [b]) => Number(b) - Number(a))
      .forEach(([year, count]) => {
        console.log(`  ${year}: ${count} events`);
      });
    
    return {
      success: true,
      eventsCount: newEvents.length,
      eventsByYear
    };
    
  } catch (error) {
    console.error('❌ Error updating demo events:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// Function to verify events update
export function verifyDemoEvents() {
  try {
    const data = (demoDb as any).data;
    
    if (!data || !data.events) {
      throw new Error('No events found in demo database');
    }
    
    console.log(`\n🔍 Verification Results:`);
    console.log(`Total events: ${data.events.length}`);
    
    // Check if we have events for each required year
    const requiredYears = [2025, 2024, 2022];
    const foundYears = [...new Set(data.events.map((e: any) => e.year))];
    
    requiredYears.forEach(year => {
      const eventsForYear = data.events.filter((e: any) => e.year === year);
      console.log(`${year}: ${eventsForYear.length} events`);
    });
    
    return {
      success: true,
      totalEvents: data.events.length,
      yearsFound: foundYears
    };
    
  } catch (error) {
    console.error('❌ Verification failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

export default updateDemoEvents;