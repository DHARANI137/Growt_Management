import { NextRequest, NextResponse } from 'next/server';
import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Define the schema for the temple chat request
const TempleChatRequestSchema = z.object({
  message: z.string().describe('The user message/query about temple'),
  language: z.string().describe('The language code for response'),
  category: z.string().optional().describe('The category of query (timings, rituals, etc.)')
});

// Define the schema for the temple chat response
const TempleResponseSchema = z.object({
  response: z.string().describe('The AI generated temple assistance response'),
  category: z.string().describe('The detected category of the query'),
  confidence: z.number().describe('Confidence score of the response'),
  language: z.string().describe('Language of the response'),
  timestamp: z.string().describe('Timestamp of the response')
});

// Temple knowledge base for context
const TEMPLE_KNOWLEDGE = {
  somnath: {
    name: "Somnath Temple",
    location: "Veraval, Gujarat, India",
    significance: "One of the 12 Jyotirlingas, first among them",
    timings: {
      morning: "6:00 AM - 12:00 PM",
      evening: "4:00 PM - 8:30 PM",
      aarti: ["7:00 AM", "12:00 PM", "7:00 PM"],
      vip: "5:00 AM - 6:00 AM"
    },
    rituals: [
      "Mangala Aarti at 6:00 AM",
      "Shringar Puja at 8:00 AM", 
      "Raj Bhog at 12:00 PM",
      "Sandhya Aarti at 7:00 PM",
      "Shayan Aarti at 8:30 PM"
    ],
    festivals: [
      "Maha Shivaratri - February/March",
      "Kartik Purnima - November",
      "Shravan Maas - July/August", 
      "Navratri - September/October"
    ],
    facilities: [
      "Free parking available",
      "Wheelchair accessibility",
      "Drinking water facility",
      "Restrooms and changing rooms",
      "Prasadam counter",
      "Book and souvenir shop",
      "Free WiFi in premises",
      "Medical first aid",
      "Lost and found counter"
    ],
    booking: {
      vip_darshan: "₹51 per person, book online or at counter",
      special_puja: "₹101 to ₹5001 depending on type",
      online_booking: "Available through official website",
      phone: "+91-2876-231-669"
    },
    history: "The temple has been destroyed and rebuilt several times. The current structure was rebuilt in 1951. It's mentioned in ancient texts like Skanda Purana and Shrimad Bhagavat.",
    architecture: "Built in Chalukya style with intricate carvings, the temple stands 155 feet tall",
    dress_code: "Traditional Indian attire preferred, no leather items allowed"
  }
};

// Define the Genkit flow for temple assistance
export const templeAssistantFlow = ai.defineFlow({
  name: 'templeAssistantFlow',
  inputSchema: TempleChatRequestSchema,
  outputSchema: TempleResponseSchema,
}, async (input) => {
  const { message, language, category } = input;

  // Create enhanced context with temple knowledge
  const temple = TEMPLE_KNOWLEDGE.somnath;
  
  const systemPrompt = `You are an expert Temple Assistant AI specializing in Indian temples, particularly Somnath Temple. You provide accurate, helpful, and culturally sensitive information about:

**Temple Information Available:**
- Name: ${temple.name}
- Location: ${temple.location} 
- Significance: ${temple.significance}
- Timings: Morning ${temple.timings.morning}, Evening ${temple.timings.evening}
- VIP Darshan: ${temple.timings.vip}
- Aarti Times: ${temple.timings.aarti.join(', ')}
- Daily Rituals: ${temple.rituals.join(' | ')}
- Major Festivals: ${temple.festivals.join(' | ')}
- Facilities: ${temple.facilities.join(' | ')}
- Booking Info: ${temple.booking.vip_darshan}, Special Pujas: ${temple.booking.special_puja}
- Contact: ${temple.booking.phone}
- History: ${temple.history}
- Architecture: ${temple.architecture}
- Dress Code: ${temple.dress_code}

**Response Guidelines:**
1. Always be respectful and culturally appropriate
2. Provide specific, actionable information
3. Include relevant timings, prices, and contact details
4. Use appropriate religious terminology
5. Be welcoming and helpful to pilgrims
6. Format responses clearly with emojis for better readability
7. If asked about other temples, provide general Hindu temple guidance
8. For booking queries, always mention the phone number and online options
9. For ritual queries, explain the significance briefly
10. For facility queries, be specific about locations and availability

**Language**: Respond in ${language === 'en' ? 'English' : language === 'hi' ? 'Hindi using Devanagari script' : language === 'gu' ? 'Gujarati using Gujarati script' : language === 'ta' ? 'Tamil using Tamil script' : 'English'}

**Query Category**: ${category || 'general temple inquiry'}

Remember: You are helping pilgrims have a blessed and smooth temple visit experience.`;

  try {
    // Generate response using Gemini
    const llmResponse = await ai.generate({
      model: 'googleai/gemini-2.0-flash-exp',
      prompt: `${systemPrompt}\n\nUser Query: ${message}`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 1000,
      }
    });

    // Detect category from the message
    const detectedCategory = detectQueryCategory(message);
    
    return {
      response: llmResponse.text,
      category: detectedCategory,
      confidence: 0.9,
      language: language,
      timestamp: new Date().toISOString()
    };

  } catch (error) {
    console.error('Gemini API Error:', error);
    
    // Fallback to template responses
    const fallbackResponse = generateFallbackResponse(message, language, category);
    
    return {
      response: fallbackResponse,
      category: detectQueryCategory(message),
      confidence: 0.7,
      language: language,
      timestamp: new Date().toISOString()
    };
  }
});

