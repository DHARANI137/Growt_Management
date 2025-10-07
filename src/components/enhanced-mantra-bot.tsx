'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EnhancedMantraBotProps {
  className?: string;
}

export default function EnhancedMantraBot({ className }: EnhancedMantraBotProps) {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, text: ' Welcome to Enhanced MantraBot! Ask me about mantras.', type: 'bot' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    setMessages(prev => [...prev, 
      { id: Date.now(), text: inputText, type: 'user' },
      { id: Date.now() + 1, text: ' Here is a sacred mantra: ॐ शत शत शत:', type: 'bot' }
    ]);
    setInputText('');
  };

  return (
    <div className={cn("flex flex-col h-full bg-gradient-to-br from-orange-50 to-red-50 rounded-lg border-2 border-orange-200", className)}>
      <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-t-lg">
        <CardTitle className="text-xl font-bold flex items-center">
           Enhanced MantraBot
        </CardTitle>
      </CardHeader>
      
      <div className="flex-1 p-4 space-y-4">
        <div className="flex-1 space-y-2 max-h-96 overflow-y-auto">
          {messages.map((msg: any) => (
            <div key={msg.id} className={`p-3 rounded-lg ${msg.type === 'user' ? 'bg-orange-500 text-white ml-12' : 'bg-white border border-orange-200 mr-12'}`}>
              {msg.text}
            </div>
          ))}
        </div>
        
        <div className="flex space-x-2">
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask about mantras..."
            className="flex-1"
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <Button onClick={handleSendMessage} className="bg-orange-500 hover:bg-orange-600">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
