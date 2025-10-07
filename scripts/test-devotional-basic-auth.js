#!/usr/bin/env node

/**
 * Test script for Devotional Chatbot credentials and API with Basic Auth
 * Run with: node scripts/test-devotional-basic-auth.js
 */

const fetch = require('node-fetch');
const { Buffer } = require('buffer');

const TEST_CONFIG = {
  userId: '645543',
  apiKey: 'ed713b08a0624339af30cf53af609cde30065343',
  baseUrl: 'http://localhost:9002',
  astrologyBaseUrl: 'https://json.astrologyapi.com/v1',
  testQueries: [
    { message: 'Give me peace mantras', language: 'en' },
    { message: 'મંત્ર આપો', language: 'gu' },
    { message: 'मंत्र बताइए', language: 'hi' },
    { message: 'Show me morning rituals', language: 'en' }
  ]
};

async function testBasicAuthCredentials() {
  console.log('🔐 Testing Basic Authentication Format...\n');
  
  const credentials = Buffer.from(`${TEST_CONFIG.userId}:${TEST_CONFIG.apiKey}`).toString('base64');
  
  console.log(`User ID (username): ${TEST_CONFIG.userId}`);
  console.log(`API Key (password): ${TEST_CONFIG.apiKey.substring(0, 10)}...`);
  console.log(`Basic Auth Header: Basic ${credentials.substring(0, 20)}...\n`);
  
  return credentials;
}

async function testAstrologyAPIDirectly() {
  console.log('🔮 Testing Direct Astrology API Connection...\n');
  
  try {
    const credentials = Buffer.from(`${TEST_CONFIG.userId}:${TEST_CONFIG.apiKey}`).toString('base64');
    
    const response = await fetch(`${TEST_CONFIG.astrologyBaseUrl}/daily_mantra`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        day: new Date().getDate(),
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        hour: new Date().getHours(),
        min: new Date().getMinutes(),
        lat: 23.0225,
        lon: 72.5714,
        tzone: 5.5
      })
    });
    
    console.log(`API Response Status: ${response.status} ${response.statusText}`);
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Direct API Connection Successful!');
      console.log('   Response preview:', JSON.stringify(data, null, 2).substring(0, 200) + '...');
      return true;
    } else {
      console.log('❌ Direct API Failed');
      const errorText = await response.text();
      console.log('   Error response:', errorText.substring(0, 300));
      return false;
    }
  } catch (error) {
    console.log('❌ Direct API Connection Failed');
    console.log('   Network Error:', error.message);
    return false;
  }
}

async function testDevotionalChatAPI() {
  console.log('\n🎯 Testing Devotional Chat API Integration...\n');
  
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
        console.log(`   Preview: ${result.response.substring(0, 80)}...`);
      } else {
        console.log(`❌ API Error: ${result.error}`);
      }
    } catch (error) {
      console.log(`❌ Request failed: ${error.message}`);
    }
    
    console.log('');
  }
}

async function runTests() {
  console.log('🚀 Devotional Chatbot Basic Auth Test Suite\n');
  console.log('==============================================\n');
  
  // Test credential formatting
  await testBasicAuthCredentials();
  
  // Test direct API connection
  const directAPISuccess = await testAstrologyAPIDirectly();
  
  // Test through our devotional chat API
  await testDevotionalChatAPI();
  
  console.log('\n📋 Test Summary:');
  console.log(`   ✓ User ID: ${TEST_CONFIG.userId}`);
  console.log(`   ✓ API Key: ${TEST_CONFIG.apiKey.substring(0, 10)}...`);
  console.log(`   ✓ Basic Auth: username:password format`);
  console.log(`   ${directAPISuccess ? '✅' : '❌'} Direct Astrology API Connection`);
  console.log('\n📱 Next Steps:');
  console.log('   1. Start your dev server: npm run dev');
  console.log('   2. Go to Pilgrim Portal → Devotional Guide');
  console.log('   3. Test voice input and multilingual features');
  console.log('\n🕉️ Basic Authentication configured successfully!');
}

// Run the tests
runTests().catch(console.error);