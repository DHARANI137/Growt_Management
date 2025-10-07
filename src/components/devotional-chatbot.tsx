'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { 
  Volume, 
  Send, 
  Sparkles, 
  User, 
  Pause,
  Play,
  RotateCcw,
  Heart,
  Flame,
  Star
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

// Supported languages for devotional chatbot
const DEVOTIONAL_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧', voice: 'en-US' },
  { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳', voice: 'gu-IN' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳', voice: 'hi-IN' },
  { code: 'sa', name: 'संस्कृत', flag: '🕉️', voice: 'hi-IN' }, // Sanskrit using Hindi voice
] as const;

// Devotional responses and mantras
const DEVOTIONAL_RESPONSES = {
  'en': {
    greeting: "🙏 Om Namah Shivaya! I'm your devotional guide. Ask me about mantras, rituals, or spiritual practices.",
    mantras: "Here are some powerful mantras for you:",
    rituals: "Let me guide you through the sacred rituals:",
    meditation: "Meditation practices for inner peace:",
    festivals: "Sacred festivals and their significance:",
    error: "I apologize, but I couldn't understand. Please ask about mantras, rituals, meditation, or festivals.",
    loading: "Seeking divine wisdom...",
    apiError: "Divine knowledge is temporarily unavailable. Please try again."
  },
  'gu': {
    greeting: "🙏 ઓમ નમઃ શિવાય! હું તમારો આધ્યાત્મિક માર્ગદર્શક છું. મંત્રો, વિધિઓ અથવા આધ્યાત્મિક પ્રથાઓ વિશે પૂછો.",
    mantras: "તમારા માટે કેટલાક શક્તિશાળી મંત્રો:",
    rituals: "પવિત્ર વિધિઓ દ્વારા હું તમને માર્ગદર્શન આપું છું:",
    meditation: "આંતરિક શાંતિ માટે ધ્યાન પ્રથાઓ:",
    festivals: "પવિત્ર તહેવારો અને તેમનું મહત્વ:",
    error: "માફ કરશો, હું સમજી શક્યો નથી. કૃપા કરીને મંત્રો, વિધિઓ, ધ્યાન અથવા તહેવારો વિશે પૂછો.",
    loading: "દિવ્ય જ્ઞાન માંગી રહ્યાં છીએ...",
    apiError: "દિવ્ય જ્ઞાન અસ્થાયી રૂપે અનુપલબ્ધ છે. કૃપા કરીને ફરી પ્રયાસ કરો."
  },
  'hi': {
    greeting: "🙏 ॐ नमः शिवाय! मैं आपका आध्यात्मिक मार्गदर्शक हूँ। मंत्र, विधि या आध्यात्मिक प्रथाओं के बारे में पूछें।",
    mantras: "आपके लिए कुछ शक्तिशाली मंत्र:",
    rituals: "पवित्र विधियों के माध्यम से मैं आपका मार्गदर्शन करता हूँ:",
    meditation: "आंतरिक शांति के लिए ध्यान प्रथाएं:",
    festivals: "पवित्र त्योहार और उनका महत्व:",
    error: "माफ करें, मैं समझ नहीं पाया। कृपया मंत्र, विधि, ध्यान या त्योहारों के बारे में पूछें।",
    loading: "दिव्य ज्ञान की खोज कर रहे हैं...",
    apiError: "दिव्य ज्ञान अस्थायी रूप से अनुपलब्ध है। कृपया फिर से प्रयास करें।"
  },
  'sa': {
    greeting: "🕉️ ॐ नमो भगवते वासुदेवाय! मैं आपका आध्यात्मिक मार्गदर्शक हूँ।",
    mantras: "शक्तिशाली मंत्र:",
    rituals: "पवित्र विधि:",
    meditation: "ध्यान साधना:",
    festivals: "पवित्र पर्व:",
    error: "कृपया मंत्र, विधि अथवा उत्सव विषयक प्रश्न करें।",
    loading: "दिव्य ज्ञान प्राप्ति...",
    apiError: "दिव्य ज्ञान अनुपलब्ध। पुनः प्रयास करें।"
  }
};

