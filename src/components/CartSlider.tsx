import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingCart, Plus, Minus, CreditCard, Sparkles, AlertCircle } from 'lucide-react';
import { CartItem } from '../types';
import { useState } from 'react';

interface CartSliderProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onCheckoutSuccess: () => void;
}

export default function CartSlider({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckoutSuccess,
}: CartSliderProps) {
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [tableNumber, setTableNumber] = useState('');
  const [deliveryType, setDeliveryType] = useState<'Table' | 'Deliver'>('Table');

  // Pricing calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.dish.price * item.quantity, 0);
  const michelinTax = subtotal * 0.08; // 8% Luxury Culinary Tax
  const serviceCharge = subtotal > 0 ? 10.00 : 0; // Fixed Service & Sommelier Charge
  const discountAmount = subtotal * discount;
  const total = subtotal + michelinTax + serviceCharge - discountAmount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'ROYAL20') {
      setDiscount(0.20);
      setPromoApplied(true);
    } else {
      alert('Invalid luxury code. Try "ROYAL20" for 20% elite discount!');
    }
  };

  const handlePay = async () => {
    if (deliveryType === 'Table' && !tableNumber) {
      alert('Please enter your Suite or Table Number for synchronized silver service.');
      return;
    }
    setIsCheckingOut(true);
    // Simulate luxury transaction
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsCheckingOut(false);
    onCheckoutSuccess();
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          {/* Blur background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Slider Panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="w-screen max-w-md bg-[#0F0F0F] border-l border-amber-500/10 flex flex-col shadow-2xl relative"
            >
              <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-amber-500/30 to-transparent" />

              {/* Slider Header */}
              <div className="p-6 border-b border-gray-900 flex justify-between items-center">
                <div className="flex items-center gap-2 text-white">
                  <ShoppingCart className="text-amber-500" size={20} />
                  <h3 className="font-serif text-2xl tracking-wide">Silver Platter</h3>
                  <span className="text-xs bg-amber-500/10 border border-amber-500/20 text-amber-500 px-2.5 py-0.5 rounded-full font-sans">
                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)} items
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-amber-500 transition-colors p-1 rounded-lg hover:bg-gray-900"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Slider Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <ShoppingCart className="text-gray-800 mb-4 stroke-1" size={64} />
                    <h4 className="font-serif text-lg text-white">Your platter is empty</h4>
                    <p className="text-xs text-gray-500 mt-1 max-w-[240px]">
                      Select from our Michelin-star culinary menu to curate your premium tasting selection.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      {cartItems.map((item, index) => (
                        <div
                          key={`${item.dish.id}-${index}`}
                          className="flex gap-4 bg-[#141414] border border-gray-900 rounded-xl p-3 relative hover:border-amber-500/10 transition-all"
                        >
                          <img
                            src={item.dish.image}
                            alt={item.dish.name}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 object-cover rounded-lg border border-gray-800"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-serif text-sm text-white truncate">{item.dish.name}</h4>
                            <span className="text-xs text-amber-500 font-semibold font-sans mt-0.5 block">
                              ${item.dish.price.toFixed(2)}
                            </span>

                            {/* Spiciness indicator if applicable */}
                            {item.selectedSpice !== undefined && item.selectedSpice > 0 && (
                              <div className="text-[10px] text-orange-400 mt-1 flex items-center gap-1">
                                <Sparkles size={10} />
                                Spice Level: {item.selectedSpice}
                              </div>
                            )}

                            {/* Controls */}
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center gap-2.5 bg-[#0B0B0B] border border-gray-800 rounded-lg p-1">
                                <button
                                  onClick={() => onUpdateQuantity(index, -1)}
                                  className="text-gray-400 hover:text-amber-500 p-0.5 rounded transition-colors"
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="text-xs font-semibold text-white w-4 text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(index, 1)}
                                  className="text-gray-400 hover:text-amber-500 p-0.5 rounded transition-colors"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>

                              <button
                                onClick={() => onRemoveItem(index)}
                                className="text-gray-500 hover:text-red-500 p-1.5 rounded transition-colors"
                                title="Remove item"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Mode & Table Selector */}
                    <div className="border-t border-gray-900 pt-4 space-y-3">
                      <h4 className="text-xs text-amber-500/80 font-mono uppercase tracking-widest">
                        Dining Service Mode
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setDeliveryType('Table')}
                          className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                            deliveryType === 'Table'
                              ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                              : 'border-gray-800 bg-[#121212] text-gray-400 hover:border-gray-700'
                          }`}
                        >
                          Silver Table Service
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeliveryType('Deliver')}
                          className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                            deliveryType === 'Deliver'
                              ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                              : 'border-gray-800 bg-[#121212] text-gray-400 hover:border-gray-700'
                          }`}
                        >
                          Luxury Suite Delivery
                        </button>
                      </div>

                      {deliveryType === 'Table' ? (
                        <div>
                          <input
                            type="text"
                            value={tableNumber}
                            onChange={(e) => setTableNumber(e.target.value)}
                            placeholder="Enter Table or Salon Suite (e.g. Table 12)"
                            className="w-full bg-[#161616] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2 px-3 text-xs text-white placeholder-gray-600 outline-none transition-all"
                          />
                        </div>
                      ) : (
                        <div className="text-[11px] text-gray-400 flex items-start gap-1.5 bg-amber-500/5 p-2.5 rounded-lg border border-amber-500/10">
                          <AlertCircle size={14} className="text-amber-500 shrink-0 mt-0.5" />
                          <span>
                            Suite Delivery utilizes copper cloches and butler transportation. Available for active resort chambers.
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Promo Codes */}
                    <div className="border-t border-gray-900 pt-4">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          disabled={promoApplied}
                          placeholder={promoApplied ? 'ROYAL20 Applied' : 'Elite Access Code (e.g. ROYAL20)'}
                          className="flex-1 bg-[#161616] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2 px-3 text-xs text-white placeholder-gray-600 outline-none transition-all font-mono"
                        />
                        <button
                          onClick={handleApplyPromo}
                          disabled={promoApplied || !promoCode}
                          className="bg-[#2C1810] border border-amber-500/30 hover:border-amber-500 hover:bg-[#3d2319] text-amber-500 text-xs px-4 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Apply
                        </button>
                      </div>
                      {promoApplied && (
                        <p className="text-[10px] text-emerald-400 font-mono mt-1">
                          ✓ Code Accepted: 20% Sovereign Discount applied.
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Slider Footer */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-gray-900 bg-[#121212]/90 backdrop-blur-md space-y-4">
                  <div className="space-y-1.5 text-xs font-sans">
                    <div className="flex justify-between text-gray-400">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Sovereign Discount (20%)</span>
                        <span>-${discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-gray-400">
                      <span>Michelin Culinary Tax (8%)</span>
                      <span>${michelinTax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Sommelier & Butler Service</span>
                      <span>${serviceCharge.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-base font-semibold text-white pt-2 border-t border-gray-800">
                      <span>Sovereign Total</span>
                      <span className="text-amber-500 font-mono">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handlePay}
                    disabled={isCheckingOut}
                    className="w-full relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 py-3 text-sm font-semibold text-black shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isCheckingOut ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>Synchronizing Secure Vault...</span>
                      </>
                    ) : (
                      <>
                        <CreditCard size={18} />
                        <span>Confirm Sovereign Order</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
