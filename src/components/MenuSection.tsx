import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, ShoppingBag, Flame, Sparkles, Filter, Leaf, RefreshCw } from 'lucide-react';
import { Dish } from '../types';
import { DISHES } from '../data';

interface MenuSectionProps {
  onAddToCart: (dish: Dish, spice?: number) => void;
  onToggleFavorite: (dish: Dish) => void;
  favorites: Dish[];
}

const CATEGORIES = [
  'Starters', 'Soups', 'Salads', 'Vegetarian', 'Chicken', 'Seafood',
  'Biryani', 'Pizza', 'Pasta', 'Burgers', 'Desserts', 'Beverages'
] as const;

export default function MenuSection({ onAddToCart, onToggleFavorite, favorites }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Starters');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(80);
  const [sortBy, setSortBy] = useState<'rating' | 'priceAsc' | 'priceDesc'>('rating');

  // Favorites checking helper
  const isFavorite = (dishId: string) => favorites.some((f) => f.id === dishId);

  // Filter & Search Logic
  const filteredDishes = useMemo(() => {
    return DISHES.filter((dish) => {
      const matchesCategory = dish.category === selectedCategory;
      const matchesSearch =
        dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dish.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dish.ingredients.some((i) => i.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesVegetarian = !vegetarianOnly || dish.isVegetarian;
      const matchesPrice = dish.price <= maxPrice;

      return matchesCategory && matchesSearch && matchesVegetarian && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'priceAsc') return a.price - b.price;
      if (sortBy === 'priceDesc') return b.price - a.price;
      return 0;
    });
  }, [selectedCategory, searchQuery, vegetarianOnly, maxPrice, sortBy]);

  return (
    <section id="menu" className="py-24 bg-[#0F0F0F] font-sans relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs text-amber-500 font-mono uppercase tracking-[0.25em] font-medium block">
            ✦ Gastronomic Excellence
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white tracking-tight leading-tight">
            Explore the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-200 to-amber-600 italic font-medium">
              Sovereign Menu
            </span>
          </h2>
          <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
            Every dish is handcrafted using 24K gold foil, hand-ground Kashmiri spice infusions, and slow-smoldering oakwood clay ovens.
          </p>
        </div>

        {/* Search, Filter & Sort Controls Desk */}
        <div className="bg-[#121212] border border-gray-900 rounded-2xl p-5 mb-12 flex flex-col lg:flex-row gap-5 items-center justify-between shadow-xl">
          {/* Search Box */}
          <div className="relative w-full lg:w-96">
            <span className="absolute inset-y-0 left-3.5 flex items-center text-gray-500">
              <Search size={16} />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, caviar, truffles..."
              className="w-full bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/40 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 outline-none transition-all font-sans"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-amber-500 text-xs"
              >
                Clear
              </button>
            )}
          </div>

          {/* Filters Panel */}
          <div className="flex flex-wrap gap-4 items-center w-full lg:w-auto justify-end">
            {/* Vegetarian Toggle */}
            <button
              onClick={() => setVegetarianOnly(!vegetarianOnly)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                vegetarianOnly
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'bg-[#0B0B0B] border-gray-800 text-gray-400 hover:border-gray-700'
              }`}
            >
              <Leaf size={14} className={vegetarianOnly ? 'fill-emerald-400' : ''} />
              Vegetarian Only
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 bg-[#0B0B0B] border border-gray-800 rounded-xl py-2 px-3.5">
              <Filter className="text-gray-500 shrink-0" size={12} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent border-none text-xs text-gray-300 outline-none pr-1 select-none font-sans"
              >
                <option value="rating">Top Rated</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="priceDesc">Price: High to Low</option>
              </select>
            </div>

            {/* Price Slider */}
            <div className="flex items-center gap-3 bg-[#0B0B0B] border border-gray-800 rounded-xl py-1 px-4 text-xs">
              <span className="text-gray-500">Max:</span>
              <input
                type="range"
                min="10"
                max="80"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-24 accent-amber-500 h-1 rounded-lg bg-gray-800 cursor-pointer"
              />
              <span className="text-amber-500 font-mono font-medium">${maxPrice}</span>
            </div>
          </div>
        </div>

        {/* Horizontal Category Selection Tabs */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar scrollbar-none pb-8 border-b border-gray-900/60 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider shrink-0 transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-black shadow-lg shadow-amber-500/10'
                  : 'bg-[#121212] border border-gray-900 text-gray-400 hover:text-white hover:border-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Active Dishes Grid */}
        <AnimatePresence mode="popLayout">
          {filteredDishes.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 flex flex-col items-center justify-center font-sans"
            >
              <RefreshCw className="text-gray-700 stroke-1 animate-spin mb-4" size={48} style={{ animationDuration: '4s' }} />
              <h3 className="font-serif text-lg text-white">No culinary items match</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-sm leading-relaxed">
                Try widening your gourmet filters, adjusting the luxury price slider, or resetting the active query.
              </p>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredDishes.map((dish) => (
                <motion.div
                  layout
                  key={dish.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="bg-[#121212] border border-gray-900 rounded-2xl overflow-hidden hover:border-amber-500/20 group hover:shadow-2xl hover:shadow-amber-500/2 transition-all flex flex-col h-full"
                >
                  {/* Image wrapper with premium tag overlay */}
                  <div className="h-56 relative overflow-hidden bg-gray-950 shrink-0">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                    {/* Left overlay badging */}
                    <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start">
                      {dish.isChefsSpecial && (
                        <span className="bg-[#2C1810]/95 border border-amber-500/40 text-amber-500 text-[9px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider flex items-center gap-1 backdrop-blur-sm shadow-md">
                          <Sparkles size={10} className="text-amber-500" />
                          Chef’s Special
                        </span>
                      )}
                      {dish.isBestSeller && (
                        <span className="bg-amber-500 text-black text-[9px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-md">
                          Best Seller
                        </span>
                      )}
                      {dish.isLimitedEdition && (
                        <span className="bg-red-600 text-white text-[9px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-md animate-pulse">
                          Limited Edition
                        </span>
                      )}
                    </div>

                    {/* Right overlay wishlist button */}
                    <button
                      onClick={() => onToggleFavorite(dish)}
                      className="absolute top-4 right-4 bg-black/70 backdrop-blur-md border border-gray-800 hover:border-amber-500/40 hover:bg-black p-2.5 rounded-full text-white cursor-pointer transition-all shadow-md group/fav"
                    >
                      <Heart
                        size={14}
                        className={`transition-all duration-200 ${
                          isFavorite(dish.id)
                            ? 'fill-red-500 stroke-red-500 scale-110'
                            : 'text-gray-400 group-hover/fav:text-red-400'
                        }`}
                      />
                    </button>

                    {/* Vegetarian / Non-Veg badge on image base */}
                    <div className="absolute bottom-3 left-4 flex items-center gap-1.5">
                      {dish.isVegetarian ? (
                        <span className="bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-[8px] font-bold px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1 backdrop-blur-sm">
                          <Leaf size={10} className="fill-emerald-400" />
                          VEG
                        </span>
                      ) : (
                        <span className="bg-red-950/80 border border-red-500/40 text-red-400 text-[8px] font-bold px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1 backdrop-blur-sm">
                          <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0" />
                          NON-VEG
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description Box */}
                  <div className="p-6 flex flex-col flex-1 text-left justify-between">
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-serif text-lg text-white font-semibold group-hover:text-amber-500 transition-colors leading-snug">
                          {dish.name}
                        </h3>
                        <span className="text-base font-semibold text-amber-500 font-mono shrink-0">
                          ${dish.price.toFixed(2)}
                        </span>
                      </div>

                      <p className="text-gray-400 text-xs leading-relaxed font-light line-clamp-3">
                        {dish.description}
                      </p>

                      {/* Ingredients */}
                      <div className="pt-2">
                        <p className="text-[10px] text-gray-500 font-mono tracking-wide">INGREDIENTS:</p>
                        <p className="text-[10px] text-gray-400 mt-0.5 leading-normal truncate">
                          {dish.ingredients.join(', ')}
                        </p>
                      </div>
                    </div>

                    {/* Stats & Adding Desk */}
                    <div className="pt-5 border-t border-gray-900 mt-5 flex items-center justify-between">
                      {/* Spice and Rating */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1" title={`Rating: ${dish.rating}`}>
                          <span className="text-amber-500 text-xs">★</span>
                          <span className="text-xs text-white font-medium font-mono">{dish.rating}</span>
                        </div>

                        {dish.spiceLevel > 0 && (
                          <div className="flex items-center gap-0.5" title={`Spice Level: ${dish.spiceLevel}`}>
                            {Array.from({ length: dish.spiceLevel }).map((_, i) => (
                              <Flame key={i} size={11} className="text-orange-500 fill-orange-500" />
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Order Button */}
                      <button
                        onClick={() => onAddToCart(dish)}
                        className="flex items-center gap-1.5 bg-[#2C1810] border border-amber-500/30 hover:border-amber-500 text-amber-500 hover:bg-[#3d2319] py-2 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
                      >
                        <ShoppingBag size={13} />
                        Order Now
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
