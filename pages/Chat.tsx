import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Phone, Video } from 'lucide-react';
import { generateAiChatResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', senderId: 'ai', text: 'Olá! Eu sou o assistente virtual do OmniMedia. Como posso ajudar você hoje?', timestamp: new Date(), isAi: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // AI Response
    const responseText = await generateAiChatResponse(userMsg.text);
    
    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      senderId: 'ai',
      text: responseText,
      timestamp: new Date(),
      isAi: true
    };

    setIsTyping(false);
    setMessages(prev => [...prev, aiMsg]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] md:h-screen bg-dark">
      {/* Header */}
      <div className="bg-surface border-b border-slate-700 p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/20">
            <Bot className="text-white w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-white">OmniBot & Amigos</h3>
            <p className="text-xs text-green-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Online
            </p>
          </div>
        </div>
        <div className="flex gap-4 text-slate-400">
          <Phone className="w-5 h-5 cursor-pointer hover:text-white" />
          <Video className="w-5 h-5 cursor-pointer hover:text-white" />
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.isAi ? 'justify-start' : 'justify-end'}`}>
            <div className={`flex gap-2 max-w-[80%] ${msg.isAi ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.isAi ? 'bg-green-600' : 'bg-primary'}`}>
                {msg.isAi ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className={`p-3 rounded-2xl ${
                msg.isAi 
                  ? 'bg-surface border border-slate-700 rounded-tl-none' 
                  : 'bg-primary text-white rounded-tr-none'
              }`}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <span className="text-[10px] opacity-50 block mt-1 text-right">
                  {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
           <div className="flex justify-start">
             <div className="bg-surface border border-slate-700 px-4 py-2 rounded-full flex gap-1 items-center">
               <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
               <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-75"></div>
               <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-150"></div>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-surface border-t border-slate-700 p-4 pb-24 md:pb-4">
        <div className="relative flex items-center gap-2 max-w-4xl mx-auto">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Digite sua mensagem para conversar..."
            className="flex-1 bg-dark border border-slate-600 rounded-full py-3 px-6 text-white focus:outline-none focus:border-primary"
          />
          <button 
            onClick={handleSend}
            className="bg-primary hover:bg-primary/90 text-white p-3 rounded-full transition-colors shadow-lg shadow-primary/30"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;