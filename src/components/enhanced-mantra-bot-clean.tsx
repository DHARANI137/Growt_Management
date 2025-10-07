'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Volume2,
  VolumeX,
  Send,
  Sparkles,
  User,
  Loader2,
  Mic,
  MicOff,
  Play,
  Pause,
  StopCircle,
  RotateCcw,
  Heart,
  Star,
  Clock,
  Globe
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Types
interface MantraResponse {
  id: string;
  text: string;
  translation: string;
  pronunciation: string;
  benefits: string[];
  category: string;
  language: string;
}

interface ChatMessage {
  id: string;
  text: string;
  type: 'user' | 'bot';
  timestamp: Date;
  mantra?: MantraResponse;
  suggestions?: string[];
}

interface EnhancedMantraBotProps {
  className?: string;
}

// Constants
const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'sa', name: 'Sanskrit', flag: '🕉️' },
  { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', flag: '🇮🇳' }
];

const MANTRA_CATEGORIES = [
  { id: 'all', name: 'All Mantras', icon: '🕉️', color: 'from-orange-500 to-pink-500' },
  { id: 'peace', name: 'Peace & Calm', icon: '☮️', color: 'from-blue-500 to-cyan-500' },
  { id: 'protection', name: 'Protection', icon: '🛡️', color: 'from-green-500 to-emerald-500' },
  { id: 'success', name: 'Success & Prosperity', icon: '💰', color: 'from-yellow-500 to-orange-500' },
  { id: 'health', name: 'Health & Healing', icon: '🌿', color: 'from-green-400 to-blue-500' },
  { id: 'love', name: 'Love & Relationships', icon: '💕', color: 'from-pink-500 to-rose-500' },
  { id: 'wisdom', name: 'Wisdom & Knowledge', icon: '📚', color: 'from-purple-500 to-indigo-500' },
  { id: 'spiritual', name: 'Spiritual Growth', icon: '🌟', color: 'from-violet-500 to-purple-500' },
  { id: 'morning', name: 'Morning Prayers', icon: '🌅', color: 'from-yellow-400 to-orange-500' },
  { id: 'evening', name: 'Evening Prayers', icon: '🌙', color: 'from-indigo-500 to-purple-500' },
  { id: 'meditation', name: 'Meditation & Mindfulness', icon: '🧘‍♂️', color: 'from-indigo-500 to-purple-500' }
];

const CONTEXTUAL_SUGGESTIONS = [
  { text: "I need peace in my life", icon: "☮️", category: "peace" },
  { text: "Help me with success", icon: "💰", category: "success" },
  { text: "I want protection", icon: "🛡️", category: "protection" },
  { text: "Show me healing mantras", icon: "🌿", category: "health" },
  { text: "Love and relationship guidance", icon: "💕", category: "love" },
  { text: "I seek wisdom", icon: "📚", category: "wisdom" },
  { text: "Spiritual growth mantras", icon: "🌟", category: "spiritual" },
  { text: "Morning prayer routine", icon: "🌅", category: "morning" },
  { text: "Evening devotional mantras", icon: "🌙", category: "evening" },
  { text: "Mantras for meditation please", icon: "🧘‍♂️", category: "meditation" }
];

// Mock API Service
class MantraAPIService {
  private static instance: MantraAPIService;
  private mantras: MantraResponse[] = [
    {
      id: '1',
      text: 'ॐ शांति शांति शांति:',
      translation: 'Om Peace Peace Peace',
      pronunciation: 'Om Shanti Shanti Shanti',
      benefits: ['Brings inner peace', 'Reduces stress', 'Calms the mind'],
      category: 'peace',
      language: 'sa'
    },
    {
      id: '2',
      text: 'ॐ गं गणपतये नम:',
      translation: 'Om Gam Ganapataye Namaha',
      pronunciation: 'Om Gam Ganapataye Namaha',
      benefits: ['Removes obstacles', 'Brings success', 'New beginnings'],
      category: 'success',
      language: 'sa'
    },
    {
      id: '3',
      text: 'ॐ नमो भगवते वासुदेवाय',
      translation: 'Om Namo Bhagavate Vasudevaya',
      pronunciation: 'Om Namo Bhagavate Vasudevaya',
      benefits: ['Protection', 'Divine grace', 'Spiritual growth'],
      category: 'protection',
      language: 'sa'
    }
  ];

