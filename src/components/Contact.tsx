import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, Sparkles, Check, Compass, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#0F0F0F] font-sans relative overflow-hidden">
      {/* Background highlight */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs text-amber-500 font-mono uppercase tracking-[0.25em] font-medium block">
            ✦ Sovereign Concierge Access
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white tracking-tight leading-tight">
            Connect With Our <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-200 to-amber-600 italic font-medium">
              Headquarters Desk
            </span>
          </h2>
          <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
            Inquire about custom corporate takeovers, high-profile weddings, or personal menu designs. Our desk answers within 2 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Coordinates & Hours & Stylized Map Mockup */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div className="space-y-5">
              <h3 className="font-serif text-2xl text-white tracking-wide">The Royal Coordinates</h3>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="p-2.5 bg-amber-500/5 border border-amber-500/10 rounded-xl h-fit">
                    <MapPin className="text-amber-500" size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-400 font-mono uppercase tracking-wider">Address</h4>
                    <p className="text-sm text-white font-serif mt-1">12 Sovereign Boulevard, Golden Quarter, London</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-2.5 bg-amber-500/5 border border-amber-500/10 rounded-xl h-fit">
                    <Phone className="text-amber-500" size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-400 font-mono uppercase tracking-wider">Direct Hotline</h4>
                    <p className="text-sm text-white font-serif mt-1">+44 20 7946 0192 / +44 20 7946 0544</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-2.5 bg-amber-500/5 border border-amber-500/10 rounded-xl h-fit">
                    <Mail className="text-amber-500" size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-400 font-mono uppercase tracking-wider">Concierge Email</h4>
                    <p className="text-sm text-white font-serif mt-1">concierge@royalspice.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-2.5 bg-amber-500/5 border border-amber-500/10 rounded-xl h-fit">
                    <Clock className="text-amber-500" size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-400 font-mono uppercase tracking-wider">Business Hours</h4>
                    <p className="text-sm text-white font-serif mt-1">
                      Lunch Service: 12:00 PM – 3:30 PM <br />
                      Grand Dinner: 6:00 PM – 11:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stylized Google Maps Dark Mockup */}
            <div className="bg-[#121212] border border-gray-950 p-4 rounded-2xl relative overflow-hidden h-64 shadow-xl">
              <div className="absolute inset-0 bg-[radial-gradient(#1e1e1e_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
              
              {/* Map grid representation */}
              <div className="absolute top-1/2 left-1/4 right-1/4 h-[1px] bg-amber-500/10" />
              <div className="absolute left-1/2 top-1/4 bottom-1/4 w-[1px] bg-amber-500/10" />
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 space-y-2">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center rounded-full mx-auto animate-bounce">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-serif text-white font-semibold">ROYAL SPICE HQ</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5">51.5074° N, 0.1278° W</p>
                </div>
              </div>

              {/* Navigation button overlay */}
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md border border-gray-800 hover:border-amber-500/40 text-gray-400 hover:text-amber-500 py-1.5 px-3 rounded-lg text-[10px] uppercase tracking-widest font-mono flex items-center gap-1.5 transition-all shadow-md"
              >
                <Compass size={12} />
                Get Directions
              </a>
            </div>
          </div>

          {/* Right Column: Contact Messaging Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-[#121212] border border-gray-900 rounded-2xl p-6.5 md:p-8 space-y-5 shadow-2xl relative"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

            <div className="text-left mb-2">
              <h3 className="font-serif text-2xl text-white">Direct Dispatch</h3>
              <p className="text-xs text-amber-500 font-mono uppercase tracking-widest mt-1">
                Establish direct communications
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 text-left">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Lord Ranveer"
                  className="w-full bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 px-4 text-xs text-white placeholder-gray-600 outline-none transition-all font-sans"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 text-left">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ranveer@estate.com"
                  className="w-full bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 px-4 text-xs text-white placeholder-gray-600 outline-none transition-all font-sans"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1.5 text-left">Subject matter</label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Inquiring about booking Sovereign Ballroom..."
                className="w-full bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 px-4 text-xs text-white placeholder-gray-600 outline-none transition-all font-sans"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1.5 text-left">Message / Details</label>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Detail your request. Include specific culinary guidelines, guest tiers, or custom allergen restrictions if applicable..."
                className="w-full h-32 bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/60 rounded-xl p-3 text-xs text-white placeholder-gray-650 outline-none transition-all resize-none font-sans"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 py-3 text-xs font-semibold uppercase tracking-wider text-black shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Transmitting Dispatch...</span>
                </>
              ) : (
                <>
                  <Send size={14} />
                  <span>Transmit Dispatch</span>
                </>
              )}
            </button>
          </form>

        </div>
      </div>

      {/* Success prompt modal */}
      <AnimatePresence>
        {success && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
              onClick={() => setSuccess(false)}
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm bg-[#0F0F0F] border border-amber-500/25 rounded-2xl p-8 shadow-2xl text-center"
            >
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center rounded-full mx-auto mb-4.5">
                <Check size={24} />
              </div>

              <h3 className="font-serif text-2xl text-white">Dispatch Transmitted</h3>
              <p className="text-xs text-amber-500 font-mono tracking-widest uppercase mt-1">
                Securely encrypted & logged
              </p>

              <p className="text-xs text-gray-400 leading-relaxed font-sans mt-4">
                Thank you. Your message has bypassed typical routing and is delivered directly to the Royal Spice Sovereign Coordinator.
              </p>

              <button
                onClick={() => setSuccess(false)}
                className="w-full bg-gradient-to-r from-amber-600 to-amber-500 text-black py-2.5 rounded-xl font-semibold text-xs uppercase tracking-widest mt-6 cursor-pointer"
              >
                Acknowledge Receipt
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