// Quick action buttons for devotional content
const DEVOTIONAL_ACTIONS = [
  { text: 'Daily Mantras', icon: '🕉️', category: 'mantras' },
  { text: 'Morning Prayers', icon: '🌅', category: 'rituals' },
  { text: 'Meditation Guide', icon: '🧘‍♀️', category: 'meditation' },
  { text: 'Festival Calendar', icon: '📅', category: 'festivals' }
];

interface DevotionalMessage {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  language: string;
  category?: string;
}

interface DevotionalChatbotProps {
  className?: string;
}

export default function DevotionalChatbot({ className }: DevotionalChatbotProps) {
  // State management
  const [messages, setMessages] = useState<DevotionalMessage[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('en');
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Refs
  const recognitionRef = useRef<any | null>(null);
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { toast } = useToast();

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      if (recognitionRef.current) {
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = DEVOTIONAL_LANGUAGES.find(lang => lang.code === selectedLanguage)?.voice || 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputText(transcript);
          handleSendMessage(transcript);
        };

        recognitionRef.current.onerror = () => {
          setIsListening(false);
          toast({
            title: 'Voice Recognition Error',
            description: 'Please try speaking again or check your microphone.',
            variant: 'destructive'
          });
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }

    // Add initial greeting
    if (messages.length === 0) {
      addBotMessage(DEVOTIONAL_RESPONSES[selectedLanguage as keyof typeof DEVOTIONAL_RESPONSES]?.greeting || DEVOTIONAL_RESPONSES['en'].greeting);
    }
  }, [selectedLanguage]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Language change handler
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = DEVOTIONAL_LANGUAGES.find(lang => lang.code === selectedLanguage)?.voice || 'en-US';
    }
  }, [selectedLanguage]);

  const addBotMessage = (text: string, category?: string) => {
    const message: DevotionalMessage = {
      id: Date.now().toString(),
      text,
      isBot: true,
      timestamp: new Date(),
      language: selectedLanguage,
      category
    };
    setMessages(prev => [...prev, message]);
  };

  const addUserMessage = (text: string) => {
    const message: DevotionalMessage = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date(),
      language: selectedLanguage
    };
    setMessages(prev => [...prev, message]);
  };

  const callAstrologyAPI = async (query: string, language: string): Promise<string> => {
    try {
      // Call the devotional chat API with proper credentials
      const response = await fetch('/api/devotional-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: query,
          language: language,
          userId: '645543',
          apiKey: 'ed713b08a0624339af30cf53af609cde30065343'
        }),
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      return data.response || data.message || 'Divine guidance received.';
    } catch (error) {
      console.error('Astrology API error:', error);
      return DEVOTIONAL_RESPONSES[language as keyof typeof DEVOTIONAL_RESPONSES]?.apiError || 
             DEVOTIONAL_RESPONSES['en'].apiError;
    }
  };

  const getDevotionalResponse = async (userInput: string): Promise<string> => {
    const input = userInput.toLowerCase();
    const responses = DEVOTIONAL_RESPONSES[selectedLanguage as keyof typeof DEVOTIONAL_RESPONSES] || DEVOTIONAL_RESPONSES['en'];
    
    // Check for mantra-related queries
    if (input.includes('mantra') || input.includes('chant') || input.includes('मंत्र') || input.includes('મંત્ર')) {
      return await callAstrologyAPI(`Get mantras for: ${userInput}`, selectedLanguage);
    }
    // Check for ritual queries
    else if (input.includes('ritual') || input.includes('puja') || input.includes('prayer') || input.includes('पूजा') || input.includes('પૂજા')) {
      return await callAstrologyAPI(`Get rituals for: ${userInput}`, selectedLanguage);
    }
    // Check for meditation queries
    else if (input.includes('meditation') || input.includes('dhyana') || input.includes('ध्यान') || input.includes('ધ્યાન')) {
      return await callAstrologyAPI(`Get meditation guidance for: ${userInput}`, selectedLanguage);
    }
    // Check for festival queries
    else if (input.includes('festival') || input.includes('celebration') || input.includes('त्योहार') || input.includes('તહેવાર')) {
      return await callAstrologyAPI(`Get festival information for: ${userInput}`, selectedLanguage);
    }
    else {
      return responses.error;
    }
  };

  const handleSendMessage = async (text: string = inputText) => {
    if (!text.trim()) return;

    setIsLoading(true);
    addUserMessage(text);
    setInputText('');

    try {
      const response = await getDevotionalResponse(text);
      addBotMessage(response);
      speakText(response);
    } catch (error) {
      const errorMessage = DEVOTIONAL_RESPONSES[selectedLanguage as keyof typeof DEVOTIONAL_RESPONSES]?.apiError || 
                          DEVOTIONAL_RESPONSES['en'].apiError;
      addBotMessage(errorMessage);
      speakText(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = async (action: typeof DEVOTIONAL_ACTIONS[0]) => {
    const responses = DEVOTIONAL_RESPONSES[selectedLanguage as keyof typeof DEVOTIONAL_RESPONSES] || DEVOTIONAL_RESPONSES['en'];
    
    setIsLoading(true);
    addUserMessage(action.text);
    
    try {
      // Create specific query for the action
      let query = '';
      switch (action.category) {
        case 'mantras':
          query = `Give me daily mantras for spiritual practice`;
          break;
        case 'rituals':
          query = `Show me morning prayer rituals and procedures`;
          break;
        case 'meditation':
          query = `Provide meditation guidance and techniques`;
          break;
        case 'festivals':
          query = `Tell me about current and upcoming festivals`;
          break;
        default:
          query = action.text;
      }
      
      const response = await callAstrologyAPI(query, selectedLanguage);
      addBotMessage(response, action.category);
      speakText(response);
      
      // Show success toast
      toast({
        title: 'Divine Guidance Received',
        description: `${action.text} information has been provided.`,
      });
    } catch (error) {
      const errorMessage = responses.apiError;
      addBotMessage(errorMessage);
      toast({
        title: 'Connection Issue',
        description: 'Using offline devotional knowledge.',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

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
      const selectedLang = DEVOTIONAL_LANGUAGES.find(lang => lang.code === selectedLanguage);
      utterance.lang = selectedLang?.voice || 'en-US';
      utterance.rate = 0.8;
      utterance.pitch = 1.1; // Slightly higher pitch for devotional content

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };

      synthesisRef.current = utterance;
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
    const greeting = DEVOTIONAL_RESPONSES[selectedLanguage as keyof typeof DEVOTIONAL_RESPONSES]?.greeting || 
                    DEVOTIONAL_RESPONSES['en'].greeting;
    addBotMessage(greeting);
  };

  const currentLanguage = DEVOTIONAL_LANGUAGES.find(lang => lang.code === selectedLanguage) || DEVOTIONAL_LANGUAGES[0];

  return (
    <Card className={cn("glass-card w-full max-w-2xl mx-auto shadow-2xl border-orange-200/30", className)}>
      <CardHeader className="pb-4 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-3 text-2xl font-headline">
            <div className="p-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 shadow-lg">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Devotional Guide
              </span>
              <p className="text-sm text-muted-foreground font-normal">
                Your spiritual companion for mantras & rituals
              </p>
            </div>
          </CardTitle>
          
          {/* Language Selector */}
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-muted-foreground" />
            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              <SelectTrigger className="w-32 h-10">
                <SelectValue>
                  <div className="flex items-center gap-2">
                    <span>{currentLanguage.flag}</span>
                    <span className="text-sm">{currentLanguage.name}</span>
                  </div>
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {DEVOTIONAL_LANGUAGES.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    <div className="flex items-center gap-2">
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Status Panel */}
        <div className="flex items-center justify-between pt-4 border-t border-orange-200/30">
          <div className="flex items-center gap-2">
            <Badge variant={isListening ? "default" : "secondary"} className="px-3 py-1 bg-orange-100 text-orange-800">
              {isListening ? "🎤 Listening..." : "🕉️ Ready to guide"}
            </Badge>
            {isSpeaking && (
              <Badge variant="outline" className="px-3 py-1 text-orange-600 border-orange-200 bg-orange-50">
                {isPaused ? "⏸️ Paused" : "🔊 Speaking"}
              </Badge>
            )}
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={clearChat}
            className="text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Clear
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Chat Messages */}
        <ScrollArea className="h-96 w-full rounded-lg border bg-gradient-to-b from-orange-50/30 to-red-50/10 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3 max-w-[85%]",
                  message.isBot ? "justify-start" : "justify-end ml-auto"
                )}
              >
                {message.isBot && (
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                      <Heart className="h-4 w-4 text-white" />
                    </div>
                  </div>
                )}
                
                <div
                  className={cn(
                    "rounded-2xl px-4 py-3 shadow-lg",
                    message.isBot
                      ? "bg-gradient-to-r from-saffron/15 to-temple-gold/20 border border-saffron/40 text-foreground temple-card"
                      : "bg-gradient-to-r from-sacred-blue to-divine-teal text-white shadow-divine"
                  )}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>

                {!message.isBot && (
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-3 max-w-[85%]">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                    <Heart className="h-4 w-4 text-white animate-pulse" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-saffron/15 to-temple-gold/20 border border-saffron/40 rounded-2xl px-4 py-3 shadow-lg temple-card">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-orange-500 animate-spin" />
                    <span className="text-sm text-orange-600">
                      {DEVOTIONAL_RESPONSES[selectedLanguage as keyof typeof DEVOTIONAL_RESPONSES]?.loading || 
                       DEVOTIONAL_RESPONSES['en'].loading}
                    </span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="flex gap-2">
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={`Ask about mantras, rituals in ${currentLanguage.name}...`}
            className="flex-1 border-orange-200 focus:border-orange-400"
            disabled={isListening || isLoading}
          />
          <Button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isLoading}
            className="px-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>

        {/* Voice Controls */}
        <div className="flex items-center justify-center gap-3 pt-2 border-t border-orange-200/30">
          <Button
            onClick={isListening ? stopListening : startListening}
            variant={isListening ? "destructive" : "default"}
            size="lg"
            className={cn(
              "px-6 py-3 rounded-full transition-all duration-300",
              isListening 
                ? "bg-red-500 hover:bg-red-600 animate-pulse" 
                : "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 hover:scale-105"
            )}
          >
            {isListening ? <Volume className="h-5 w-5 mr-2" /> : <Volume className="h-5 w-5 mr-2" />}
            {isListening ? 'Stop Listening' : 'Start Voice'}
          </Button>

          {isSpeaking && (
            <Button
              onClick={toggleSpeech}
              variant="outline"
              size="lg"
              className="px-6 py-3 rounded-full border-orange-200 text-orange-600 hover:bg-orange-50"
            >
              {isPaused ? <Play className="h-5 w-5 mr-2" /> : <Pause className="h-5 w-5 mr-2" />}
              {isPaused ? 'Resume' : 'Pause'}
            </Button>
          )}

          <Button
            onClick={() => {
              window.speechSynthesis.cancel();
              setIsSpeaking(false);
              setIsPaused(false);
            }}
            variant="ghost"
            size="lg"
            className="px-4 py-3 rounded-full text-muted-foreground hover:text-foreground"
            disabled={!isSpeaking}
          >
            <Volume className="h-5 w-5" />
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2">
          {DEVOTIONAL_ACTIONS.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={() => handleQuickAction(action)}
              className="h-auto p-3 flex flex-col gap-1 hover:bg-orange-50 border-orange-200 hover:border-orange-300"
              disabled={isLoading}
            >
              <span className="text-lg">{action.icon}</span>
              <span className="text-xs">{action.text}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}