  static getInstance(): MantraAPIService {
    if (!MantraAPIService.instance) {
      MantraAPIService.instance = new MantraAPIService();
    }
    return MantraAPIService.instance;
  }

  async searchMantras(query: string, category?: string): Promise<MantraResponse[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let filtered = this.mantras;
    
    if (category && category !== 'all') {
      filtered = filtered.filter(mantra => mantra.category === category);
    }
    
    if (query) {
      const searchTerm = query.toLowerCase();
      filtered = filtered.filter(mantra =>
        mantra.text.toLowerCase().includes(searchTerm) ||
        mantra.translation.toLowerCase().includes(searchTerm) ||
        mantra.benefits.some(benefit => benefit.toLowerCase().includes(searchTerm))
      );
    }
    
    return filtered;
  }

  async getMockMantras(category: string): Promise<MantraResponse[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const mantras = {
      peace: [
        {
          id: `peace_${Date.now()}_1`,
          text: 'ॐ शांति शांति शांति:',
          translation: 'Om Peace Peace Peace',
          pronunciation: 'Om Shanti Shanti Shanti',
          benefits: ['Brings inner peace', 'Reduces stress', 'Calms the mind'],
          category: 'peace',
          language: 'sa'
        }
      ],
      health: [
        {
          id: `health_${Date.now()}_1`,
          text: 'ॐ त्र्यम्बकं यजामहे',
          translation: 'We worship the three-eyed Lord Shiva',
          pronunciation: 'Om Tryambakam Yajamahe',
          benefits: ['Promotes healing', 'Increases vitality', 'Protects from diseases'],
          category: 'health',
          language: 'sa'
        }
      ],
      morning: [
        {
          id: `morning_${Date.now()}_1`,
          text: 'ॐ सूर्याय नमः',
          translation: 'Salutations to the Sun God',
          pronunciation: 'Om Suryaya Namah',
          benefits: ['Energizes the body', 'Boosts confidence', 'Provides spiritual illumination'],
          category: 'morning',
          language: 'sa'
        }
      ]
    };

    return mantras[category] || mantras.peace || [];
  }

  async getMantraMeaning(mantraId: string): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return "Detailed meaning and commentary about this sacred mantra...";
  }

  async getChantingAudio(mantraId: string): Promise<string | null> {
    // This would return actual audio URL from the API
    return null; // For now, we'll simulate no audio available
  }
}

