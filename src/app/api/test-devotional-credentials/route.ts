import { NextRequest, NextResponse } from 'next/server';

interface TestCredentials {
  userId: string;
  apiKey: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: TestCredentials = await request.json();
    const { userId, apiKey } = body;

    // Expected credentials
    const expectedUserId = '645543';
    const expectedApiKey = 'ed713b08a0624339af30cf53af609cde30065343';

    console.log('Testing credentials:', { userId, apiKey: apiKey.substring(0, 10) + '...' });

    // Validate credentials
    const isValidUser = userId === expectedUserId;
    const isValidApiKey = apiKey === expectedApiKey;

    // Test basic Astrology API connectivity (mock)
    const testResponse = {
      credentialsValid: isValidUser && isValidApiKey,
      userIdValid: isValidUser,
      apiKeyValid: isValidApiKey,
      receivedUserId: userId,
      receivedApiKey: apiKey.substring(0, 10) + '...',
      testMantra: "🕉️ **Om Namah Shivaya**\n\n_Test mantra response with your credentials_\n\n**Status:** API connection ready",
      timestamp: new Date().toISOString()
    };

    return NextResponse.json({
      success: isValidUser && isValidApiKey,
      message: 'Devotional chatbot credentials tested successfully',
      data: testResponse
    });

  } catch (error) {
    console.error('Credential test error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to test credentials',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Devotional Chatbot Credential Test Endpoint',
    usage: 'POST with { userId: "645543", apiKey: "ed713b08a0624339af30cf53af609cde30065343" }',
    timestamp: new Date().toISOString()
  });
}