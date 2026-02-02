import { NextRequest, NextResponse } from 'next/server';

// Using dummy data instead of Firebase Admin SDK
// Firebase Admin should only be used in Node.js backend services, not in Next.js routes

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

export async function POST(request: NextRequest) {
  try {
    console.log('🔄 Events endpoint called (demo mode with dummy data)');
    
    return NextResponse.json({
      success: true,
      message: `Demo mode: ${newEvents.length} events available.`,
      data: {
        addedCount: newEvents.length,
        currentCount: newEvents.length,
        events: newEvents
      }
    }, { status: 200 });

  } catch (error) {
    console.error('❌ API Error:', error);
    
    return NextResponse.json({
      success: false,
      message: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({
      success: true,
      message: 'Events retrieved (demo data)',
      data: {
        count: newEvents.length,
        events: newEvents
      }
    });

  } catch (error) {
    console.error('❌ API Error fetching events:', error);
    
    return NextResponse.json({
      success: false,
      message: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
    }, { status: 500 });
  }
}