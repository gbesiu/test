
import React, { useState, useRef, useEffect } from 'react';
import { getPitWallResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'PIT WALL ACTIVE. What’s your status, driver? Need a setup adjustment or looking for a race?' }
  ]);
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const response = await getPitWallResponse(userMsg);
    setMessages(prev => [...prev, { role: 'model', text: response || 'Signal lost.' }]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-zinc-950 border border-zinc-800 w-80 sm:w-96 shadow-2xl flex flex-col h-[500px] skew-x-[-1deg]">
          {/* Header */}
          <div className="p-4 bg-zinc-900 border-b border-zinc-800 flex justify-between items-center skew-x-[1deg]">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
              <span className="font-racing font-bold text-sm tracking-widest uppercase">PIT WALL ASSISTANT</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto space-y-4 skew-x-[1deg]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 text-sm ${
                  m.role === 'user' 
                  ? 'bg-red-600 text-white font-bold' 
                  : 'bg-zinc-800 text-zinc-300'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-zinc-800 p-3 text-xs italic text-zinc-500">
                  Uplinking to Pit Wall...
                </div>
              </div>
            )}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-4 border-t border-zinc-800 skew-x-[1deg]">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type radio message..."
              className="w-full bg-zinc-900 border border-zinc-800 p-2 text-sm focus:outline-none focus:border-red-600"
            />
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-red-600 p-4 shadow-xl hover:scale-110 transition-transform group flex items-center gap-2"
        >
          <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
          <span className="font-racing font-bold text-xs tracking-tighter text-white">PIT WALL</span>
        </button>
      )}
    </div>
  );
};

export default ChatBot;
