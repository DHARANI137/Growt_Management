'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Send, 
  Volume, 
  Pause, 
  Play,
  RotateCcw,
  Sparkles,
  MapPin,
  Clock,
  Calendar,
  Heart,
  MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

// Supported Languages for Temple Assistant
const SUPPORTED_LANGUAGES = [
  { code: 'en-US', name: 'English', flag: '🇺🇸', voice: 'en-US', geminiCode: 'en' },
  { code: 'hi-IN', name: 'हिंदी', flag: '🇮🇳', voice: 'hi-IN', geminiCode: 'hi' },
  { code: 'gu-IN', name: 'ગુજરાતી', flag: '🇮🇳', voice: 'gu-IN', geminiCode: 'gu' },
  { code: 'ta-IN', name: 'தமிழ்', flag: '🇮🇳', voice: 'ta-IN', geminiCode: 'ta' },
] as const;

// Quick Action Categories for Temple Queries
const TEMPLE_QUICK_ACTIONS = [
  { 
    text: 'Temple Timings', 
    icon: Clock, 
    category: 'timings',
    prompt: 'What are the temple darshan timings and opening hours?'
  },
  { 
    text: 'Daily Rituals', 
    icon: Heart, 
    category: 'rituals',
    prompt: 'Tell me about the daily ritual schedule and puja timings'
  },
  { 
    text: 'Festival Calendar', 
    icon: Calendar, 
    category: 'festivals',
    prompt: 'What are the upcoming festivals and special events?'
  },
  { 
    text: 'Temple Facilities', 
    icon: MapPin, 
    category: 'facilities',
    prompt: 'What facilities and services are available at the temple?'
  },
  { 
    text: 'Booking & Tickets', 
    icon: MessageSquare, 
    category: 'booking',
    prompt: 'How can I book darshan tickets and special sevas?'
  },
  { 
    text: 'Temple History', 
    icon: Sparkles, 
    category: 'history',
    prompt: 'Tell me about the history and significance of this temple'
  }
] as const;

// Multilingual responses
const TEMPLE_RESPONSES = {
  'en': {
    greeting: "🙏 Namaste! I'm your Temple Assistant powered by AI. I can help you with all temple-related queries including rituals, timings, festivals, facilities, and spiritual guidance. How may I assist you today?",
    loading: "Seeking divine wisdom...",
    error: "I apologize, but I couldn't process that request. Please try asking about temple timings, rituals, facilities, or spiritual guidance.",
    speechError: "Speech recognition is not supported in your browser. Please type your question.",
    networkError: "Unable to connect to temple services. Please check your internet connection and try again."
  },
  'hi': {
    greeting: "🙏 नमस्ते! मैं आपका AI संचालित मंदिर सहायक हूं। मैं मंदिर से संबंधित सभी प्रश्नों में आपकी सहायता कर सकता हूं जैसे अनुष्ठान, समय, त्योहार, सुविधाएं और आध्यात्मिक मार्गदर्शन। मैं आपकी कैसे सेवा कर सकता हूं?",
    loading: "दिव्य ज्ञान की खोज में...",
    error: "मुझे खेद है, मैं उस अनुरोध को संसाधित नहीं कर सका। कृपया मंदिर के समय, अनुष्ठान, सुविधाओं या आध्यात्मिक मार्गदर्शन के बारे में पूछने का प्रयास करें।",
    speechError: "आपके ब्राउज़र में वाक् पहचान समर्थित नहीं है। कृपया अपना प्रश्न टाइप करें।",
    networkError: "मंदिर सेवाओं से कनेक्ट नहीं हो सकते। कृपया अपना इंटरनेट कनेक्शन जांचें और पुनः प्रयास करें।"
  },
  'gu': {
    greeting: "🙏 નમસ્તે! હું તમારો AI સંચાલિત મંદિર સહાયક છું. હું મંદિરથી સંબંધિત તમામ પ્રશ્નોમાં તમારી મદદ કરી શકું છું જેવા કે અનુષ્ઠાન, સમય, તહેવારો, સુવિધાઓ અને આધ્યાત્મિક માર્ગદર્શન. હું તમારી કેવી રીતે મદદ કરી શકું?",
    loading: "દિવ્ય જ્ઞાનની શોધમાં...",
    error: "મને માફ કરશો, હું તે વિનંતીને પ્રક્રિયા કરી શક્યો નથી. કૃપા કરીને મંદિરના સમય, અનુષ્ઠાન, સુવિધાઓ અથવા આધ્યાત્મિક માર્ગદર્શન વિશે પૂછવાનો પ્રયાસ કરો.",
    speechError: "તમારા બ્રાઉઝરમાં વાણી ઓળખાણ સપોર્ટ થતી નથી. કૃપા કરીને તમારો પ્રશ્ન ટાઇપ કરો.",
    networkError: "મંદિર સેવાઓ સાથે જોડાવવામાં અસમર્થ. કૃપા કરીને તમારું ઇન્ટરનેટ કનેક્શન તપાસો અને ફરી પ્રયાસ કરો."
  },
  'ta': {
    greeting: "🙏 வணக்கம்! நான் உங்கள் AI இயங்கும் கோயில் உதவியாளர். சடங்குகள், நேரம், திருவிழாக்கள், வசதிகள் மற்றும் ஆன்மீக வழிகாட்டுதல் உள்ளிட்ட அனைத்து கோயில் தொடர்பான கேள்விகளிலும் நான் உங்களுக்கு உதவ முடியும். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
    loading: "தெய்வீக ஞானத்தைத் தேடுகிறது...",
    error: "மன்னிக்கவும், என்னால் அந்த கோரிக்கையை செயல்படுத்த முடியவில்லை. தயவுசெய்து கோயில் நேரம், சடங்குகள், வசதிகள் அல்லது ஆன்மீக வழிகாட்டுதல் பற்றி கேட்க முயற்சிக்கவும்.",
    speechError: "உங்கள் உலாவியில் பேச்சு அங்கீகாரம் ஆதரிக்கப்படவில்லை. தயவுசெய்து உங்கள் கேள்வியை தட்டச்சு செய்யவும்.",
    networkError: "கோயில் சேவைகளுடன் இணைக்க முடியவில்லை. தயவுசெய்து உங்கள் இண்டர்நெட் இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்."
  }
} as const;

