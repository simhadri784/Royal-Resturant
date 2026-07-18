import { motion } from 'motion/react';
import { ChevronDown, Sparkles, Shield, Compass } from 'lucide-react';

interface HeroProps {
  onViewMenu: () => void;
  onBookTable: () => void;
}

export default function Hero({ onViewMenu, onBookTable }: HeroProps) {
  return (
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black font-sans"
    >
      {/* Immersive cinematic background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1920"
          alt="Luxury Gastronomy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-35 scale-105 filter blur-[1px] animate-[pulse_10s_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/80 via-black/40 to-[#0B0B0B]" />
        <div className="absolute inset-0 bg-radial-at-c from-amber-500/5 to-transparent" />
      </div>

      {/* Floating abstract gold ambient circles */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl animate-pulse delay-200" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Elite Credential Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-2 border border-amber-500/20 bg-amber-500/5 px-4.5 py-2 rounded-full mb-6"
        >
          <Sparkles className="text-amber-500 animate-spin" style={{ animationDuration: '6s' }} size={13} />
          <span className="text-[10px] uppercase tracking-[0.3em] text-amber-400 font-mono font-medium">
            3 Michelin Stars Culinary Heritage
          </span>
        </motion.div>

        {/* Master Display Typography Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[1.1] mb-6"
        >
          Experience <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-200 to-amber-600 font-serif italic font-medium">
            Luxury Dining
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-gray-300 text-sm md:text-base lg:text-lg max-w-2xl font-light font-sans tracking-wide leading-relaxed mb-10"
        >
          “Where pure origin ingredients, Awadhi legacy charcoal fires, and molecular pastry chemistry unite on a single, gold-gilded plate.”
        </motion.p>

        {/* Action Button Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4.5 items-center w-full justify-center"
        >
          <button
            onClick={onBookTable}
            className="w-full sm:w-auto relative group overflow-hidden rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-black hover:scale-[1.02] shadow-2xl shadow-amber-500/10 hover:shadow-amber-500/25 transition-all cursor-pointer"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Shield size={14} className="group-hover:rotate-12 transition-transform" />
              Reserve a Table
            </span>
          </button>

          <button
            onClick={onViewMenu}
            className="w-full sm:w-auto relative group overflow-hidden rounded-xl bg-[#0F0F0F]/60 border border-gray-800 hover:border-amber-500/60 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-gray-900/40 hover:scale-[1.02] transition-all cursor-pointer"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Compass size={14} className="group-hover:animate-spin" />
              View Menu
            </span>
          </button>
        </motion.div>

        {/* Float items/stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="grid grid-cols-3 gap-8 mt-16 border-t border-gray-900 pt-8 w-full max-w-lg text-center"
        >
          <div>
            <h4 className="font-serif text-xl md:text-2xl text-amber-500 font-semibold">12</h4>
            <p className="text-[9px] uppercase tracking-wider text-gray-500 mt-1 font-sans">Sensory Labs</p>
          </div>
          <div>
            <h4 className="font-serif text-xl md:text-2xl text-amber-500 font-semibold">3</h4>
            <p className="text-[9px] uppercase tracking-wider text-gray-500 mt-1 font-sans">Michelin Stars</p>
          </div>
          <div>
            <h4 className="font-serif text-xl md:text-2xl text-amber-500 font-semibold">22+</h4>
            <p className="text-[9px] uppercase tracking-wider text-gray-500 mt-1 font-sans">Years Legacy</p>
          </div>
        </motion.div>
      </div>

      {/* Floating scroll indicator */}
      <motion.button
        onClick={onViewMenu}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center text-gray-500 hover:text-amber-500 transition-colors cursor-pointer"
      >
        <span className="text-[9px] uppercase tracking-[0.25em] font-mono mb-1">Explore Salon</span>
        <ChevronDown size={14} />
      </motion.button>
    </section>
  );
}
