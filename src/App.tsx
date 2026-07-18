import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MenuSection from './components/MenuSection';
import AIRecommender from './components/AIRecommender';
import GallerySection from './components/GallerySection';
import MeetChef from './components/MeetChef';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Reservations from './components/Reservations';
import Footer from './components/Footer';
import CartSlider from './components/CartSlider';
import WishlistModal from './components/WishlistModal';
import LoginModal from './components/LoginModal';
import LiveChat from './components/LiveChat';
import { Dish, CartItem, UserSession } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShieldCheck } from 'lucide-react';

export default function App() {
  // Navigation active anchors
  const [activeSection, setActiveSection] = useState('home');

  // Modular visibility toggles
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Global Cart & Wishlist storage
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<Dish[]>([]);

  // Premium User Session
  const [session, setSession] = useState<UserSession | null>(null);

  // Premium Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync state from LocalStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('royal_spice_cart');
    const savedFavs = localStorage.getItem('royal_spice_favorites');
    const savedSession = localStorage.getItem('royal_spice_session');

    if (savedCart) setCartItems(JSON.parse(savedCart));
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
    if (savedSession) setSession(JSON.parse(savedSession));
  }, []);

  // Save changes to localStorage
  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem('royal_spice_cart', JSON.stringify(items));
  };

  const saveFavs = (favs: Dish[]) => {
    setFavorites(favs);
    localStorage.setItem('royal_spice_favorites', JSON.stringify(favs));
  };

  // Toast Helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Cart controls
  const handleAddToCart = (dish: Dish, spiceLevel?: number) => {
    const existingIndex = cartItems.findIndex((item) => item.dish.id === dish.id);

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      saveCart(updated);
    } else {
      const newItem: CartItem = {
        dish,
        quantity: 1,
        selectedSpice: spiceLevel || dish.spiceLevel || 0
      };
      saveCart([...cartItems, newItem]);
    }
    triggerToast(`Added ${dish.name} to your Silver Platter.`);
  };

  const handleUpdateQuantity = (index: number, delta: number) => {
    const updated = [...cartItems];
    updated[index].quantity += delta;

    if (updated[index].quantity <= 0) {
      updated.splice(index, 1);
    }
    saveCart(updated);
  };

  const handleRemoveItem = (index: number) => {
    const updated = [...cartItems];
    const removedName = updated[index].dish.name;
    updated.splice(index, 1);
    saveCart(updated);
    triggerToast(`Removed ${removedName} from your platter.`);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  // Favorites/Wishlist controls
  const handleToggleFavorite = (dish: Dish) => {
    const exists = favorites.some((f) => f.id === dish.id);
    let updated: Dish[] = [];

    if (exists) {
      updated = favorites.filter((f) => f.id !== dish.id);
      triggerToast(`Removed ${dish.name} from your tasting favorites.`);
    } else {
      updated = [...favorites, dish];
      triggerToast(`Pinned ${dish.name} to your tasting favorites.`);
    }
    saveFavs(updated);
  };

  // Session handler
  const handleLoginSuccess = (user: UserSession) => {
    setSession(user);
    localStorage.setItem('royal_spice_session', JSON.stringify(user));
    triggerToast(`Welcome to the Sovereign Sanctuary, ${user.name}.`);
  };

  const handleLogout = () => {
    setSession(null);
    localStorage.removeItem('royal_spice_session');
    triggerToast('Securely exited the Sovereign Inner Circle.');
  };

  // Smooth scroll navigate helper
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // height of sticky bar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  // Section Observer to highlight active link on scroll
  useEffect(() => {
    const sections = ['home', 'about', 'menu', 'ai-recommender', 'gallery', 'chef', 'reservations', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120; // offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative bg-[#0B0B0B] text-white min-h-screen overflow-x-hidden font-sans antialiased selection:bg-amber-500 selection:text-black">
      
      {/* Sticky Premium Navbar */}
      <Navbar
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={favorites.length}
        session={session}
        onLogout={handleLogout}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onNavigate={handleNavigate}
        activeSection={activeSection}
      />

      {/* Main Structural Layout Modules */}
      <main className="relative z-10">
        
        {/* Full-Screen Hero */}
        <Hero
          onViewMenu={() => handleNavigate('menu')}
          onBookTable={() => handleNavigate('reservations')}
        />

        {/* Heritage Timeline Section */}
        <About />

        {/* Filtered, Tabbed Luxury Menu */}
        <MenuSection
          onAddToCart={handleAddToCart}
          onToggleFavorite={handleToggleFavorite}
          favorites={favorites}
        />

        {/* AI Food Match Recommendation Desk */}
        <AIRecommender
          onAddToCart={handleAddToCart}
          onToggleFavorite={handleToggleFavorite}
          favorites={favorites}
        />

        {/* Aesthetic Masonry Photo Gallery */}
        <GallerySection />

        {/* Michelin Kitchen Directors Profiles */}
        <MeetChef />

        {/* Distinctive Value Previews (Fresh ingredients, Acoustic harp, Free Wifi) */}
        <WhyChooseUs />

        {/* Online Reservation Calendar & Admin Log Desk */}
        <Reservations session={session} />

        {/* Contacts & Dark Mock Maps */}
        <Contact />

      </main>

      {/* Luxury Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating Concierge Chat Agent */}
      <LiveChat />

      {/* --- FLOATING SLIDERS & MODALS --- */}
      
      {/* Dynamic Platter Cart */}
      <CartSlider
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onCheckoutSuccess={() => {
          triggerToast('Sovereign order placed. Cloches are preparing.');
        }}
      />

      {/* Favorites Wishlist Modal */}
      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={(dish) => {
          handleAddToCart(dish);
          setIsWishlistOpen(false);
        }}
      />

      {/* Login Profile Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* GLOBAL TOAST BANNER */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-[#121212]/95 border border-amber-500/20 px-4.5 py-3 rounded-xl shadow-2xl shadow-amber-500/5 backdrop-blur-md text-xs font-medium text-white max-w-sm text-left"
          >
            <ShieldCheck className="text-amber-500 shrink-0" size={18} />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
