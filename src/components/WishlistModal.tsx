import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingBag, Info } from 'lucide-react';
import { Dish } from '../types';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Dish[];
  onToggleFavorite: (dish: Dish) => void;
  onAddToCart: (dish: Dish) => void;
}

export default function WishlistModal({
  isOpen,
  onClose,
  favorites,
  onToggleFavorite,
  onAddToCart,
}: WishlistModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-lg max-h-[80vh] overflow-hidden rounded-2xl border border-amber-500/20 bg-[#0F0F0F] flex flex-col shadow-2xl"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

            {/* Header */}
            <div className="p-6 border-b border-gray-900 flex justify-between items-center">
              <div className="flex items-center gap-2 text-amber-500">
                <Heart className="fill-amber-500" size={22} />
                <h3 className="font-serif text-2xl text-white">Your Gastronomic Favorites</h3>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-amber-500 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {favorites.length === 0 ? (
                <div className="text-center py-12 flex flex-col items-center">
                  <Heart className="text-gray-700 stroke-1 mb-4 animate-pulse" size={60} />
                  <p className="text-sm text-gray-400 font-sans">Your culinary wishlist is empty.</p>
                  <p className="text-xs text-amber-500/60 mt-1 font-serif italic">
                    Explore our menu to pin gourmet masterpieces.
                  </p>
                </div>
              ) : (
                favorites.map((dish) => (
                  <motion.div
                    key={dish.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex items-center gap-4 bg-[#141414] border border-gray-900 rounded-xl p-3 hover:border-amber-500/10 transition-all"
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 object-cover rounded-lg border border-gray-800"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif text-sm text-white truncate">{dish.name}</h4>
                        <span className="text-sm font-semibold text-amber-500 font-sans">
                          ${dish.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 font-sans truncate mt-0.5">
                        {dish.description}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] bg-amber-500/10 border border-amber-500/20 text-amber-500 px-2 py-0.5 rounded-full font-sans uppercase tracking-widest">
                          {dish.category}
                        </span>
                        {dish.isVegetarian ? (
                          <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-sans">
                            VEG
                          </span>
                        ) : (
                          <span className="text-[10px] bg-red-500/10 border border-red-500/20 text-red-400 px-2 py-0.5 rounded-full font-sans">
                            NON-VEG
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => onAddToCart(dish)}
                        className="bg-amber-500 hover:bg-amber-600 text-black p-2 rounded-lg transition-colors"
                        title="Add to order"
                      >
                        <ShoppingBag size={16} />
                      </button>
                      <button
                        onClick={() => onToggleFavorite(dish)}
                        className="text-gray-500 hover:text-red-500 p-2 rounded-lg transition-colors"
                        title="Remove"
                      >
                        <Heart className="fill-red-500 stroke-red-500" size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-[#121212] border-t border-gray-900 flex items-center gap-2 text-[11px] text-gray-500 font-sans">
              <Info size={14} className="text-amber-500/80 shrink-0" />
              <span>Favorites are persisted securely in your local tasting cabinet.</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
