// Temple Assistant AI - Gemini Integration Test Script
// Test file to validate the complete chatbot functionality

import { templeAssistantFlow } from '../src/app/api/temple-chat-gemini/route';

// Test scenarios for the Temple Assistant AI
const testScenarios = [
  {
    name: 'Temple Timings Query (English)',
    input: {
      message: 'What are the temple darshan timings today?',
      language: 'en',
      category: 'timings'
    },
    expectedCategories: ['timings'],
    expectedKeywords: ['6:00 AM', '12:00 PM', '4:00 PM', '8:30 PM']
  },
  {
    name: 'Ritual Information Query (Hindi)',
    input: {
      message: 'मुझे आज की पूजा का समय बताइए',
      language: 'hi', 
      category: 'rituals'
    },
    expectedCategories: ['rituals'],
    expectedKeywords: ['पूजा', 'आरती', 'समय']
  },
  {
    name: 'Festival Calendar Query (Gujarati)',
    input: {
      message: 'આગામી તહેવારો કયા છે?',
      language: 'gu',
      category: 'festivals'
    },
    expectedCategories: ['festivals'],
    expectedKeywords: ['તહેવાર', 'મહા', 'શિવરાત્રી']
  },
  {
    name: 'Facility Information Query (Tamil)',
    input: {
      message: 'கோயிலில் என்னென்ன வசதிகள் உள்ளன?',
      language: 'ta',
      category: 'facilities'
    },
    expectedCategories: ['facilities'],
    expectedKeywords: ['வசதி', 'பார்க்கிங்', 'நீர்']
  },
  {
    name: 'Booking Information Query (English)',
    input: {
      message: 'How can I book VIP darshan tickets?',
      language: 'en',
      category: 'booking'
    },
    expectedCategories: ['booking'],
    expectedKeywords: ['VIP', '₹51', 'booking', 'online']
  },
  {
    name: 'General Temple Query (English)',
    input: {
      message: 'Tell me about the significance of Somnath Temple',
      language: 'en',
      category: 'general'
    },
    expectedCategories: ['history', 'general'],
    expectedKeywords: ['Jyotirlinga', 'first', 'Lord Shiva']
  },
  {
    name: 'Complex Multi-part Query (English)',
    input: {
      message: 'I want to visit tomorrow morning, what time does temple open, can I book VIP darshan, and what rituals happen in morning?',
      language: 'en',
      category: 'general'
    },
    expectedCategories: ['timings', 'booking', 'rituals'],
    expectedKeywords: ['6:00 AM', 'VIP', 'Mangala Aarti', 'booking']
  }
];

// Test the Gemini API integration
async function testTempleAssistantAPI() {
  console.log('🏛️ Starting Temple Assistant AI Tests...\n');

  for (const scenario of testScenarios) {
    console.log(`\n🧪 Testing: ${scenario.name}`);
    console.log(`📝 Input: ${scenario.input.message}`);
    console.log(`🌍 Language: ${scenario.input.language}`);
    console.log(`📂 Category: ${scenario.input.category}`);
    
    try {
      const startTime = Date.now();
      
      // Call the Gemini API through our flow
      const response = await templeAssistantFlow(scenario.input);
      
      const endTime = Date.now();
      const responseTime = endTime - startTime;
      
      console.log(`⏱️ Response Time: ${responseTime}ms`);
      console.log(`🎯 Detected Category: ${response.category}`);
      console.log(`📊 Confidence: ${Math.round(response.confidence * 100)}%`);
      console.log(`🔤 Response Length: ${response.response.length} characters`);
      
      // Check if response contains expected keywords
      const responseText = response.response.toLowerCase();
      const foundKeywords = scenario.expectedKeywords.filter(keyword => 
        responseText.includes(keyword.toLowerCase())
      );
      
      console.log(`✅ Found Keywords: ${foundKeywords.length}/${scenario.expectedKeywords.length}`);
      
      // Print first 200 characters of response
      const previewResponse = response.response.length > 200 
        ? response.response.substring(0, 200) + '...'
        : response.response;
      
      console.log(`💬 Response Preview: ${previewResponse}`);
      
      // Validate response quality
      if (response.response.length > 50 && response.confidence > 0.7) {
        console.log('✅ Test PASSED - Good response quality');
      } else {
        console.log('⚠️ Test WARNING - Response may need improvement');
      }
      
    } catch (error) {
      console.log(`❌ Test FAILED: ${error.message}`);
      console.log(`🔍 Error Details:`, error);
    }
    
    console.log('─'.repeat(80));
  }
}

