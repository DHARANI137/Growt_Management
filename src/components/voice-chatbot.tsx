'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Send, 
  Bot, 
  User, 
  Languages,
  Pause,
  Play,
  RotateCcw,
  HelpCircle as Help,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

// Language configuration
const SUPPORTED_LANGUAGES = [
  { code: 'en-US', name: 'English', flag: '🇬🇧', voice: 'en-US' },
  { code: 'hi-IN', name: 'हिंदी', flag: '🇮🇳', voice: 'hi-IN' },
  { code: 'gu-IN', name: 'ગુજરાતી', flag: '🇮🇳', voice: 'gu-IN' },
  { code: 'ta-IN', name: 'தமிழ்', flag: '🇮🇳', voice: 'ta-IN' },
  { code: 'te-IN', name: 'తెలుగు', flag: '🇮🇳', voice: 'te-IN' },
] as const;

// Temple-specific responses
const TEMPLE_RESPONSES = {
  'en-US': {
    greeting: "🙏 Namaste! I'm your divine assistant. How can I help you with your temple visit today?",
    rituals: "Temple rituals include morning prayers at 6 AM, afternoon aarti at 12 PM, and evening prayers at 7 PM. Special pujas are available upon request.",
    timings: "Temple is open from 5:00 AM to 9:00 PM. Darshan timings: Morning 6-12, Evening 4-8. VIP darshan available from 5-6 AM.",
    facilities: "We have wheelchair access, drinking water, restrooms, prasad counter, and parking facilities. Free WiFi is available.",
    history: "This sacred temple has been a center of devotion for over 1000 years, attracting millions of pilgrims seeking blessings.",
    error: "I apologize, but I couldn't understand that. Please try asking about temple timings, rituals, facilities, or history."
  },
  'hi-IN': {
    greeting: "🙏 नमस्ते! मैं आपका दिव्य सहायक हूँ। आज मंदिर की यात्रा में आपकी कैसे सहायता कर सकता हूँ?",
    rituals: "मंदिर की रीति-रिवाज़ों में सुबह 6 बजे प्रार्थना, दोपहर 12 बजे आरती, और शाम 7 बजे संध्या आरती शामिल है।",
    timings: "मंदिर सुबह 5:00 से रात 9:00 बजे तक खुला रहता है। दर्शन समय: सुबह 6-12, शाम 4-8। विशेष दर्शन 5-6 बजे।",
    facilities: "व्हीलचेयर सुविधा, पेयजल, शौचालय, प्रसाद काउंटर और पार्किंग उपलब्ध है। मुफ्त WiFi भी है।",
    history: "यह पवित्र मंदिर 1000 से अधिक वर्षों से भक्ति का केंद्र रहा है।",
    error: "क्षमा करें, मैं समझ नहीं पाया। कृपया मंदिर के समय, रीति-रिवाज़, सुविधाओं के बारे में पूछें।"
  },
  'gu-IN': {
    greeting: "🙏 નમસ્તે! હું તમારો દિવ્ય સહાયક છું। આજે મંદિર મુલાકાતમાં કેવી રીતે મદદ કરી શકું?",
    rituals: "મંદિરના વિધિ-વિધાનમાં સવારે 6 વાગે પ્રાર્થના, બપોરે 12 વાગે આરતી અને સાંજે 7 વાગે સંધ્યા આરતી છે।",
    timings: "મંદિર સવારે 5:00 થી રાત્રે 9:00 વાગ્યા સુધી ખુલ્લું રહે છે। દર્શન સમય: સવારે 6-12, સાંજે 4-8।",
    facilities: "વ્હીલચેર સુવિધા, પીવાનું પાણી, શૌચાલય, પ્રસાદ કાઉન્ટર અને પાર્કિંગ ઉપલબ્ધ છે।",
    history: "આ પવિત્ર મંદિર 1000 વર્ષથી વધુ સમયથી ભક્તિનું કેન્દ્ર છે।",
    error: "માફ કરશો, હું સમજી શક્યો નથી. મંદિરનો સમય, વિધિ-વિધાન, સુવિધાઓ વિશે પૂછો."
  }
};

interface ChatMessage {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  language: string;
}

interface VoiceChatbotProps {
  className?: string;
}

