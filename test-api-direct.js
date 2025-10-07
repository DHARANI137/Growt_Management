#!/usr/bin/env node

// Simple API Test Script for Temple Assistant AI
// This script tests the /api/temple-chat-gemini endpoint directly

const fetch = require('node-fetch');

const API_BASE_URL = 'http://localhost:3000'; // Change to your app URL
const API_ENDPOINT = '/api/temple-chat-gemini';

// Test queries in different languages
const testQueries = [
  {
    name: 'English - Temple Timings',
    request: {
      message: 'What are the temple darshan timings today?',
      language: 'en',
      category: 'timings'
    }
  },
  {
    name: 'Hindi - Puja Information',
    request: {
      message: 'आज की पूजा का समय क्या है?',
      language: 'hi',
      category: 'rituals'
    }
  },
  {
    name: 'Gujarati - Festival Info',
    request: {
      message: 'આગામી તહેવારો કયા છે?',
      language: 'gu',
      category: 'festivals'
    }
  },
  {
    name: 'English - VIP Booking',
    request: {
      message: 'How to book VIP darshan tickets?',
      language: 'en',
      category: 'booking'
    }
  },
  {
    name: 'Complex Query',
    request: {
      message: 'I am visiting tomorrow morning with my family. What time does temple open, what facilities are available, and can we book special puja?',
      language: 'en',
      category: 'general'
    }
  }
];

async function testAPI() {
  console.log('🏛️ Temple Assistant AI - Direct API Test');
  console.log('=' * 50);
  console.log(`🌐 Testing endpoint: ${API_BASE_URL}${API_ENDPOINT}`);
  console.log('=' * 50);

  // First, test if the API is reachable
  console.log('\n📡 Testing API Health...');
  try {
    const healthResponse = await fetch(`${API_BASE_URL}${API_ENDPOINT}`, {
      method: 'GET'
    });
    
    if (healthResponse.ok) {
      const healthData = await healthResponse.json();
      console.log('✅ API is reachable');
      console.log(`📋 Features: ${healthData.features?.length || 0} available`);
    } else {
      console.log('⚠️ API health check failed');
    }
  } catch (error) {
    console.log(`❌ Cannot reach API: ${error.message}`);
    console.log('💡 Make sure your Next.js app is running on the correct port');
    return;
  }

  // Test each query
  for (const testCase of testQueries) {
    console.log(`\n\n🧪 Testing: ${testCase.name}`);
    console.log(`💬 Query: "${testCase.request.message}"`);
    console.log(`🌍 Language: ${testCase.request.language}`);
    console.log(`📂 Category: ${testCase.request.category}`);
    
    try {
      const startTime = Date.now();
      
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINT}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testCase.request)
      });
      
      const endTime = Date.now();
      const responseTime = endTime - startTime;
      
      console.log(`⏱️ Response Time: ${responseTime}ms`);
      
      if (response.ok) {
        const data = await response.json();
        
        console.log(`✅ Status: ${response.status} OK`);
        console.log(`🎯 Detected Category: ${data.category}`);
        console.log(`📊 Confidence: ${Math.round((data.confidence || 0) * 100)}%`);
        console.log(`🔤 Response Length: ${data.response?.length || 0} characters`);
        console.log(`🕐 Timestamp: ${data.timestamp}`);
        
        // Show response preview (first 150 characters)
        if (data.response) {
          const preview = data.response.length > 150 
            ? data.response.substring(0, 150) + '...'
            : data.response;
          console.log(`💬 Response Preview:`);
          console.log(`   "${preview}"`);
        }
        
        // Quality checks
        const qualityScore = getQualityScore(data, testCase);
        console.log(`🌟 Quality Score: ${qualityScore}/10`);
        
      } else {
        console.log(`❌ Status: ${response.status} ${response.statusText}`);
        const errorData = await response.text();
        console.log(`🚨 Error: ${errorData}`);
      }
      
    } catch (error) {
      console.log(`💥 Request Failed: ${error.message}`);
    }
    
    console.log('─'.repeat(60));
  }

  console.log('\n\n🎉 API Testing Complete!');
  console.log('\n💡 Next Steps:');
  console.log('   1. Check response quality and accuracy');
  console.log('   2. Test the chatbot UI in your browser');
  console.log('   3. Verify multilingual responses');
  console.log('   4. Test voice input/output features');
}

function getQualityScore(response, testCase) {
  let score = 0;
  
  // Basic response structure (2 points)
  if (response.response && response.category && response.confidence !== undefined) {
    score += 2;
  }
  
  // Response length (2 points)
  if (response.response && response.response.length > 50) {
    score += 2;
  }
  
  // Confidence score (2 points)
  if (response.confidence && response.confidence > 0.7) {
    score += 2;
  }
  
  // Category detection (2 points)
  if (response.category && response.category !== 'error') {
    score += 2;
  }
  
  // Language-specific content (1 point)
  if (response.response) {
    const lang = testCase.request.language;
    if (lang === 'hi' && /[\u0900-\u097F]/.test(response.response)) score += 1;
    else if (lang === 'gu' && /[\u0A80-\u0AFF]/.test(response.response)) score += 1;
    else if (lang === 'ta' && /[\u0B80-\u0BFF]/.test(response.response)) score += 1;
    else if (lang === 'en' && response.response.length > 20) score += 1;
  }
  
  // Temple-specific content (1 point)
  if (response.response && (
    response.response.includes('Somnath') || 
    response.response.includes('temple') ||
    response.response.includes('darshan') ||
    response.response.includes('aarti') ||
    response.response.includes('puja')
  )) {
    score += 1;
  }
  
  return Math.min(score, 10);
}

// Run the test
if (require.main === module) {
  testAPI()
    .then(() => {
      console.log('\n✅ Test script completed successfully');
    })
    .catch((error) => {
      console.error('\n❌ Test script failed:', error);
      process.exit(1);
    });
}

module.exports = { testAPI };