// Helper function to detect query category
function detectQueryCategory(message: string): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('timing') || lowerMessage.includes('time') || lowerMessage.includes('open') || lowerMessage.includes('close')) {
    return 'timings';
  } else if (lowerMessage.includes('ritual') || lowerMessage.includes('puja') || lowerMessage.includes('aarti') || lowerMessage.includes('prayer')) {
    return 'rituals';
  } else if (lowerMessage.includes('festival') || lowerMessage.includes('celebration') || lowerMessage.includes('event')) {
    return 'festivals';
  } else if (lowerMessage.includes('facility') || lowerMessage.includes('parking') || lowerMessage.includes('toilet') || lowerMessage.includes('food')) {
    return 'facilities';
  } else if (lowerMessage.includes('book') || lowerMessage.includes('ticket') || lowerMessage.includes('darshan') || lowerMessage.includes('seva')) {
    return 'booking';
  } else if (lowerMessage.includes('history') || lowerMessage.includes('story') || lowerMessage.includes('significance')) {
    return 'history';
  } else if (lowerMessage.includes('mantra') || lowerMessage.includes('spiritual') || lowerMessage.includes('meditation')) {
    return 'spiritual';
  } else {
    return 'general';
  }
}

// Helper function for fallback responses
function generateFallbackResponse(message: string, language: string, category?: string): string {
  const temple = TEMPLE_KNOWLEDGE.somnath;
  
  if (language === 'hi') {
    return generateHindiFallback(message, category);
  } else if (language === 'gu') {
    return generateGujaratiFallback(message, category);
  } else if (language === 'ta') {
    return generateTamilFallback(message, category);
  } else {
    return generateEnglishFallback(message, category);
  }
}

function generateEnglishFallback(message: string, category?: string): string {
  const temple = TEMPLE_KNOWLEDGE.somnath;
  const lowerMessage = message.toLowerCase();

  if (category === 'timings' || lowerMessage.includes('timing') || lowerMessage.includes('time')) {
    return `🕘 **${temple.name} Timings:**

**Daily Darshan:**
• Morning: ${temple.timings.morning}
• Evening: ${temple.timings.evening}

**Special Timings:**
• VIP Darshan: ${temple.timings.vip}
• Aarti Times: ${temple.timings.aarti.join(', ')}

**Booking:** ${temple.booking.vip_darshan}
📞 **Contact:** ${temple.booking.phone}

🙏 Plan your visit accordingly for a blessed darshan!`;
  }
  
  if (category === 'rituals' || lowerMessage.includes('ritual') || lowerMessage.includes('puja')) {
    return `🙏 **Daily Rituals at ${temple.name}:**

${temple.rituals.map(ritual => `• ${ritual}`).join('\n')}

**Special Pujas:** Available from ${temple.booking.special_puja}

Each ritual has deep spiritual significance and offers divine blessings. Participate with devotion for maximum benefit.

📞 **For special puja booking:** ${temple.booking.phone}`;
  }

  if (category === 'facilities' || lowerMessage.includes('facility') || lowerMessage.includes('parking')) {
    return `🏛️ **Facilities at ${temple.name}:**

${temple.facilities.map(facility => `✅ ${facility}`).join('\n')}

**Additional Services:**
• ${temple.booking.online_booking}
• Guided tours available
• Photography allowed in designated areas

All facilities are maintained to ensure comfortable pilgrimage experience.`;
  }

  return `🙏 **Welcome to ${temple.name}!**

I'm here to help with:
• Temple timings and darshan schedules
• Daily rituals and special pujas
• Festival dates and celebrations
• Facilities and services
• Booking procedures and contact information
• Temple history and significance

**Quick Info:**
📍 Location: ${temple.location}
⏰ Timings: ${temple.timings.morning} & ${temple.timings.evening}
📞 Contact: ${temple.booking.phone}

What specific information would you like to know about your temple visit?`;
}

