import { motion } from 'motion/react';
import { Leaf, Award, Compass, Sparkles, ShieldCheck, Wifi, Music, UsersRound } from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    {
      icon: <Leaf className="text-amber-500" size={24} />,
      title: 'Fresh Ingredients',
      desc: '100% of our botanicals, greens, blossoms, honey, and cottage cheese are delivered daily from certified partner estates.',
    },
    {
      icon: <Award className="text-amber-500" size={24} />,
      title: 'Award Winning Chefs',
      desc: 'Our kitchens are helmed by double Michelin laureates holding multiple global culinary and design accolades.',
    },
    {
      icon: <Compass className="text-amber-500" size={24} />,
      title: 'Luxury Dining',
      desc: 'From plush velvet seating and crystal stemware to personalized table butler service for a true royal treatment.',
    },
    {
      icon: <Sparkles className="text-amber-500" size={24} />,
      title: 'Fast & Timed Service',
      desc: 'Precision pacing calibrated so each courses are delivered warm, synchronized with silver cloches.',
    },
    {
      icon: <ShieldCheck className="text-amber-500" size={24} />,
      title: 'Private Events & Suites',
      desc: 'Offering state-of-the-art closed dining chambers fully soundproofed with custom sommelier cellars.',
    },
    {
      icon: <Wifi className="text-amber-500" size={24} />,
      title: 'Complimentary Free Wi-Fi',
      desc: 'High-speed gigabit Wi-Fi infrastructure integrated discreetly for business dining or social sharing.',
    },
    {
      icon: <Music className="text-amber-500" size={24} />,
      title: 'Live Acoustic Music',
      desc: 'Mellifluous live acoustic harp, violin, or jazz piano performances daily in our evening dining sessions.',
    },
    {
      icon: <UsersRound className="text-amber-500" size={24} />,
      title: 'Family Friendly Chambers',
      desc: 'Curated kids tasting menus, safe seating, and private sovereign suites ideal for multi-generational celebrations.',
    },
  ];

  return (
    <section className="py-24 bg-[#0B0B0B] font-sans relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs text-amber-500 font-mono uppercase tracking-[0.25em] font-medium block">
            ✦ Uncompromised Values
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white tracking-tight leading-tight">
            Why Choose <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-200 to-amber-600 italic font-medium">
              Royal Spice Dining
            </span>
          </h2>
          <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
            Every operational metric and aesthetic detail at Royal Spice is engineered to elevate fine dining into a transcendental experience.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((pt, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-[#121212] border border-gray-950 hover:border-amber-500/25 p-6 rounded-2xl text-left hover:shadow-2xl hover:shadow-amber-500/2 transition-all group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl h-fit w-fit group-hover:scale-105 transition-transform duration-350">
                  {pt.icon}
                </div>
                <h3 className="font-serif text-base text-white font-semibold">
                  {pt.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed font-light">
                  {pt.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
