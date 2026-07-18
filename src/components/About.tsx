import { motion } from 'motion/react';
import { Award, ShieldCheck, HeartHandshake, History, ChefHat } from 'lucide-react';

export default function About() {
  const credentials = [
    {
      icon: <Award className="text-amber-500 shrink-0" size={20} />,
      title: 'Michelin Star Gastronomy',
      desc: 'Officially lauded for exceptional culinary consistency, pure seasonal sourcing, and aesthetic composition.',
    },
    {
      icon: <ChefHat className="text-amber-500 shrink-0" size={20} />,
      title: 'Imperial Awadhi Clay Ovens',
      desc: 'We utilize custom hand-turned clay tandoors heated with aromatic oakwood coals, sealing natural flavors.',
    },
    {
      icon: <ShieldCheck className="text-amber-500 shrink-0" size={20} />,
      title: 'Artisanal Organic Farms',
      desc: '100% of our greens, edible blossoms, honey, and cottage cheese are delivered daily from certified partner estates.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#0B0B0B] font-sans relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Elegant Culinary Imagery */}
          <div className="lg:col-span-5 relative">
            {/* Visual borders and decorations */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-amber-500/30" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-amber-500/30" />

            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="relative rounded-2xl overflow-hidden border border-amber-500/20 bg-gray-950 p-2 shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800"
                alt="Our Culinary Master"
                referrerPolicy="no-referrer"
                className="w-full h-[450px] object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
              />
              
              {/* Overlay badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-md border border-amber-500/15 p-4 rounded-xl flex items-center gap-3">
                <History className="text-amber-500 shrink-0 animate-spin" style={{ animationDuration: '10s' }} size={24} />
                <div>
                  <h4 className="font-serif text-sm text-white font-medium">Est. 2004 — London</h4>
                  <p className="text-[10px] text-gray-400 font-sans uppercase tracking-wider mt-0.5">Two Decades of Golden Tastes</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Heritage Text & Emblems */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="space-y-3">
              <span className="text-xs text-amber-500 font-mono uppercase tracking-[0.25em] font-medium block">
                ✦ Our Heritage & Passion
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-white tracking-tight leading-tight">
                Two Decades of Crafting <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-200 italic font-medium">
                  Sensory Dining Masterpieces
                </span>
              </h2>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed font-light">
              Founded at the dawn of 2004 under the creative direction of Grand Chef Ranveer Kapoor, Royal Spice began as an intimate, candle-lit underground dining salon. Our mission remains uncompromised: to transform the absolute finest heirloom recipes and slow-smoked Awadhi charcoal barbecues into a visual and sensory art form.
            </p>

            <div className="space-y-5">
              {credentials.map((cred, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4 bg-[#121212]/50 border border-gray-900 rounded-2xl p-4.5 hover:border-amber-500/10 hover:bg-[#141414] transition-all"
                >
                  <div className="p-2.5 bg-amber-500/5 border border-amber-500/10 rounded-xl h-fit">
                    {cred.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-sm text-white font-semibold">{cred.title}</h4>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed font-sans">{cred.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-gray-900">
              <div className="flex -space-x-3.5">
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-[#0B0B0B] object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100"
                  alt="Patron"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-[#0B0B0B] object-cover"
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
                  alt="Patron"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-[#0B0B0B] object-cover"
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100"
                  alt="Patron"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="text-xs text-white font-semibold font-serif italic">“Loved by over 12,000 elite food patrons globally”</p>
                <div className="flex items-center gap-1 mt-1 text-[10px] text-amber-500 font-sans tracking-wide">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                  <span className="text-gray-500 ml-1">5.0 Star Critic Rating</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
