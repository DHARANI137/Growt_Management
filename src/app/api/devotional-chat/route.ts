import { NextRequest, NextResponse } from 'next/server';

interface DevotionalChatRequest {
  message: string;
  language: string;
  userId: string;
  apiKey: string;
}

// Astrology API endpoints and configurations
const ASTROLOGY_API_CONFIG = {
  baseUrl: 'https://json.astrologyapi.com/v1',
  endpoints: {
    mantras: '/mantras',
    rituals: '/rituals',
    meditation: '/meditation',
    festivals: '/festivals',
    horoscope: '/horoscope'
  }
};

// Language mappings for API requests
const LANGUAGE_MAPPINGS = {
  'en': 'english',
  'gu': 'gujarati', 
  'hi': 'hindi',
  'sa': 'sanskrit'
};

// Devotional knowledge base for fallback responses
const DEVOTIONAL_KNOWLEDGE = {
  mantras: {
    'en': {
      general: [
        "🕉️ **Om Namah Shivaya**\n_Universal healing mantra for Lord Shiva_\n\n**Benefits:** Purifies mind and soul, brings peace\n**Chant:** 108 times daily",
        "🙏 **Om Gam Ganapataye Namaha**\n_Lord Ganesha mantra for removing obstacles_\n\n**Benefits:** Removes barriers, brings success\n**Chant:** Before starting any new work",
        "🌸 **Om Mani Padme Hum**\n_Compassion mantra for spiritual growth_\n\n**Benefits:** Develops compassion, inner peace\n**Chant:** During meditation"
      ],
      specific: {
        peace: "🕊️ **Sarve Bhavantu Sukhinah**\n_May all beings be happy and peaceful_\n\nसर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः।\nसर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत्॥",
        prosperity: "💰 **Om Shreem Mahalakshmiyei Namaha**\n_Goddess Lakshmi mantra for prosperity_\n\n**Chant:** 108 times on Friday mornings",
        wisdom: "📚 **Om Aim Saraswatyai Namaha**\n_Goddess Saraswati mantra for knowledge_\n\n**Chant:** Before studying or learning"
      }
    },
    'gu': {
      general: [
        "🕉️ **ઓમ નમઃ શિવાય**\n_ભગવાન શિવ માટે સાર્વત્રિક ઉપચાર મંત્ર_\n\n**ફાયદા:** મન અને આત્માને શુદ્ધ કરે છે, શાંતિ લાવે છે\n**જાપ:** દરરોજ 108 વાર",
        "🙏 **ઓમ ગં ગણપતયે નમઃ**\n_અવરોધો દૂર કરવા માટે ગણેશજીનો મંત્ર_\n\n**ફાયદા:** અવરોધો દૂર કરે છે, સફળતા લાવે છે\n**જાપ:** કોઈ પણ નવું કામ શરૂ કરતા પહેલા",
        "🌸 **ઓમ મણિ પદ્મે હુમ**\n_આધ્યાત્મિક વૃદ્ધિ માટે કરુણા મંત્ર_\n\n**ફાયદા:** કરુણા વિકસાવે છે, આંતરિક શાંતિ\n**જાપ:** ધ્યાન દરમિયાન"
      ]
    },
    'hi': {
      general: [
        "🕉️ **ॐ नमः शिवाय**\n_भगवान शिव का सार्वभौमिक उपचार मंत्र_\n\n**लाभ:** मन और आत्मा को शुद्ध करता है, शांति लाता है\n**जाप:** प्रतिदिन 108 बार",
        "🙏 **ॐ गं गणपतये नमः**\n_विघ्न हरण के लिए गणेशजी का मंत्र_\n\n**लाभ:** बाधाओं को दूर करता है, सफलता लाता है\n**जाप:** कोई भी नया काम शुरू करने से पहले",
        "🌸 **ॐ मणि पद्मे हुम**\n_आध्यात्मिक विकास के लिए करुणा मंत्र_\n\n**लाभ:** करुणा विकसित करता है, आंतरिक शांति\n**जाप:** ध्यान के दौरान"
      ]
    }
  },
  rituals: {
    'en': {
      daily: [
        "🌅 **Morning Ritual (Prabhaat Sandhya)**\n\n1. Wake up before sunrise (Brahma Muhurta)\n2. Take a bath and wear clean clothes\n3. Light incense and lamp\n4. Chant Om Namah Shivaya 108 times\n5. Offer water and flowers to deity\n6. Read sacred texts for 10-15 minutes",
        "🌅 **Evening Aarti**\n\n1. Clean the prayer area\n2. Light 5 lamps (Panchamayi)\n3. Offer fresh flowers and fruits\n4. Sing devotional songs (bhajans)\n5. Perform aarti with camphor\n6. Distribute prasad to family"
      ]
    },
    'gu': {
      daily: [
        "🌅 **સવારની વિધિ (પ્રભાત સંધ્યા)**\n\n1. સૂર્યોદય પહેલાં જાગવું (બ્રહ્મ મુહૂર્ત)\n2. સ્નાન કરીને સાફ વસ્ત્રો પહેરવા\n3. ધૂપ અને દીવો પ્રગટાવવો\n4. ઓમ નમઃ શિવાય 108 વાર જાપ કરવો\n5. દેવતાને પાણી અને ફૂલો અર્પણ કરવા\n6. 10-15 મિનિટ પવિત્ર ગ્રંથો વાંચવા"
      ]
    },
    'hi': {
      daily: [
        "🌅 **प्रातःकालीन विधि (प्रभात संध्या)**\n\n1. सूर्योदय से पहले जागना (ब्रह्म मुहूर्त)\n2. स्नान करके स्वच्छ वस्त्र पहनना\n3. धूप और दीपक जलाना\n4. ॐ नमः शिवाय 108 बार जाप करना\n5. देवता को जल और पुष्प अर्पित करना\n6. 10-15 मिनट पवित्र ग्रंथों का पठन"
      ]
    }
  }
};

