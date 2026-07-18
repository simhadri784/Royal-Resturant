import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ChefHat, Heart, ShoppingBag, Flame, Leaf, HelpCircle, Utensils, AlertCircle } from 'lucide-react';
import { Dish } from '../types';

interface AIRecommenderProps {
  onAddToCart: (dish: Dish) => void;
  onToggleFavorite: (dish: Dish) => void;
  favorites: Dish[];
}

export default function AIRecommender({ onAddToCart, onToggleFavorite, favorites }: AIRecommenderProps) {
  const [diet, setDiet] = useState<string>('any');
  const [spice, setSpice] = useState<string>('any');
  const [mood, setMood] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<{
    introduction: string;
    recommendedDishIds: string[];
    chefNotes: string;
    drinkPairing: string;
  } | null>(null);
  const [error, setError] = useState('');

  // Favorites check
  const isFavorite = (dishId: string) => favorites.some((f) => f.id === dishId);

  const handleGetRecommendation = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setRecommendation(null);

    try {
      const res = await fetch('/api/ai-recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ diet, spice, mood }),
      });

      if (!res.ok) {
        throw new Error('Failed to communicate with our culinary sommelier.');
      }

      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setRecommendation(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred while finding your matching dish.');
    } finally {
      setLoading(false);
    }
  };

  // Luxury quick-prompts to set user mood instantly
  const QUICK_MOODS = [
    'I want a wealthy, golden dish that is rich and decadent.',
    'Something light, botanical, and fresh after a long flight.',
    'A fiery charcoal-cooked entree that pairs well with full-bodied red wine.',
    'A deconstructed, chocolatey, magical dessert.'
  ];

  return (
    <section id="ai-recommender" className="py-24 bg-[#0B0B0B] font-sans relative overflow-hidden">
      {/* Background glowing rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs text-amber-500 font-mono uppercase tracking-[0.25em] font-medium block">
            ✦ AI-Powered Gastronomy Match
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white tracking-tight leading-tight">
            Consult the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-200 to-amber-600 italic font-medium">
              Culinary Sommelier
            </span>
          </h2>
          <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
            Our virtual sommelier parses your exact dietary preference and culinary mood using advanced Gemini intelligence to curate your perfect meal pairing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Preferences Selector */}
          <form
            onSubmit={handleGetRecommendation}
            className="lg:col-span-5 bg-[#121212] border border-gray-900 rounded-2xl p-6.5 space-y-6 shadow-2xl relative"
          >
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

            {/* Diet preferences */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-amber-500 font-semibold mb-2.5">
                Dietary Restriction
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'any', label: 'Any Diet' },
                  { value: 'vegetarian', label: 'Vegetarian' },
                  { value: 'non-vegetarian', label: 'Non-Veg' },
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setDiet(item.value)}
                    className={`py-2 px-1 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
                      diet === item.value
                        ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                        : 'bg-[#0B0B0B] border-gray-800 text-gray-400 hover:border-gray-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Spice preferences */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-amber-500 font-semibold mb-2.5">
                Spice Intensity
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'any', label: 'Any Spice' },
                  { value: 'mild', label: 'Mild Only' },
                  { value: 'spicy', label: 'Spicy/Hot' },
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setSpice(item.value)}
                    className={`py-2 px-1 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
                      spice === item.value
                        ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                        : 'bg-[#0B0B0B] border-gray-800 text-gray-400 hover:border-gray-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Mood Text */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-amber-500 font-semibold mb-2 flex justify-between items-center">
                Describe Your Mood
                <span className="text-[10px] text-gray-500 font-mono normal-case tracking-normal">Optional</span>
              </label>
              <textarea
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                placeholder="e.g. I want something rich, creamy, and smoky with seafood..."
                className="w-full h-24 bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/40 rounded-xl p-3 text-xs text-white placeholder-gray-600 outline-none transition-all resize-none font-sans"
              />
            </div>

            {/* Quick Mood suggestions */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase tracking-wider text-gray-500 font-mono">Suggested Inspiration:</span>
              <div className="flex flex-col gap-1.5">
                {QUICK_MOODS.map((qm, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setMood(qm)}
                    className="text-left text-[10px] text-gray-400 hover:text-amber-500 transition-colors font-sans leading-relaxed truncate block border-b border-gray-900 pb-1"
                  >
                    “{qm}”
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 py-3 text-xs font-semibold uppercase tracking-wider text-black shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Consulting Royal Archives...</span>
                </>
              ) : (
                <>
                  <Sparkles size={14} className="animate-pulse" />
                  <span>Curate AI Pairing</span>
                </>
              )}
            </button>
          </form>

          {/* Right Panel: Recommendations Presentation */}
          <div className="lg:col-span-7 bg-[#121212]/50 border border-gray-900 rounded-2xl p-6.5 min-h-[420px] flex flex-col justify-center relative">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12 flex flex-col items-center justify-center"
                >
                  <ChefHat className="text-amber-500 stroke-1 animate-bounce mb-4" size={56} />
                  <h3 className="font-serif text-lg text-white">Arthur is crafting your menu...</h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-sm leading-relaxed">
                    Analyzing Royal Spice culinary databases, calculating optimal spice balance, and pairing high-end botanical ingredients.
                  </p>
                </motion.div>
              )}

              {error && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12 flex flex-col items-center justify-center text-red-400 bg-red-950/10 border border-red-500/10 rounded-xl p-4"
                >
                  <AlertCircle size={40} className="mb-3 text-red-400" />
                  <p className="text-xs leading-relaxed font-sans">{error}</p>
                  <button
                    onClick={() => handleGetRecommendation({ preventDefault: () => {} } as any)}
                    className="mt-3 text-xs text-amber-500 hover:underline"
                  >
                    Try consulting again
                  </button>
                </motion.div>
              )}

              {!loading && !error && !recommendation && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12 flex flex-col items-center justify-center"
                >
                  <Sparkles className="text-gray-800 mb-4 stroke-1" size={56} />
                  <h3 className="font-serif text-lg text-white">Your Gastronomic Journey Awaits</h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-sm leading-relaxed">
                    Select your diet, choose a preferred spice level, describe your culinary craving, and summon our digital Sommelier.
                  </p>
                </motion.div>
              )}

              {!loading && !error && recommendation && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-left"
                >
                  <div className="border-b border-gray-900 pb-4.5">
                    <span className="text-[9px] bg-amber-500/10 border border-amber-500/20 text-amber-400 px-2.5 py-1 rounded-md font-mono tracking-widest uppercase">
                      ✓ Curated Gastronomy
                    </span>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans mt-3 italic">
                      “{recommendation.introduction}”
                    </p>
                  </div>

                  {/* Sommelier Drink Pairing */}
                  <div className="bg-[#161616] border border-gray-900 rounded-xl p-4 flex gap-3 items-center">
                    <Sparkles className="text-amber-500 shrink-0" size={18} />
                    <div>
                      <h4 className="text-xs text-amber-500 font-mono uppercase tracking-wider">
                        Beverage Sommelier Pairing
                      </h4>
                      <p className="text-xs text-gray-400 mt-0.5 leading-normal">
                        {recommendation.drinkPairing}
                      </p>
                    </div>
                  </div>

                  {/* Chef's personal reasoning */}
                  <div>
                    <h4 className="text-xs text-amber-500 font-mono uppercase tracking-wider mb-1 flex items-center gap-1">
                      <ChefHat size={12} />
                      Chef’s Master Notes
                    </h4>
                    <p className="text-xs text-gray-300 leading-relaxed font-light">
                      {recommendation.chefNotes}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