export default function VoiceChatbot({ className }: VoiceChatbotProps) {
  // State management
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('en-US');
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Refs
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { toast } = useToast();

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      if (recognitionRef.current) {
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = selectedLanguage;

        recognitionRef.current.onresult = (event) => {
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
      addBotMessage(TEMPLE_RESPONSES[selectedLanguage as keyof typeof TEMPLE_RESPONSES]?.greeting || TEMPLE_RESPONSES['en-US'].greeting);
    }
  }, [selectedLanguage]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Language change handler
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = selectedLanguage;
    }
  }, [selectedLanguage]);

  const addBotMessage = (text: string) => {
    const message: ChatMessage = {
      id: Date.now().toString(),
      text,
      isBot: true,
      timestamp: new Date(),
      language: selectedLanguage
    };
    setMessages(prev => [...prev, message]);
  };

  const addUserMessage = (text: string) => {
    const message: ChatMessage = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date(),
      language: selectedLanguage
    };
    setMessages(prev => [...prev, message]);
  };

  const getTemplateResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    const responses = TEMPLE_RESPONSES[selectedLanguage as keyof typeof TEMPLE_RESPONSES] || TEMPLE_RESPONSES['en-US'];
    
    if (input.includes('ritual') || input.includes('puja') || input.includes('prayer') || input.includes('विधि') || input.includes('પૂજા')) {
      return responses.rituals;
    } else if (input.includes('time') || input.includes('timing') || input.includes('open') || input.includes('समय') || input.includes('સમય')) {
      return responses.timings;
    } else if (input.includes('facility') || input.includes('amenity') || input.includes('toilet') || input.includes('सुविधा') || input.includes('સુવિધા')) {
      return responses.facilities;
    } else if (input.includes('history') || input.includes('story') || input.includes('इतिहास') || input.includes('ઇતિહાસ')) {
      return responses.history;
    } else {
      return responses.error;
    }
  };

  const handleSendMessage = async (text: string = inputText) => {
    if (!text.trim()) return;

    setIsLoading(true);
    addUserMessage(text);
    setInputText('');

    // Simulate API call delay
    setTimeout(() => {
      const response = getTemplateResponse(text);
      addBotMessage(response);
      speakText(response);
      setIsLoading(false);
    }, 1000);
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
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = selectedLanguage;
      utterance.rate = 0.9;
      utterance.pitch = 1;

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
    addBotMessage(TEMPLE_RESPONSES[selectedLanguage as keyof typeof TEMPLE_RESPONSES]?.greeting || TEMPLE_RESPONSES['en-US'].greeting);
  };

  const currentLanguage = SUPPORTED_LANGUAGES.find(lang => lang.code === selectedLanguage) || SUPPORTED_LANGUAGES[0];

  return (
    <Card className={cn("glass-card w-full max-w-2xl mx-auto shadow-2xl", className)}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-3 text-2xl font-headline">
            <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg">
              <Bot className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Divine Assistant
              </span>
              <p className="text-sm text-muted-foreground font-normal">
                Ask me about temple services, rituals & timings
              </p>
            </div>
          </CardTitle>
          
          {/* Language Selector */}
          <div className="flex items-center gap-2">
            <Languages className="h-4 w-4 text-muted-foreground" />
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
          </div>
        </div>

        {/* Control Panel */}
        <div className="flex items-center justify-between pt-4 border-t border-border/30">
          <div className="flex items-center gap-2">
            <Badge variant={isListening ? "default" : "secondary"} className="px-3 py-1">
              {isListening ? "🎤 Listening..." : "🤖 Ready to help"}
            </Badge>
            {isSpeaking && (
              <Badge variant="outline" className="px-3 py-1 text-blue-600 border-blue-200 bg-blue-50">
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
        <ScrollArea className="h-96 w-full rounded-lg border bg-gradient-to-b from-muted/30 to-muted/10 p-4">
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
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                  </div>
                )}
                
                <div
                  className={cn(
                    "rounded-2xl px-4 py-3 shadow-md",
                    message.isBot
                      ? "bg-card border border-border text-card-foreground"
                      : "bg-gradient-to-r from-primary to-accent text-primary-foreground"
                  )}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>

                {!message.isBot && (
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                      <User className="h-4 w-4 text-primary-foreground" />
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-3 max-w-[85%]">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-white animate-pulse" />
                  </div>
                </div>
                <div className="bg-card border border-border rounded-2xl px-4 py-3 shadow-md">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="flex gap-2">
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={`Ask me anything in ${currentLanguage.name}...`}
              className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
              disabled={isListening || isLoading}
            />
            <Button
              onClick={() => handleSendMessage()}
              disabled={!inputText.trim() || isLoading}
              className="px-4 py-3 h-auto btn-gradient-primary"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Voice Controls */}
        <div className="flex items-center justify-center gap-3 pt-2 border-t border-border/30">
          <Button
            onClick={isListening ? stopListening : startListening}
            variant={isListening ? "destructive" : "default"}
            size="lg"
            className={cn(
              "px-6 py-3 rounded-full transition-all duration-300",
              isListening 
                ? "bg-red-500 hover:bg-red-600 animate-pulse" 
                : "btn-gradient-secondary hover:scale-105"
            )}
          >
            {isListening ? <MicOff className="h-5 w-5 mr-2" /> : <Mic className="h-5 w-5 mr-2" />}
            {isListening ? 'Stop Listening' : 'Start Voice'}
          </Button>

          {isSpeaking && (
            <Button
              onClick={toggleSpeech}
              variant="outline"
              size="lg"
              className="px-6 py-3 rounded-full border-blue-200 text-blue-600 hover:bg-blue-50"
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
            <VolumeX className="h-5 w-5" />
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2">
          {[
            { text: 'Temple Timings', icon: '🕘' },
            { text: 'Daily Rituals', icon: '🙏' },
            { text: 'Facilities', icon: '🏛️' },
            { text: 'Temple History', icon: '📜' }
          ].map((action) => (
            <Button
              key={action.text}
              variant="outline"
              size="sm"
              onClick={() => handleSendMessage(action.text)}
              className="h-auto p-3 flex flex-col gap-1 hover:bg-accent/10"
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