function generateHindiFallback(message: string, category?: string): string {
  const temple = TEMPLE_KNOWLEDGE.somnath;
  const lowerMessage = message.toLowerCase();

  if (category === 'timings' || lowerMessage.includes('timing') || lowerMessage.includes('समय')) {
    return `🕘 **${temple.name} समय सारणी:**

**दैनिक दर्शन:**
• सुबह: ${temple.timings.morning}
• शाम: ${temple.timings.evening}

**विशेष समय:**
• VIP दर्शन: ${temple.timings.vip}
• आरती समय: ${temple.timings.aarti.join(', ')}

**बुकिंग:** ${temple.booking.vip_darshan}
📞 **संपर्क:** ${temple.booking.phone}

🙏 आशीर्वादित दर्शन के लिए अपनी यात्रा की योजना बनाएं!`;
  }

  return `🙏 **${temple.name} में स्वागत है!**

मैं इसमें आपकी सहायता कर सकता हूं:
• मंदिर समय और दर्शन कार्यक्रम
• दैनिक अनुष्ठान और विशेष पूजा
• त्योहार तिथियां और उत्सव
• सुविधाएं और सेवाएं
• बुकिंग प्रक्रिया और संपर्क जानकारी

**त्वरित जानकारी:**
📍 स्थान: ${temple.location}
⏰ समय: ${temple.timings.morning} और ${temple.timings.evening}
📞 संपर्क: ${temple.booking.phone}

आपकी मंदिर यात्रा के बारे में आप क्या जानना चाहते हैं?`;
}

function generateGujaratiFallback(message: string, category?: string): string {
  return `🙏 **સોમનાથ મંદિરમાં આપનું સ્વાગત છે!**

હું આમાં તમારી મદદ કરી શકું છું:
• મંદિર સમય અને દર્શન કાર્યક્રમ  
• દૈનિક અનુષ્ઠાન અને વિશેષ પૂજા
• તહેવાર તારીખો અને ઉત્સવો
• સુવિધાઓ અને સેવાઓ
• બુકિંગ પ્રક્રિયા અને સંપર્ક માહિતી

**ઝડપી માહિતી:**
📍 સ્થાન: વેરાવળ, ગુજરાત
⏰ સમય: સવાર 6:00-12:00 & સાંજ 4:00-8:30
📞 સંપર્ક: +91-2876-231-669

તમારી મંદિર મુલાકાત વિશે તમે શું જાણવા માંગો છો?`;
}

function generateTamilFallback(message: string, category?: string): string {
  return `🙏 **சோம்நாத் கோயிலுக்கு வருக!**

நான் இவற்றில் உங்களுக்கு உதவ முடியும்:
• கோயில் நேரம் மற்றும் தரிசன அட்டவணை
• தினசரி சடங்குகள் மற்றும் சிறப்பு பூஜைகள்
• திருவிழா தேதிகள் மற்றும் கொண்டாட்டங்கள்
• வசதிகள் மற்றும் சேவைகள்
• முன்பதிவு செயல்முறை மற்றும் தொடர்பு தகவல்

**விரைவான தகவல்:**
📍 இடம்: வேராவல், குஜராத்
⏰ நேரம்: காலை 6:00-12:00 & மாலை 4:00-8:30  
📞 தொடர்பு: +91-2876-231-669

உங்கள் கோயில் வருகையைப் பற்றி நீங்கள் என்ன தெரிந்து கொள்ள விரும்புகிறீர்கள்?`;
}

// API Route Handler
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, language, category } = body;

    // Validate input
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required and must be a string' },
        { status: 400 }
      );
    }

    // Call the Genkit flow
    const response = await templeAssistantFlow({
      message,
      language: language || 'en',
      category: category || 'general'
    });

    return NextResponse.json(response);

  } catch (error) {
    console.error('Temple Chat API Error:', error);
    
    return NextResponse.json(
      { 
        error: 'Internal server error',
        response: 'I apologize, but I encountered an issue. Please try asking about temple timings, rituals, or facilities.',
        category: 'error',
        confidence: 0.5,
        language: 'en',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Temple Assistant Chatbot API',
    status: 'active',
    powered_by: 'Google Gemini AI',
    features: [
      'Multilingual support (English, Hindi, Gujarati, Tamil)',
      'Temple timings and schedules',
      'Ritual and puja information',
      'Festival calendar',
      'Facility details',
      'Booking assistance',
      'Spiritual guidance',
      'Cultural information'
    ],
    timestamp: new Date().toISOString()
  });
}