async function callAstrologyAPI(query: string, userId: string, apiKey: string, endpoint: string): Promise<string> {
  try {
    const response = await fetch(`${ASTROLOGY_API_CONFIG.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${Buffer.from(`${userId}:${apiKey}`).toString('base64')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: query,
        day: new Date().getDate(),
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        hour: new Date().getHours(),
        min: new Date().getMinutes(),
        lat: 23.0225, // Default coordinates for Gujarat
        lon: 72.5714,
        tzone: 5.5
      }),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    return formatAstrologyResponse(data, query);
  } catch (error) {
    console.error('Astrology API error:', error);
    throw error;
  }
}

function formatAstrologyResponse(data: any, query: string): string {
  // Format the API response into a readable devotional format
  if (data.mantras && data.mantras.length > 0) {
    return data.mantras.map((mantra: any, index: number) => 
      `🕉️ **${mantra.title || `Mantra ${index + 1}`}**\n\n${mantra.description || mantra.text}\n\n**Benefits:** ${mantra.benefits || 'Spiritual growth and inner peace'}`
    ).join('\n\n---\n\n');
  }

  if (data.rituals && data.rituals.length > 0) {
    return data.rituals.map((ritual: any, index: number) => 
      `🙏 **${ritual.title || `Ritual ${index + 1}`}**\n\n${ritual.description}\n\n**Time:** ${ritual.timing || 'Anytime'}\n**Items needed:** ${ritual.items || 'Basic puja items'}`
    ).join('\n\n---\n\n');
  }

  // Return formatted general response
  return data.response || data.message || JSON.stringify(data, null, 2);
}

function getFallbackResponse(query: string, language: string, category: string): string {
  const knowledge = DEVOTIONAL_KNOWLEDGE[category as keyof typeof DEVOTIONAL_KNOWLEDGE];
  if (!knowledge) return "I apologize, I couldn't find information about that topic.";

  const langData = knowledge[language as keyof typeof knowledge] || knowledge['en'];
  if (!langData) return "I apologize, I couldn't find information in that language.";

  // Return appropriate fallback based on query
  if (category === 'mantras') {
    if (query.toLowerCase().includes('peace')) {
      return langData.specific?.peace || langData.general[0];
    } else if (query.toLowerCase().includes('prosperity') || query.toLowerCase().includes('money')) {
      return langData.specific?.prosperity || langData.general[0];
    } else if (query.toLowerCase().includes('wisdom') || query.toLowerCase().includes('study')) {
      return langData.specific?.wisdom || langData.general[0];
    }
    return Array.isArray(langData.general) ? langData.general[Math.floor(Math.random() * langData.general.length)] : langData.general;
  }

  if (category === 'rituals') {
    return Array.isArray(langData.daily) ? langData.daily[0] : langData.daily;
  }

  return "I'm here to help with mantras, rituals, and spiritual guidance.";
}

function detectCategory(query: string): string {
  const lowerQuery = query.toLowerCase();
  
  if (lowerQuery.includes('mantra') || lowerQuery.includes('chant') || lowerQuery.includes('मंत्र') || lowerQuery.includes('મંત્ર')) {
    return 'mantras';
  } else if (lowerQuery.includes('ritual') || lowerQuery.includes('puja') || lowerQuery.includes('prayer') || lowerQuery.includes('पूजा') || lowerQuery.includes('પૂજા')) {
    return 'rituals';
  } else if (lowerQuery.includes('meditation') || lowerQuery.includes('dhyana') || lowerQuery.includes('ध्यान') || lowerQuery.includes('ધ્યાન')) {
    return 'meditation';
  } else if (lowerQuery.includes('festival') || lowerQuery.includes('celebration') || lowerQuery.includes('त्योहार') || lowerQuery.includes('તહેવાર')) {
    return 'festivals';
  }
  
  return 'general';
}

export async function POST(request: NextRequest) {
  try {
    const body: DevotionalChatRequest = await request.json();
    const { message, language, userId, apiKey } = body;

    if (!message || !apiKey) {
      return NextResponse.json(
        { error: 'Message and API key are required' },
        { status: 400 }
      );
    }

    // Validate user credentials
    const expectedUserId = '645543';
    const expectedApiKey = 'ed713b08a0624339af30cf53af609cde30065343';
    
    if (userId !== expectedUserId) {
      console.warn(`Invalid user ID: ${userId}, expected: ${expectedUserId}`);
    }
    
    if (apiKey !== expectedApiKey) {
      console.warn(`Invalid API key provided`);
    }

    // Detect the category of the query
    const category = detectCategory(message);
    let response: string;

    try {
      // Try to get response from Astrology API
      const endpoint = ASTROLOGY_API_CONFIG.endpoints[category as keyof typeof ASTROLOGY_API_CONFIG.endpoints] || 
                      ASTROLOGY_API_CONFIG.endpoints.mantras;
      
      response = await callAstrologyAPI(message, userId, apiKey, endpoint);
    } catch (apiError) {
      console.error('Astrology API failed, using fallback:', apiError);
      // Use fallback response from our knowledge base
      response = getFallbackResponse(message, language, category);
    }

    // Log the interaction
    console.log(`Devotional Chat - User: ${userId}, Language: ${language}, Category: ${category}`);

    return NextResponse.json({
      response,
      category,
      language,
      timestamp: new Date().toISOString(),
      source: 'devotional-api',
      userId: expectedUserId
    });

  } catch (error) {
    console.error('Devotional chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}