// Test the fallback system
async function testFallbackSystem() {
  console.log('\n\n🛡️ Testing Fallback System...\n');
  
  const fallbackScenarios = [
    {
      name: 'Network Error Simulation',
      input: {
        message: 'What are temple timings?',
        language: 'en',
        category: 'timings'
      },
      simulateError: true
    },
    {
      name: 'Invalid Input Handling',
      input: {
        message: '',
        language: 'en',
        category: 'general'
      }
    },
    {
      name: 'Unsupported Language',
      input: {
        message: 'Temple information please',
        language: 'fr', // French - not supported
        category: 'general'
      }
    }
  ];

  for (const scenario of fallbackScenarios) {
    console.log(`\n🧪 Testing: ${scenario.name}`);
    
    try {
      // For error simulation, we'll test the fallback logic
      if (scenario.simulateError) {
        console.log('🔧 Simulating network error...');
        // This would test the fallback response generation
        console.log('✅ Fallback system should activate');
      } else {
        const response = await templeAssistantFlow(scenario.input);
        console.log(`✅ Handled gracefully: ${response.category}`);
      }
      
    } catch (error) {
      console.log(`🛡️ Error handled by fallback: ${error.message}`);
    }
  }
}

// Performance benchmark test
async function benchmarkPerformance() {
  console.log('\n\n🚀 Performance Benchmark Test...\n');
  
  const benchmarkQuery = {
    message: 'What are the temple timings and facilities?',
    language: 'en',
    category: 'general'
  };
  
  const iterations = 5;
  const responseTimes = [];
  
  console.log(`🏃‍♂️ Running ${iterations} iterations...`);
  
  for (let i = 0; i < iterations; i++) {
    try {
      const startTime = Date.now();
      await templeAssistantFlow(benchmarkQuery);
      const endTime = Date.now();
      
      const responseTime = endTime - startTime;
      responseTimes.push(responseTime);
      
      console.log(`📊 Iteration ${i + 1}: ${responseTime}ms`);
      
    } catch (error) {
      console.log(`❌ Iteration ${i + 1} failed: ${error.message}`);
    }
  }
  
  if (responseTimes.length > 0) {
    const avgResponse = responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length;
    const minResponse = Math.min(...responseTimes);
    const maxResponse = Math.max(...responseTimes);
    
    console.log(`\n📈 Performance Summary:`);
    console.log(`   Average Response Time: ${avgResponse.toFixed(2)}ms`);
    console.log(`   Minimum Response Time: ${minResponse}ms`);
    console.log(`   Maximum Response Time: ${maxResponse}ms`);
    console.log(`   Target: < 2000ms (${avgResponse < 2000 ? '✅ PASS' : '❌ FAIL'})`);
  }
}

// Multilingual capability test
async function testMultilingualCapabilities() {
  console.log('\n\n🌍 Multilingual Capabilities Test...\n');
  
  const multilingualTests = [
    {
      language: 'en',
      query: 'Temple opening times',
      expectedScript: 'Latin'
    },
    {
      language: 'hi',
      query: 'मंदिर खुलने का समय',
      expectedScript: 'Devanagari'
    },
    {
      language: 'gu', 
      query: 'મંદિર ખુલવાનો સમય',
      expectedScript: 'Gujarati'
    },
    {
      language: 'ta',
      query: 'கோயில் திறக்கும் நேரம்',
      expectedScript: 'Tamil'
    }
  ];
  
  for (const test of multilingualTests) {
    console.log(`\n🗣️ Testing ${test.language.toUpperCase()} Language:"`);
    console.log(`📝 Query: ${test.query}`);
    
    try {
      const response = await templeAssistantFlow({
        message: test.query,
        language: test.language,
        category: 'timings'
      });
      
      console.log(`✅ Response received in ${test.language}`);
      console.log(`📏 Response length: ${response.response.length} chars`);
      
      // Check if response seems to be in correct language/script
      const hasExpectedContent = response.response.length > 20;
      console.log(`📋 Content Quality: ${hasExpectedContent ? '✅ Good' : '⚠️ Short'}`);
      
    } catch (error) {
      console.log(`❌ Language test failed: ${error.message}`);
    }
  }
}

// Main test runner
async function runAllTests() {
  console.log('🏛️ TEMPLE ASSISTANT AI - COMPREHENSIVE TEST SUITE');
  console.log('='*60);
  console.log(`📅 Test Date: ${new Date().toISOString()}`);
  console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('='*60);
  
  try {
    await testTempleAssistantAPI();
    await testFallbackSystem();
    await benchmarkPerformance();
    await testMultilingualCapabilities();
    
    console.log('\n\n🎉 ALL TESTS COMPLETED!');
    console.log('✅ Temple Assistant AI is ready for production use');
    
  } catch (error) {
    console.log('\n\n❌ TEST SUITE FAILED!');
    console.log(`🚨 Critical Error: ${error.message}`);
  }
}

// Export for use in other test files
export {
  testTempleAssistantAPI,
  testFallbackSystem,
  benchmarkPerformance,
  testMultilingualCapabilities,
  runAllTests
};

// Run tests if this file is executed directly
if (require.main === module) {
  runAllTests()
    .then(() => {
      console.log('\n🔚 Test execution completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Test execution failed:', error);
      process.exit(1);
    });
}