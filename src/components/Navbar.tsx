import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag, Heart, User, LogOut, ChevronDown, Award } from 'lucide-react';
import { UserSession } from '../types';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  session: UserSession | null;
  onLogout: () => void;
  onOpenLogin: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({
  cartCount,
  wishlistCount,
  session,
  onLogout,
  onOpenLogin,
  onOpenCart,
  onOpenWishlist,
  onNavigate,
  activeSection,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'menu', label: 'Menu' },
    { id: 'ai-recommender', label: 'AI Match' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'chef', label: 'Chef' },
    { id: 'reservations', label: 'Reservations' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-45 transition-all duration-350 font-sans ${
        isScrolled
          ? 'bg-[#0B0B0B]/90 border-b border-amber-500/10 backdrop-blur-md py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Branding */}
        <button
          onClick={() => handleItemClick('home')}
          className="flex items-center gap-2 group cursor-pointer text-left"
        >
          <div className="flex flex-col">
            <span className="font-serif text-2xl tracking-widest text-white font-semibold flex items-center gap-1.5">
              ROYAL SPICE
              <span className="text-amber-500 text-xs animate-pulse">✦</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-amber-500 font-mono mt-0.5">
              michelin haute cuisine
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-7">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`text-xs uppercase tracking-widest transition-all duration-200 cursor-pointer relative py-1 ${
                activeSection === item.id
                  ? 'text-amber-500 font-medium'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-amber-500"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Action Controls & Dynamic Profile Desk */}
        <div className="hidden lg:flex items-center gap-5">
          {/* Favorites Wishlist Toggler */}
          <button
            onClick={onOpenWishlist}
            className="text-gray-300 hover:text-amber-500 transition-colors relative cursor-pointer"
            title="Favorites"
          >
            <Heart size={18} className={wishlistCount > 0 ? 'fill-amber-500 text-amber-500' : ''} />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-500 text-black text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Platter Toggler */}
          <button
            onClick={onOpenCart}
            className="text-gray-300 hover:text-amber-500 transition-colors relative cursor-pointer"
            title="Silver Platter"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-500 text-black text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Profile Desk */}
          {session ? (
            <div className="relative font-sans">
              <button
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="flex items-center gap-2 text-xs uppercase tracking-widest text-amber-500 border border-amber-500/20 bg-amber-500/5 px-3.5 py-1.5 rounded-xl hover:bg-amber-500/10 cursor-pointer transition-all"
              >
                <User size={14} />
                <span className="max-w-[80px] truncate">{session.name}</span>
                <ChevronDown size={12} />
              </button>

              <AnimatePresence>
                {showUserDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2.5 w-48 rounded-xl border border-amber-500/10 bg-[#0F0F0F] p-2 shadow-2xl z-50 font-sans"
                  >
                    {session.role === 'admin' && (
                      <div className="px-3 py-1.5 border-b border-gray-900 mb-1 text-[10px] text-amber-500 flex items-center gap-1 font-mono uppercase tracking-widest">
                        <Award size={12} />
                        Concierge Level
                      </div>
                    )}
                    <button
                      onClick={() => {
                        handleItemClick('reservations');
                        setShowUserDropdown(false);
                      }}
                      className="w-full text-left text-xs text-gray-300 hover:text-amber-500 p-2 rounded-lg hover:bg-gray-900 transition-colors cursor-pointer"
                    >
                      {session.role === 'admin' ? 'Manage Reservations' : 'Your Bookings'}
                    </button>
                    <button
                      onClick={() => {
                        onLogout();
                        setShowUserDropdown(false);
                      }}
                      className="w-full text-left text-xs text-red-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-950/20 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <LogOut size={12} />
                      Exit Inner Circle
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              className="text-gray-300 hover:text-amber-500 text-xs uppercase tracking-widest flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <User size={14} />
              Diner Access
            </button>
          )}

          {/* Book Now glowing button */}
          <button
            onClick={() => handleItemClick('reservations')}
            className="relative overflow-hidden rounded-xl bg-[#2C1810] border border-amber-500/30 hover:border-amber-500 text-amber-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider shadow-lg hover:shadow-amber-500/10 cursor-pointer transition-all"
          >
            Book Table
          </button>
        </div>

        {/* Mobile controls & Toggle */}
        <div className="flex lg:hidden items-center gap-4">
          <button
            onClick={onOpenWishlist}
            className="text-gray-300 hover:text-amber-500 relative cursor-pointer"
          >
            <Heart size={18} className={wishlistCount > 0 ? 'fill-amber-500 text-amber-500' : ''} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-black text-[8px] font-bold w-3.5 h-3.5 flex items-center justify-center rounded-full">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenCart}
            className="text-gray-300 hover:text-amber-500 relative cursor-pointer"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-black text-[8px] font-bold w-3.5 h-3.5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white hover:text-amber-500 transition-colors p-1 cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0F0F0F] border-b border-gray-900 mt-4 overflow-hidden shadow-2xl font-sans"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`text-left text-sm uppercase tracking-widest py-1 transition-colors ${
                    activeSection === item.id ? 'text-amber-500 font-semibold' : 'text-gray-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="h-[1px] bg-gray-900 my-1" />

              {session ? (
                <div className="flex flex-col gap-3">
                  <div className="text-xs text-amber-500 flex items-center gap-2">
                    <User size={14} />
                    <span>Logged in as: {session.name}</span>
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-left text-xs text-red-400 font-medium py-1"
                  >
                    Sign Out Profile
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    onOpenLogin();
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-left text-xs text-amber-500 font-semibold py-1"
                >
                  Diner Inner Circle Login
                </button>
              )}

              <button
                onClick={() => handleItemClick('reservations')}
                className="w-full text-center bg-gradient-to-r from-amber-600 to-amber-500 text-black py-2.5 rounded-xl font-semibold text-xs uppercase tracking-widest mt-1 shadow-lg shadow-amber-500/5"
              >
                Reserve Sovereign Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