export default function EnhancedMantraBot({ className }: EnhancedMantraBotProps) {
  // State management
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('en');
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [mantraService] = useState(() => MantraAPIService.getInstance());

  // Refs
  const recognitionRef = useRef<any | null>(null);
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { toast } = useToast();

  // Initialize welcome message
  useEffect(() => {
    const welcomeMessage: ChatMessage = {
      id: 'welcome',
      text: 'Namaste! 🙏 Welcome to the Enhanced Mantra Bot. I can help you discover sacred mantras for peace, protection, success, health, and spiritual growth. Choose a category below or ask me anything!',
      type: 'bot',
      timestamp: new Date(),
      suggestions: CONTEXTUAL_SUGGESTIONS.slice(0, 4).map(s => s.text)
    };
    setMessages([welcomeMessage]);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle sending messages
  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      text: inputText,
      type: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await mantraService.searchMantras(inputText, selectedCategory);
      
      if (response.length > 0) {
        const selectedMantra = response[0];
        const botMessage: ChatMessage = {
          id: `bot_${Date.now()}`,
          text: `Here's a perfect mantra for you: "${selectedMantra.translation}". This sacred chant helps with ${selectedMantra.benefits.join(', ').toLowerCase()}.`,
          type: 'bot',
          timestamp: new Date(),
          mantra: selectedMantra,
          suggestions: [
            "Play audio for this mantra",
            "Show me more mantras",
            "Explain the meaning",
            "How do I chant this?"
          ]
        };
        setMessages(prev => [...prev, botMessage]);
      } else {
        const fallbackMessage: ChatMessage = {
          id: `bot_${Date.now()}`,
          text: "I understand you're looking for spiritual guidance. Let me suggest some powerful mantras that might help you.",
          type: 'bot',
          timestamp: new Date(),
          suggestions: CONTEXTUAL_SUGGESTIONS.slice(0, 6).map(s => s.text)
        };
        setMessages(prev => [...prev, fallbackMessage]);
      }
    } catch (error) {
      console.error('Error processing message:', error);
      const errorMessage: ChatMessage = {
        id: `bot_${Date.now()}`,
        text: "I apologize, but I'm having trouble processing your request right now. Please try again.",
        type: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    }

    setIsLoading(false);
  };

  // Handle category selection
  const handleCategorySelect = async (category: any) => {
    setIsLoading(true);
    
    try {
      const mantras = await mantraService.getMockMantras(category.id);
      
      if (mantras.length > 0) {
        const selectedMantra = mantras[0];
        const botMessage: ChatMessage = {
          id: `bot_${Date.now()}`,
          text: `Perfect! Here's a beautiful ${category.name.toLowerCase()} mantra for you. "${selectedMantra.translation}" - ${selectedMantra.benefits.join(', ').toLowerCase()}.`,
          type: 'bot',
          timestamp: new Date(),
          mantra: selectedMantra,
          suggestions: [
            "Play audio for this mantra",
            `More ${category.name.toLowerCase()} mantras`,
            "Explain how to chant this",
            "Show me the benefits"
          ]
        };

        setMessages(prev => [...prev, botMessage]);
        
        toast({
          title: `${category.icon} ${category.name}`,
          description: "Found a perfect mantra for you!",
        });
      }
    } catch (error) {
      console.error('Error getting category mantras:', error);
      toast({
        title: "Error",
        description: "Unable to load mantras for this category.",
        variant: "destructive"
      });
    }
    
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card className={`w-full max-w-4xl mx-auto ${className}`}>
      <CardHeader className="border-b bg-gradient-to-r from-orange-50 to-pink-50">
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-orange-500" />
          Enhanced Mantra Bot
          <Badge variant="secondary" className="ml-auto">
            AI Powered
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-0">
        <Tabs defaultValue="chat" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="chat">Chat Interface</TabsTrigger>
            <TabsTrigger value="categories">Browse Categories</TabsTrigger>
          </TabsList>
          
          <TabsContent value="chat" className="p-4">
            <div className="flex flex-col h-[500px]">
              {/* Messages Area */}
              <ScrollArea className="flex-1 pr-4 mb-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        message.type === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {message.type === 'bot' && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-4 h-4 text-white" />
                        </div>
                      )}
                      
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.type === 'user'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        
                        {message.mantra && (
                          <div className="mt-3 p-3 bg-white rounded-lg border-l-4 border-orange-500">
                            <div className="space-y-2">
                              <p className="font-medium text-lg">{message.mantra.text}</p>
                              <p className="text-sm text-gray-600 italic">{message.mantra.pronunciation}</p>
                              <p className="text-sm">{message.mantra.translation}</p>
                              <div className="flex flex-wrap gap-1">
                                {message.mantra.benefits.map((benefit, idx) => (
                                  <Badge key={idx} variant="outline" className="text-xs">
                                    {benefit}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {message.suggestions && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {message.suggestions.map((suggestion, idx) => (
                              <Button
                                key={idx}
                                variant="outline"
                                size="sm"
                                className="text-xs"
                                onClick={() => {
                                  setInputText(suggestion);
                                }}
                              >
                                {suggestion}
                              </Button>
                            ))}
                          </div>
                        )}
                        
                        <p className="text-xs opacity-60 mt-2">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                      
                      {message.type === 'user' && (
                        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="flex gap-3 justify-start">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                        <Loader2 className="w-4 h-4 text-white animate-spin" />
                      </div>
                      <div className="bg-gray-100 rounded-lg p-3">
                        <p className="text-sm text-gray-600">Finding the perfect mantra for you...</p>
                      </div>
                    </div>
                  )}
                </div>
                <div ref={messagesEndRef} />
              </ScrollArea>
              
              {/* Input Area */}
              <div className="flex gap-2">
                <Input
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask for mantras, spiritual guidance, or peace..."
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim() || isLoading}
                  className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="categories" className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MANTRA_CATEGORIES.map((category) => (
                <Card
                  key={category.id}
                  className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
                  onClick={() => handleCategorySelect(category)}
                >
                  <CardContent className="p-4">
                    <div className={`w-full h-32 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-3`}>
                      <span className="text-4xl">{category.icon}</span>
                    </div>
                    <h3 className="font-semibold text-center text-sm">{category.name}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}