// Message type definition
interface TempleMessage {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  language: string;
  category?: string;
  confidence?: number;
}

// Props interface
interface TempleAssistantChatbotProps {
  className?: string;
}

export default function TempleAssistantChatbot({ className }: TempleAssistantChatbotProps) {
  // State management
  const [messages, setMessages] = useState<TempleMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('en-US');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any | null>(null);

  // Hooks
  const { toast } = useToast();

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = selectedLanguage;

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        const responses = TEMPLE_RESPONSES[getCurrentLanguageCode()];
        toast({
          title: 'Speech Error',
          description: responses.speechError,
          variant: 'destructive'
        });
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  // Initialize with greeting message
  useEffect(() => {
    if (messages.length === 0) {
      addBotMessage(TEMPLE_RESPONSES[getCurrentLanguageCode()].greeting);
    }
  }, [selectedLanguage]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Update recognition language
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = selectedLanguage;
    }
  }, [selectedLanguage]);

  // Helper functions
  const getCurrentLanguageCode = (): keyof typeof TEMPLE_RESPONSES => {
    const lang = SUPPORTED_LANGUAGES.find(l => l.code === selectedLanguage);
    return (lang?.geminiCode as keyof typeof TEMPLE_RESPONSES) || 'en';
  };

  const addBotMessage = (text: string, category?: string, confidence?: number) => {
    const message: TempleMessage = {
      id: Date.now().toString(),
      text,
      isBot: true,
      timestamp: new Date(),
      language: selectedLanguage,
      category,
      confidence
    };
    setMessages(prev => [...prev, message]);
  };

  const addUserMessage = (text: string) => {
    const message: TempleMessage = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date(),
      language: selectedLanguage
    };
    setMessages(prev => [...prev, message]);
  };

  // Main function to call Gemini API
  const callTempleGeminiAPI = async (query: string, language: string, category?: string): Promise<string> => {
    try {
      const languageCode = getCurrentLanguageCode();
      
      // Create comprehensive temple context prompt
      const contextPrompt = `You are an intelligent Temple Assistant AI for Somnath Temple and other Indian temples. You are an expert in:

1. Temple Timings & Schedules
2. Rituals & Pujas (daily, weekly, special occasions)
3. Festivals & Celebrations
4. Temple Facilities & Services
5. Spiritual Guidance & Mantras
6. Temple History & Architecture
7. Booking procedures & Seva information
8. Pilgrimage guidance
9. Cultural significance and traditions
10. Practical visitor information

CONTEXT GUIDELINES:
- Always provide accurate, helpful, and culturally sensitive information
- Include practical details like timings, locations, and procedures when relevant
- Be respectful of all religious traditions and practices
- Provide multilingual support as requested
- Give specific, actionable advice for pilgrims
- Include relevant contact information or booking details when helpful

RESPONSE LANGUAGE: Respond in ${language === 'en' ? 'English' : language === 'hi' ? 'Hindi (Devanagari script)' : language === 'gu' ? 'Gujarati script' : language === 'ta' ? 'Tamil script' : 'English'}

USER QUERY CATEGORY: ${category || 'general'}

USER QUESTION: ${query}

Please provide a comprehensive, helpful response that addresses the user's question with practical information they can use during their temple visit.`;

      const response = await fetch('/api/temple-chat-gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: contextPrompt,
          language: languageCode,
          category: category || 'general'
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.response || getTemplateFallback(query, category);

    } catch (error) {
      console.error('Gemini API Error:', error);
      return getTemplateFallback(query, category);
    }
  };

  // Fallback template responses
  const getTemplateFallback = (query: string, category?: string): string => {
    const responses = TEMPLE_RESPONSES[getCurrentLanguageCode()];
    const lowerQuery = query.toLowerCase();

    if (category === 'timings' || lowerQuery.includes('timing') || lowerQuery.includes('time') || lowerQuery.includes('open')) {
      return getCurrentLanguageCode() === 'en' ? 
        "🕘 **Temple Timings:**\n• Morning Darshan: 6:00 AM - 12:00 PM\n• Evening Darshan: 4:00 PM - 8:30 PM\n• Aarti Times: 7:00 AM, 12:00 PM, 7:00 PM\n• Special VIP Darshan: 5:00 AM - 6:00 AM\n\n📞 For bookings: Call temple administration" :
        getCurrentLanguageCode() === 'hi' ? 
        "🕘 **मंदिर समय:**\n• सुबह दर्शन: 6:00 AM - 12:00 PM\n• शाम दर्शन: 4:00 PM - 8:30 PM\n• आरती समय: 7:00 AM, 12:00 PM, 7:00 PM\n• विशेष VIP दर्शन: 5:00 AM - 6:00 AM\n\n📞 बुकिंग के लिए: मंदिर प्रशासन को कॉल करें" :
        "🕘 **મંદિર સમય:**\n• સવારે દર્શન: 6:00 AM - 12:00 PM\n• સાંજે દર્શન: 4:00 PM - 8:30 PM\n• આરતી સમય: 7:00 AM, 12:00 PM, 7:00 PM\n• વિશેષ VIP દર્શન: 5:00 AM - 6:00 AM\n\n📞 બુકિંગ માટે: મંદિર વહીવટીતંત્રને કૉલ કરો";
    }
    
    if (category === 'rituals' || lowerQuery.includes('ritual') || lowerQuery.includes('puja') || lowerQuery.includes('prayer')) {
      return getCurrentLanguageCode() === 'en' ? 
        "🙏 **Daily Rituals & Pujas:**\n• Mangala Aarti - 6:00 AM\n• Shringar Puja - 8:00 AM\n• Raj Bhog - 12:00 PM\n• Sandhya Aarti - 7:00 PM\n• Shayan Aarti - 8:30 PM\n\n✨ Special pujas available on request with prior booking." :
        "🙏 **दैनिक अनुष्ठान और पूजा:**\n• मंगला आरती - 6:00 AM\n• श्रृंगार पूजा - 8:00 AM\n• राज भोग - 12:00 PM\n• संध्या आरती - 7:00 PM\n• शयन आरती - 8:30 PM\n\n✨ पूर्व बुकिंग के साथ विशेष पूजा उपलब्ध।";
    }

    return responses.error;
  };

  // Handle sending messages
  const handleSendMessage = async (text: string = inputText) => {
    if (!text.trim()) return;

    setIsLoading(true);
    addUserMessage(text);
    setInputText('');

    try {
      const response = await callTempleGeminiAPI(text, getCurrentLanguageCode());
      addBotMessage(response, undefined, 0.9);
      speakText(response);
      
      toast({
        title: 'Temple Guidance',
        description: 'Your query has been answered with divine wisdom.',
      });
    } catch (error) {
      const responses = TEMPLE_RESPONSES[getCurrentLanguageCode()];
      const errorMessage = responses.networkError;
      addBotMessage(errorMessage);
      speakText(errorMessage);
      
      toast({
        title: 'Connection Error',
        description: 'Using offline temple knowledge.',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Handle quick actions
  const handleQuickAction = async (action: any) => {
    setIsLoading(true);
    addUserMessage(action.text);
    
    try {
      const response = await callTempleGeminiAPI(action.prompt, getCurrentLanguageCode(), action.category);
      addBotMessage(response, action.category, 0.95);
      speakText(response);
      
      toast({
        title: 'Temple Information',
        description: `${action.text} information has been provided.`,
      });
    } catch (error) {
      const responses = TEMPLE_RESPONSES[getCurrentLanguageCode()];
      const errorMessage = responses.error;
      addBotMessage(errorMessage);
      
      toast({
        title: 'Service Unavailable',
        description: 'Using fallback temple information.',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Speech functions
  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      const lang = SUPPORTED_LANGUAGES.find(l => l.code === selectedLanguage);
      
      utterance.lang = lang?.voice || 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };

      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleSpeech = () => {
    if (isSpeaking && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    } else if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
    addBotMessage(TEMPLE_RESPONSES[getCurrentLanguageCode()].greeting);
  };

  const currentLanguage = SUPPORTED_LANGUAGES.find(lang => lang.code === selectedLanguage) || SUPPORTED_LANGUAGES[0];

  return (
    <Card className={cn("temple-assistant-card w-full max-w-4xl mx-auto shadow-2xl border-2 border-amber-400/60", className)}>
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/8 via-orange-500/6 to-yellow-500/4 rounded-lg" />
      
      <CardHeader className="relative pb-6 border-b border-amber-200/50 bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 text-white rounded-t-lg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-800/30 via-red-800/30 to-yellow-800/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.15)_0%,transparent_60%)]" />
        
        {/* Floating Sacred Elements */}
        <div className="absolute top-4 right-6 text-2xl animate-bounce drop-shadow-lg">🪔</div>
        <div className="absolute bottom-4 left-6 text-xl animate-pulse drop-shadow-lg">🕉️</div>
        <div className="absolute top-1/2 right-20 text-lg animate-spin-slow drop-shadow-lg">⭐</div>
        
        <div className="relative flex items-center justify-between">
          <CardTitle className="flex items-center gap-4 text-3xl font-heading font-black">
            <div className="p-3 rounded-xl bg-white/20 border-2 border-white/30 backdrop-blur-sm shadow-xl">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <div>
              <span className="text-white">
                🏛️ Divine Temple Guide
              </span>
              <div className="flex items-center gap-3 mt-2">
                <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 transition-all duration-300 font-bold">
                  🌟 24/7 Available
                </Badge>
                <Badge className="bg-gradient-to-r from-amber-200 to-yellow-200 text-orange-900 border-amber-300 font-black">
                  🤖 AI Powered
                </Badge>
              </div>
            </div>
          </CardTitle>
          
          {/* Language & Controls */}
          <div className="flex items-center gap-3">
            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              <SelectTrigger className="w-40 h-10 bg-white/10 border-white/30 text-white backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                <div className="flex items-center gap-2">
                  <span>{currentLanguage.flag}</span>
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    <div className="flex items-center gap-2">
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleSpeech}
                className="h-10 w-10 bg-white/10 border-white/30 text-white hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                disabled={!isSpeaking && !isPaused}
              >
                {isSpeaking && !isPaused ? <Pause className="h-5 w-5" /> : 
                 isPaused ? <Play className="h-5 w-5" /> : <Volume className="h-5 w-5" />}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={clearChat}
                className="h-10 w-10 bg-white/10 border-white/30 text-white hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
              >
                <RotateCcw className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <CardDescription className="relative text-yellow-100/95 mt-4 text-lg font-bold">
          🙏 Your sacred companion for temple guidance, rituals, timings, and divine wisdom. 
          Ask me anything to enhance your spiritual journey!
        </CardDescription>
      </CardHeader>

      <CardContent className="relative p-6 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          {TEMPLE_QUICK_ACTIONS.map((action) => (
            <Button
              key={action.text}
              variant="outline"
              size="sm"
              onClick={() => handleQuickAction(action)}
              className="h-auto p-4 flex flex-col gap-3 bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 border-2 border-amber-400/60 hover:bg-gradient-to-br hover:from-orange-200 hover:via-red-200 hover:to-yellow-200 hover:border-orange-500/80 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
              disabled={isLoading}
            >
              <div className="p-2 bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 rounded-full text-white shadow-lg">
                <action.icon className="h-5 w-5" />
              </div>
              <span className="text-xs text-center font-black text-orange-900 leading-tight">{action.text}</span>
            </Button>
          ))}
        </div>

        {/* Messages */}
        <ScrollArea className="h-96 mb-6 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 rounded-xl border-2 border-amber-400/60 shadow-lg">
          <div className="p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3 items-start",
                  message.isBot ? "justify-start" : "justify-end"
                )}
              >
                {message.isBot && (
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white text-lg">🪔</span>
                  </div>
                )}
                
                <div
                  className={cn(
                    "max-w-[75%] rounded-2xl p-4 shadow-lg relative",
                    message.isBot
                      ? "bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 border-2 border-amber-400/60 text-orange-900"
                      : "bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 text-white shadow-xl"
                  )}
                >
                  {/* Message bubble tail */}
                  <div className={cn(
                    "absolute top-4 w-0 h-0",
                    message.isBot
                      ? "left-[-8px] border-r-[8px] border-r-amber-400 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent"
                      : "right-[-8px] border-l-[8px] border-l-orange-700 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent"
                  )} />
                  
                  <div className="space-y-3">
                    <div className="whitespace-pre-wrap text-sm leading-relaxed font-bold">
                      {message.text}
                    </div>
                    
                    {message.category && (
                      <Badge className={cn(
                        "text-xs font-bold",
                        message.isBot 
                          ? "bg-gradient-to-r from-orange-200 to-yellow-200 text-orange-800 border-orange-500"
                          : "bg-white/20 text-white border-white/30"
                      )}>
                        {message.category}
                      </Badge>
                    )}
                    
                    <div className={cn(
                      "flex items-center justify-between text-xs font-bold",
                      message.isBot ? "text-orange-700" : "text-yellow-200"
                    )}>
                      <span>{message.timestamp.toLocaleTimeString()}</span>
                      {message.confidence && (
                        <span>Confidence: {Math.round(message.confidence * 100)}%</span>
                      )}
                    </div>
                  </div>
                </div>

                {!message.isBot && (
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-amber-600 via-orange-600 to-red-600 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white text-lg">🙏</span>
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start gap-3 items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-lg">🪔</span>
                </div>
                <div className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 border-2 border-amber-400/60 rounded-2xl p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-orange-700 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-red-700 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-yellow-700 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    <span className="text-sm font-bold text-orange-800 ml-2">
                      {TEMPLE_RESPONSES[getCurrentLanguageCode()].loading}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div ref={messagesEndRef} />
        </ScrollArea>

        {/* Input Area */}
        <div className="flex gap-3 items-end">
          <div className="flex-1 relative">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={getCurrentLanguageCode() === 'en' ? 
                "Ask about temple timings, rituals, facilities..." :
                getCurrentLanguageCode() === 'hi' ? 
                "मंदिर के समय, अनुष्ठान, सुविधाओं के बारे में पूछें..." :
                "મંદિર સમય, અનુષ્ઠાન, સુવિધાઓ વિશે પૂછો..."
              }
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              className="h-12 pr-12 bg-white border-2 border-amber-400/60 focus:border-orange-600 rounded-xl text-orange-900 placeholder:text-orange-600 font-bold shadow-lg transition-all duration-300"
              disabled={isLoading}
            />
            
            <Button
              variant="ghost"
              size="sm"
              onClick={isListening ? stopListening : startListening}
              className={cn(
                "absolute right-2 top-2 h-8 w-8 p-0 rounded-lg transition-all duration-300",
                isListening 
                  ? "bg-red-100 text-red-600 hover:bg-red-200" 
                  : "bg-amber-100 text-orange-600 hover:bg-orange-200"
              )}
              disabled={isLoading}
            >
              <Volume className="h-4 w-4" />
            </Button>
          </div>

          <Button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isLoading}
            className="h-12 px-6 bg-gradient-to-br from-orange-700 via-red-700 to-yellow-700 hover:from-orange-800 hover:via-red-800 hover:to-yellow-800 text-white shadow-xl hover:shadow-2xl transition-all duration-300 rounded-xl font-black transform hover:scale-105"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>

        {/* Status Indicators */}
        <div className="flex justify-between items-center mt-4 text-sm">
          <div className="flex items-center gap-4">
            {isListening && (
              <Badge className="bg-gradient-to-r from-red-100 to-pink-100 text-red-700 border-red-300 animate-pulse font-black">
                🎤 Listening...
              </Badge>
            )}
            {isSpeaking && (
              <Badge className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border-green-300 font-black">
                🔊 Speaking...
              </Badge>
            )}
          </div>
          
          <div className="text-right text-orange-700 font-bold">
            <span>✨ Powered by Gemini AI • Sacred Knowledge Base</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}