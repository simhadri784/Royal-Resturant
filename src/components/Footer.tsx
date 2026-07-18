import React, { useState } from 'react';
import { Sparkles, Mail, Send, Instagram, Twitter, Facebook, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: 'Home Salon', id: 'home' },
    { label: 'Our Heritage', id: 'about' },
    { label: 'Sovereign Menu', id: 'menu' },
    { label: 'AI Match Desk', id: 'ai-recommender' },
    { label: 'Aesthetic Gallery', id: 'gallery' },
    { label: 'Kitchen Directors', id: 'chef' },
    { label: 'Secure Booking', id: 'reservations' },
    { label: 'Contact Concierge', id: 'contact' },
  ];

  return (
    <footer className="bg-[#0B0B0B] border-t border-gray-950 font-sans relative pt-20 pb-8">
      {/* Decorative top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-gray-900/40">
        
        {/* Col 1: Brand & Bio */}
        <div className="lg:col-span-4 text-left space-y-5">
          <div className="flex flex-col">
            <span className="font-serif text-2xl tracking-widest text-white font-semibold flex items-center gap-1.5">
              ROYAL SPICE
              <span className="text-amber-500 text-xs">✦</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-amber-500 font-mono mt-0.5">
              michelin haute cuisine
            </span>
          </div>
          <p className="text-gray-400 text-xs leading-relaxed font-light max-w-sm">
            Experience the pinnacle of luxury gastronomy. Combining double Michelin laureates, custom 24K gold foil plating, and Awadhi heritage charcoal slow fires under one immersive starlit salon.
          </p>

          <div className="flex gap-3">
            {[
              { icon: <Instagram size={14} />, url: 'https://instagram.com' },
              { icon: <Twitter size={14} />, url: 'https://twitter.com' },
              { icon: <Facebook size={14} />, url: 'https://facebook.com' }
            ].map((soc, idx) => (
              <a
                key={idx}
                href={soc.url}
                target="_blank"
                rel="noreferrer"
                className="bg-[#121212] border border-gray-950 hover:border-amber-500/40 p-2.5 rounded-xl text-gray-400 hover:text-amber-500 transition-colors"
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="lg:col-span-4 text-left">
          <h3 className="font-serif text-sm text-white tracking-wider uppercase font-semibold mb-6">
            Quick Navigation
          </h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3">
            {quickLinks.map((link, idx) => (
              <button
                key={idx}
                onClick={() => onNavigate(link.id)}
                className="text-left text-xs text-gray-400 hover:text-amber-500 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Col 3: Newsletter Subscription */}
        <div className="lg:col-span-4 text-left space-y-5">
          <h3 className="font-serif text-sm text-white tracking-wider uppercase font-semibold mb-1">
            Diner Inner Circle
          </h3>
          <p className="text-gray-400 text-xs leading-relaxed font-light">
            Subscribe to receive invitation protocols for elite chef dining tables, secret menu additions, and seasonal champagne arrivals.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2.5">
            <div className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="patron@royalspice.com"
                className="flex-1 bg-[#121212] border border-gray-950 focus:border-amber-500/40 rounded-xl py-2 px-3.5 text-xs text-white placeholder-gray-650 outline-none transition-all font-sans"
              />
              <button
                type="submit"
                className="bg-[#2C1810] border border-amber-500/30 hover:border-amber-500 text-amber-500 p-2.5 rounded-xl transition-all cursor-pointer"
              >
                <Send size={14} />
              </button>
            </div>
            {subscribed && (
              <p className="text-[10px] text-emerald-400 font-mono">
                ✓ Welcome to the Inner Circle. Subscription receipt transmitted.
              </p>
            )}
          </form>
        </div>

      </div>

      {/* Footer Bottom Row */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-gray-500 font-sans">
        <div className="flex flex-wrap justify-center md:justify-start gap-4">
          <span>&copy; {new Date().getFullYear()} Royal Spice Ltd. All Sovereign rights reserved.</span>
          <span className="hidden md:inline">|</span>
          <button onClick={() => alert('Privacy Policy is configured under Sovereign guidelines.')} className="hover:text-amber-500 transition-colors">Privacy Policy</button>
          <span>|</span>
          <button onClick={() => alert('Terms & Conditions are configured under Sovereign guidelines.')} className="hover:text-amber-500 transition-colors">Terms &amp; Conditions</button>
        </div>

        <button
          onClick={handleScrollTop}
          className="flex items-center gap-1.5 bg-[#121212] border border-gray-950 hover:border-amber-500/40 text-gray-400 hover:text-amber-500 py-1.5 px-3 rounded-full transition-all cursor-pointer font-mono"
        >
          <ArrowUp size={12} />
          Scroll to Top
        </button>
      </div>
    </footer>
  );
}
