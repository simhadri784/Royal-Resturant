import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Award, Calendar, HelpCircle, Utensils } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'concierge' | 'user';
  timestamp: string;
}

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial welcome message from Royal Spice Maître d'
    setMessages([
      {
        id: 'init-1',
        text: "Salutations, distinguished guest. I am Arthur, your personal digital Maître d’ at Royal Spice. How may I orchestrate your luxury culinary experience today?",
        sender: 'concierge',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      text,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate Arthur's high-society elegant response
    setTimeout(() => {
      let responseText = '';
      const query = text.toLowerCase();

      if (query.includes('reserve') || query.includes('booking') || query.includes('table')) {
        responseText = "To secure a table, please scroll down to our 'Online Reservation' salon or click 'Book Now'. We recommend booking at least 48 hours in advance for premium booth allocations.";
      } else if (query.includes('menu') || query.includes('food') || query.includes('eat')) {
        responseText = "Our culinary menu is curated by Grand Chef Ranveer Kapoor. It boasts 12 sensory categories, featuring edible 24K gold leaf, fresh black truffles, and hand-ground spices. Do check out our signature 'Gold-Leaf Biryani'!";
      } else if (query.includes('chef') || query.includes('ranveer')) {
        responseText = "Our kitchens are led by Chef Ranveer Kapoor, who holds three Michelin stars, and Maître Pâtissier Jean-Luc Sterling, our dessert champion. They fuse molecular science with imperial Awadhi cooking.";
      } else if (query.includes('location') || query.includes('address') || query.includes('map') || query.includes('where')) {
        responseText = "We are nestled in the heart of the Golden Quarter at 12 Sovereign Boulevard, London. Valet parking is fully complimentary for all inner-circle patrons.";
      } else if (query.includes('hours') || query.includes('open') || query.includes('time')) {
        responseText = "Royal Spice welcomes guests daily. Lunch salon is open 12:00 PM – 3:30 PM. The grand evening dinner is served 6:00 PM – 11:30 PM.";
      } else {
        responseText = "Splendid inquiry. At Royal Spice, we pride ourselves on customizing every experience. I have forwarded your request directly to the Head Concierge Desk who will review it upon your arrival.";
      }

      const conciergeMsg: Message = {
        id: Math.random().toString(),
        text: responseText,
        sender: 'concierge',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, conciergeMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const QUICK_PROMPTS = [
    { text: 'Reserve a Table', icon: <Calendar size={12} /> },
    { text: 'Chef Credentials', icon: <Award size={12} /> },
    { text: 'Signature Dishes', icon: <Utensils size={12} /> },
    { text: 'Our Location', icon: <HelpCircle size={12} /> },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 bg-[#2C1810] border border-amber-500/40 hover:border-amber-500 text-amber-500 p-4 rounded-full shadow-2xl hover:shadow-amber-500/10 cursor-pointer transition-all"
          >
            <MessageSquare className="animate-pulse" size={22} />
            <span className="text-xs font-semibold uppercase tracking-widest hidden md:inline">
              Concierge Desk
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0, scale: 0.9 }}
            className="w-80 md:w-96 h-[500px] bg-[#0F0F0F] border border-amber-500/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-[#141414] border-b border-gray-900 flex justify-between items-center relative">
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 bg-gradient-to-tr from-amber-600 to-amber-400 rounded-full flex items-center justify-center text-black font-serif font-bold text-sm">
                    RS
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#141414] rounded-full animate-ping" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#141414] rounded-full" />
                </div>
                <div>
                  <h4 className="font-serif text-sm text-white">Concierge Arthur</h4>
                  <p className="text-[10px] text-amber-500 font-mono tracking-widest uppercase">
                    Valet & Maître d’ Desk
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-amber-500 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[85%] ${
                    msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                >
                  <div
                    className={`p-3 rounded-2xl text-xs leading-relaxed font-sans ${
                      msg.sender === 'user'
                        ? 'bg-amber-500 text-black rounded-tr-none font-medium'
                        : 'bg-[#181818] border border-gray-900 text-gray-200 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-gray-500 mt-1 px-1 font-mono">{msg.timestamp}</span>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1 mr-auto bg-[#181818] border border-gray-900 p-3 rounded-2xl rounded-tl-none max-w-[40%]">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce delay-100" />
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce delay-200" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-4 py-2 bg-[#0B0B0B]/80 flex gap-1.5 overflow-x-auto no-scrollbar scrollbar-none border-t border-gray-900">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt.text}
                  onClick={() => handleSendMessage(prompt.text)}
                  className="flex items-center gap-1 bg-[#121212] border border-gray-800 hover:border-amber-500/40 text-[10px] text-gray-400 hover:text-amber-500 py-1.5 px-3.5 rounded-full shrink-0 font-sans transition-all cursor-pointer"
                >
                  {prompt.icon}
                  {prompt.text}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="p-3 bg-[#141414] border-t border-gray-900 flex gap-2 items-center"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Inquire about gold caviar or private booths..."
                className="flex-1 bg-[#0A0A0A] border border-gray-850 focus:border-amber-500/40 rounded-xl py-2 px-3 text-xs text-white placeholder-gray-600 outline-none transition-all font-sans"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="bg-[#2C1810] border border-amber-500/30 hover:border-amber-500 text-amber-500 p-2 rounded-xl transition-all disabled:opacity-40 cursor-pointer"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
