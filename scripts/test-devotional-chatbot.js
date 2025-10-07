#!/usr/bin/env node

/**
 * Test script for Devotional Chatbot credentials and API
 * Run with: node scripts/test-devotional-chatbot.js
 */

const fetch = require('node-fetch');
const { Buffer } = require('buffer');

const TEST_CONFIG = {
  userId: '645543',
  apiKey: 'ed713b08a0624339af30cf53af609cde30065343',
  baseUrl: 'http://localhost:9002',
  testQueries: [
    { message: 'Give me peace mantras', language: 'en' },
    { message: 'મંત્ર આપો', language: 'gu' },
    { message: 'मंत्र बताइए', language: 'hi' },
    { message: 'Show me morning rituals', language: 'en' }
  ]
};

async function testCredentials() {
  console.log('�️  Testing Devotional Chatbot Credentials...\n');
  
  try {
    const response = await fetch(`${TEST_CONFIG.baseUrl}/api/test-devotional-credentials`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: TEST_CONFIG.userId,
        apiKey: TEST_CONFIG.apiKey
      })
    });

    const result = await response.json();
    
    if (result.success) {
      console.log('✅ Credentials Valid!');
      console.log(`   User ID: ${TEST_CONFIG.userId}`);
      console.log(`   API Key: ${TEST_CONFIG.apiKey.substring(0, 10)}...`);
      console.log(`   Test Mantra: ${result.data.testMantra.split('\\n')[0]}`);
    } else {
      console.log('❌ Credential Test Failed');
      console.log('   Error:', result.error);
    }
  } catch (error) {
    console.log('❌ Connection Failed');
    console.log('   Make sure your dev server is running on port 9002');
    console.log('   Error:', error.message);
  }
}
  console.log('🕉️  Testing Devotional Chatbot Credentials...\n');
  
  try {
    const response = await fetch(`${TEST_CONFIG.baseUrl}/api/test-devotional-credentials`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: TEST_CONFIG.userId,
        apiKey: TEST_CONFIG.apiKey
      })
    });

    const result = await response.json();
    
    if (result.success) {
      console.log('✅ Credentials Valid!');
      console.log(`   User ID: ${TEST_CONFIG.userId}`);
      console.log(`   API Key: ${TEST_CONFIG.apiKey.substring(0, 10)}...`);
      console.log(`   Extracted Key: ${result.data.extractedApiKey.substring(0, 10)}...`);
      console.log(`   Test Mantra: ${result.data.testMantra.split('\\n')[0]}`);
    } else {
      console.log('❌ Credential Test Failed');
      console.log('   Error:', result.error);
    }
  } catch (error) {
    console.log('❌ Connection Failed');
    console.log('   Make sure your dev server is running on port 9002');
    console.log('   Error:', error.message);
  }
}

async function testDevotionalChat() {
  console.log('\n🎯 Testing Devotional Chat API...\n');
  
  for (const query of TEST_CONFIG.testQueries) {
    try {
      console.log(`Testing: "${query.message}" (${query.language})`);
      
      const response = await fetch(`${TEST_CONFIG.baseUrl}/api/devotional-chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: query.message,
          language: query.language,
          userId: TEST_CONFIG.userId,
          apiKey: TEST_CONFIG.apiKey
        })
      });

      const result = await response.json();
      
      if (response.ok) {
        console.log(`✅ Response received (${result.source})`);
        console.log(`   Category: ${result.category}`);
        console.log(`   Preview: ${result.response.substring(0, 50)}...`);
      } else {
        console.log(`❌ API Error: ${result.error}`);
      }
    } catch (error) {
      console.log(`❌ Request failed: ${error.message}`);
    }
    
    console.log(''); // Empty line for spacing
  }
}

async function runTests() {
  console.log('🚀 Devotional Chatbot Test Suite\n');
  console.log('=====================================\n');
  
  await testCredentials();
  await testAstrologyAPIDirectly();
  await testDevotionalChat();
  
  console.log('📋 Test Summary:');
  console.log('   - Ensure your Next.js dev server is running (npm run dev)');
  console.log('   - The devotional chatbot should appear in Pilgrim Portal');
  console.log('   - Test the "Devotional Guide" menu item');
  console.log('   - Try voice input and language switching');
  console.log('\n🙏 May your devotional chatbot bring peace and guidance!');
}

// Run the tests
runTests().catch(console.error);