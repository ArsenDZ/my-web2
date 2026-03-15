import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Bot, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { useLanguage } from '../context/LanguageContext';
import { SERVICES, PRODUCTS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const ChatBot: React.FC = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const model = "gemini-3-flash-preview";
      const systemInstruction = `
        You are the AI assistant for Fixas Comp, a computer repair and service company.
        Your tone is professional, tech-savvy, and helpful.
        
        Company Info:
        - Services: ${SERVICES.map(s => `${s.title} (${s.price})`).join(', ')}
        - Products: ${PRODUCTS.map(p => `${p.name} (${p.price})`).join(', ')}
        
        Guidelines:
        - Answer questions about computer repair, prices, and services.
        - If asked about prices, refer to the specific prices provided above.
        - Be concise and polite.
        - If you don't know something, suggest contacting support via the contact page.
        - Respond in the language the user is using (English or Russian).
      `;

      const response = await ai.models.generateContent({
        model,
        contents: userMessage,
        config: {
          systemInstruction,
        },
      });

      const botResponse = response.text || "I'm sorry, I couldn't process that. Please try again or contact our support.";
      setMessages((prev) => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      console.error('ChatBot Error:', error);
      setMessages((prev) => [...prev, { role: 'bot', text: "Connection error. Please check your internet or try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#00ff7f] text-black rounded-full shadow-[0_0_20px_rgba(0,255,127,0.4)] flex items-center justify-center hover:scale-110 transition-all z-50"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-[350px] md:w-[400px] h-[500px] bg-[#1a1a1a] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50"
          >
            {/* Header */}
            <div className="p-4 bg-[#00ff7f] text-black flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold">
                <Bot className="w-5 h-5" />
                <span>Fixas AI Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
              {messages.length === 0 && (
                <div className="text-center text-gray-500 mt-10">
                  <Bot className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p>{t.chat.welcome}</p>
                </div>
              )}
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                      msg.role === 'user'
                        ? 'bg-[#00ff7f] text-black rounded-tr-none'
                        : 'bg-white/5 text-white border border-white/10 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 text-white border border-white/10 p-3 rounded-2xl rounded-tl-none">
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/20">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={t.chat.placeholder}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:border-[#00ff7f] outline-none transition-all"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading}
                  className="bg-[#00ff7f] text-black p-2 rounded-xl hover:shadow-[0_0_10px_rgba(0,255,127,0.3)] disabled:opacity-50 transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
