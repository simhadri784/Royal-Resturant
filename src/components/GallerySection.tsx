import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GALLERY } from '../data';
import { GalleryItem } from '../types';

const GALLERY_CATEGORIES = [
  'All', 'Restaurant Interior', 'Food', 'Drinks', 'Desserts', 'Events', 'Kitchen'
];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  // Filter gallery items
  const filteredGallery = GALLERY.filter((item) => {
    return activeCategory === 'All' || item.category === activeCategory;
  });

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex === null) return;
    const prevIndex = (activeLightboxIndex - 1 + filteredGallery.length) % filteredGallery.length;
    setActiveLightboxIndex(prevIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex === null) return;
    const nextIndex = (activeLightboxIndex + 1) % filteredGallery.length;
    setActiveLightboxIndex(nextIndex);
  };

  return (
    <section id="gallery" className="py-24 bg-[#0B0B0B] font-sans relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs text-amber-500 font-mono uppercase tracking-[0.25em] font-medium block">
            ✦ Immersive Visual Chronology
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white tracking-tight leading-tight">
            The Golden <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-200 to-amber-600 italic font-medium">
              Aesthetic Salon
            </span>
          </h2>
          <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
            Witness the intricate architecture, our open flame kitchens, sommelier mixers, and gold-dust presentations.
          </p>
        </div>

        {/* Gallery Categories Tabs */}
        <div className="flex gap-2 pb-8 overflow-x-auto no-scrollbar scrollbar-none justify-start lg:justify-center mb-12 border-b border-gray-900/40">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider shrink-0 transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/10'
                  : 'bg-[#121212] border border-gray-950 text-gray-400 hover:text-white hover:border-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry visual grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setActiveLightboxIndex(index)}
                className="group relative h-72 rounded-2xl overflow-hidden border border-gray-950 hover:border-amber-500/20 bg-gray-950 shadow-xl cursor-pointer"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Visual hover glass overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-60 group-hover:opacity-85 transition-opacity" />

                {/* Info Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-left translate-y-3 group-hover:translate-y-0 transition-transform duration-350">
                  <div className="space-y-1">
                    <span className="text-[9px] bg-amber-500/10 border border-amber-500/20 text-amber-500 px-2 py-0.5 rounded-full font-mono uppercase tracking-wider w-fit">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-lg text-white font-medium">{item.title}</h4>
                    {item.description && (
                      <p className="text-gray-400 text-xs font-light line-clamp-1 leading-normal font-sans opacity-0 group-hover:opacity-100 transition-opacity duration-350">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Center zoom element */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md p-2 rounded-full border border-gray-800 text-gray-400 group-hover:text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn size={14} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activeLightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveLightboxIndex(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
            />

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-4xl max-h-[85vh] z-10 flex flex-col items-center"
            >
              <button
                onClick={() => setActiveLightboxIndex(null)}
                className="absolute -top-12 right-0 text-white hover:text-amber-500 transition-colors p-2 cursor-pointer flex items-center gap-1.5"
              >
                <X size={20} />
                <span className="text-xs uppercase tracking-widest font-mono">Close</span>
              </button>

              <div className="relative group/lightbox flex items-center justify-center">
                <img
                  src={filteredGallery[activeLightboxIndex].url}
                  alt={filteredGallery[activeLightboxIndex].title}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[70vh] rounded-2xl object-contain border border-amber-500/10 shadow-2xl"
                />

                {/* Left navigation arrow */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 bg-black/60 hover:bg-black text-white hover:text-amber-500 p-3 rounded-full border border-gray-800 cursor-pointer transition-all shadow-md"
                >
                  <ChevronLeft size={20} />
                </button>

                {/* Right navigation arrow */}
                <button
                  onClick={handleNext}
                  className="absolute right-4 bg-black/60 hover:bg-black text-white hover:text-amber-500 p-3 rounded-full border border-gray-800 cursor-pointer transition-all shadow-md"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Caption Desk */}
              <div className="text-center mt-6 space-y-1 text-white">
                <span className="text-[9px] bg-amber-500/10 border border-amber-500/20 text-amber-500 px-2.5 py-1 rounded-md font-mono uppercase tracking-widest">
                  {filteredGallery[activeLightboxIndex].category}
                </span>
                <h3 className="font-serif text-xl tracking-wide mt-2">
                  {filteredGallery[activeLightboxIndex].title}
                </h3>
                {filteredGallery[activeLightboxIndex].description && (
                  <p className="text-gray-400 text-xs font-light font-sans max-w-md">
                    {filteredGallery[activeLightboxIndex].description}
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
