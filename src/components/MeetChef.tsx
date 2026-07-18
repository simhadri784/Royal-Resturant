import { motion } from 'motion/react';
import { ChefHat, Award, Sparkles, Instagram, Twitter, Facebook } from 'lucide-react';
import { CHEFS } from '../data';

export default function MeetChef() {
  return (
    <section id="chef" className="py-24 bg-[#0F0F0F] font-sans relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs text-amber-500 font-mono uppercase tracking-[0.25em] font-medium block">
            ✦ Culinary Directors
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white tracking-tight leading-tight">
            Meet Our <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-200 to-amber-600 italic font-medium">
              Kitchen Alchemists
            </span>
          </h2>
          <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
            The master minds orchestrating each plate. Certified Michelin laureates, dessert champions, and global leaders of culinary arts.
          </p>
        </div>

        {/* Chefs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {CHEFS.map((chef, index) => (
            <motion.div
              key={chef.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-[#121212] border border-gray-900 rounded-2xl overflow-hidden hover:border-amber-500/20 shadow-2xl transition-all flex flex-col h-full"
            >
              {/* Photo Section with gold highlight frame */}
              <div className="h-96 relative overflow-hidden bg-gray-950 shrink-0">
                <img
                  src={chef.photo}
                  alt={chef.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                <div className="absolute bottom-6 left-6 text-left">
                  <span className="text-[10px] bg-amber-500 text-black px-3 py-1 rounded font-mono uppercase tracking-widest font-bold">
                    {chef.role}
                  </span>
                  <h3 className="font-serif text-2xl text-white font-semibold mt-2.5">
                    {chef.name}
                  </h3>
                </div>
              </div>

              {/* Description Section */}
              <div className="p-6.5 md:p-8 flex flex-col flex-1 text-left justify-between">
                <div className="space-y-5">
                  <p className="text-xs text-amber-500 font-mono tracking-wide">
                    EXPERTISE: {chef.experience}
                  </p>
                  
                  <p className="text-gray-300 text-xs md:text-sm font-light leading-relaxed">
                    {chef.bio}
                  </p>

                  {/* Awards list */}
                  <div className="space-y-1.5 pt-2">
                    <h4 className="text-xs font-semibold text-white flex items-center gap-1.5 font-serif">
                      <Award size={14} className="text-amber-500" />
                      Sovereign Laurels & Certifications
                    </h4>
                    <ul className="space-y-1 pl-5 list-disc text-xs text-gray-400">
                      {chef.awards.map((award, idx) => (
                        <li key={idx}>{award}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Signature Recipes */}
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-semibold text-white flex items-center gap-1.5 font-serif">
                      <ChefHat size={14} className="text-amber-500" />
                      Signature Recipe Creation
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {chef.signatureDishes.map((recipe, idx) => (
                        <span
                          key={idx}
                          className="bg-amber-500/5 border border-amber-500/10 text-amber-400 text-[9px] font-bold px-2.5 py-1 rounded uppercase tracking-wider"
                        >
                          {recipe}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Social media connections */}
                <div className="flex items-center justify-between border-t border-gray-900 pt-6 mt-6">
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 font-mono">
                    Connect on Socials
                  </span>
                  <div className="flex gap-2">
                    {chef.socials.instagram && (
                      <a
                        href={chef.socials.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-gray-950 border border-gray-900 hover:border-amber-500/40 p-2 rounded-lg text-gray-400 hover:text-amber-500 transition-colors"
                      >
                        <Instagram size={14} />
                      </a>
                    )}
                    {chef.socials.twitter && (
                      <a
                        href={chef.socials.twitter}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-gray-950 border border-gray-900 hover:border-amber-500/40 p-2 rounded-lg text-gray-400 hover:text-amber-500 transition-colors"
                      >
                        <Twitter size={14} />
                      </a>
                    )}
                    {chef.socials.facebook && (
                      <a
                        href={chef.socials.facebook}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-gray-950 border border-gray-900 hover:border-amber-500/40 p-2 rounded-lg text-gray-400 hover:text-amber-500 transition-colors"
                      >
                        <Facebook size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
