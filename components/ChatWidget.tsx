'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Loader2, Sparkles, X, ChevronUp } from 'lucide-react';
import { ChatMessage, Sender } from '../types';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: "Welcome to Vertex 1. We are currently finalizing our system upgrades to bring you a superior trading experience. Status: 82% Complete. How can I assist?",
      sender: Sender.Bot,
      timestamp: new Date()
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      sender: Sender.User,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    const messageText = input;
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: messageText }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 500 && errorData.error?.includes('API key')) {
          throw new Error('API_KEY_NOT_CONFIGURED');
        }
        throw new Error(errorData.error || 'Failed to get response');
      }

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: data.text || data.error || 'I apologize, I couldn\'t process that request.',
        sender: Sender.Bot,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: error instanceof Error && error.message === 'API_KEY_NOT_CONFIGURED'
          ? 'The chat service is currently unavailable. Please configure the GEMINI_API_KEY environment variable to enable chat functionality.'
          : 'I encountered a brief connection issue. Could you please repeat that?',
        sender: Sender.Bot,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-14 md:bottom-12 right-6 z-50 flex flex-col items-end font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="glass-panel w-[90vw] md:w-[400px] h-[500px] rounded-2xl flex flex-col shadow-2xl overflow-hidden mb-4 animate-slide-up border border-emerald-500/10">
          {/* Header */}
          <div className="bg-slate-950/80 p-4 flex justify-between items-center border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-[1px] rounded-full">
                <div className="bg-slate-900 rounded-full p-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-white tracking-wide">VERTEX AI</h3>
                <p className="text-[10px] text-emerald-400 uppercase tracking-wider font-semibold">System Upgrade: In Progress</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin bg-gradient-to-b from-slate-900/50 to-slate-950/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === Sender.User ? 'flex-row-reverse' : ''}`}
              >
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg
                  ${msg.sender === Sender.User ? 'bg-slate-700' : 'bg-emerald-900/30 border border-emerald-500/20'}
                `}>
                  {msg.sender === Sender.User ? <User className="w-4 h-4 text-slate-300" /> : <Bot className="w-4 h-4 text-emerald-400" />}
                </div>
                <div className={`
                  max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm
                  ${msg.sender === Sender.User 
                    ? 'bg-slate-700 text-white rounded-tr-sm' 
                    : 'bg-slate-800/80 text-slate-200 border border-white/5 rounded-tl-sm backdrop-blur-sm'}
                `}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3">
                 <div className="w-8 h-8 rounded-full bg-emerald-900/30 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="bg-slate-800/80 border border-white/5 p-3 rounded-2xl rounded-tl-sm flex items-center">
                  <Loader2 className="w-4 h-4 text-emerald-500 animate-spin" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-slate-950/80 border-t border-white/5 backdrop-blur-md">
            <div className="relative group">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about our new infrastructure..."
                className="w-full bg-slate-900/50 border border-slate-700 text-slate-200 rounded-xl py-3 px-4 pr-12 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 focus:border-emerald-500/50 placeholder-slate-600 text-sm transition-all group-hover:border-slate-600"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-emerald-400 disabled:opacity-50 disabled:hover:text-slate-400 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2 bg-emerald-600 text-slate-100 p-1 pl-4 pr-1 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300 hover:scale-105 hover:bg-emerald-500 hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] mb-4"
        >
          <span className="font-bold text-sm tracking-wide hidden md:block">ASSISTANT</span>
          <div className="bg-slate-950 p-2 rounded-full relative overflow-hidden">
             <div className="absolute inset-0 bg-emerald-500/20 animate-pulse-glow"></div>
            <Sparkles className="w-5 h-5 text-emerald-400 relative z-10" />
          </div>
        </button>
      )}
    </div>
  );
};

export default ChatWidget;