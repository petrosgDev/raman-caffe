/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingBag, Heart, ShieldCheck, UserCheck, X, Bell, Info } from 'lucide-react';

// Types
import { User, MenuItem, CartItem, Order, Reservation } from './types';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Showcase from './components/Showcase';
import MenuSection from './components/MenuSection';
import ReservationSection from './components/ReservationSection';
import CartDrawer from './components/CartDrawer';
import AuthModal from './components/AuthModal';
import OrderTracker from './components/OrderTracker';
import InfoPages from './components/InfoPages';
import DashboardLayout from './components/DashboardLayout';

interface Toast {
  id: string;
  message: string;
  type: 'info' | 'success' | 'wishlist' | 'cart';
}

export default function App() {
  // Navigation & Screen States
  const [activeTab, setActiveTab] = useState<string>('home'); // home, menu, reservations, about, blog, faq, dashboard
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Business Data States
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  
  // Auth & Session States
  const [user, setUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Active Order & Reservation tracker states
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [activeReservation, setActiveReservation] = useState<Reservation | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Custom Toast Notifications
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Initial Sync
  useEffect(() => {
    fetchMenuItems();

    // Load session user if preserved
    const savedUser = localStorage.getItem('aurelia_session_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Session sync failed', e);
      }
    }

    // Load preserved wishlist
    const savedWish = localStorage.getItem('aurelia_wishlist');
    if (savedWish) {
      try {
        setWishlist(JSON.parse(savedWish));
      } catch (e) {}
    }
  }, []);

  const fetchMenuItems = async () => {
    try {
      const response = await fetch('/api/menu');
      if (response.ok) {
        const data = await response.json();
        setMenuItems(data);
      }
    } catch (e) {
      console.error('Could not fetch gourmet menu:', e);
    }
  };

  // Toast Trigger Helper
  const triggerToast = (message: string, type: Toast['type'] = 'info') => {
    const id = `toast-${Math.random().toString(36).substr(2, 9)}`;
    const newToast: Toast = { id, message, type };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // --- BUSINESS WORKFLOW HANDLERS ---

  const handleAddToCart = (item: MenuItem, notes?: string) => {
    setCart((prevCart) => {
      const existing = prevCart.find((it) => it.menuItem.id === item.id);
      if (existing) {
        return prevCart.map((it) =>
          it.menuItem.id === item.id ? { ...it, quantity: it.quantity + 1 } : it
        );
      }
      return [...prevCart, { menuItem: item, quantity: 1, selectedNotes: notes }];
    });
    triggerToast(`Added ${item.name} to your fine selection.`, 'cart');
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((it) => {
          if (it.menuItem.id === id) {
            const newQty = it.quantity + delta;
            return { ...it, quantity: newQty };
          }
          return it;
        })
        .filter((it) => it.quantity > 0);
    });
  };

  const handleRemoveItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((it) => it.menuItem.id !== id));
    triggerToast('Item removed from selection.', 'info');
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleWishlist = (id: string) => {
    const item = menuItems.find((m) => m.id === id);
    if (!item) return;

    setWishlist((prevWish) => {
      let updated;
      if (prevWish.includes(id)) {
        updated = prevWish.filter((wId) => wId !== id);
        triggerToast(`Removed ${item.name} from culinary wishlist.`, 'info');
      } else {
        updated = [...prevWish, id];
        triggerToast(`Marked ${item.name} as a favorite.`, 'wishlist');
      }
      localStorage.setItem('aurelia_wishlist', JSON.stringify(updated));
      return updated;
    });
  };

  const handleAuthSuccess = (authUser: User, token: string) => {
    setUser(authUser);
    localStorage.setItem('aurelia_session_user', JSON.stringify(authUser));
    triggerToast(`Welcome back, ${authUser.name}. Workspace unlocked.`, 'success');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('aurelia_session_user');
    setActiveTab('home');
    triggerToast('Signed out of Raman Cafe workspace.', 'info');
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddReservation = (res: Reservation) => {
    setActiveReservation(res);
    triggerToast(`Table ${res.tableNumber} booked successfully!`, 'success');
    handleNavigate('home');
  };

  const handleOrderPlaced = (order: Order) => {
    setActiveOrder(order);
    triggerToast(`Order ${order.id} verified and fired to kitchen.`, 'success');
    handleNavigate('home');
  };

  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen relative flex flex-col justify-between transition-colors duration-500 ${
      isDark ? 'bg-royal-dark text-white' : 'bg-royal-light text-slate-900'
    }`}>
      
      {/* Floating Header */}
      <Navbar
        activeTab={activeTab}
        onNavigate={handleNavigate}
        cartCount={cart.reduce((acc, it) => acc + it.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Page Layout Switcher */}
      <main className="flex-grow pt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* 1. HOMEPAGE & SHOWCASE */}
            {activeTab === 'home' && (
              <div className="space-y-4">
                <Hero onNavigate={handleNavigate} theme={theme} />
                
                {/* Active trackers indicators if current order exists */}
                {(activeOrder || activeReservation) && (
                  <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
                    {activeOrder && (
                      <OrderTracker
                        order={activeOrder}
                        onClearActiveOrder={() => setActiveOrder(null)}
                        theme={theme}
                      />
                    )}

                    {activeReservation && (
                      <div className={`p-6 rounded-2xl border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                        isDark ? 'bg-royal-card border-white/5 gold-glow' : 'bg-white border-slate-200 shadow-md'
                      }`}>
                        <div>
                          <span className="font-mono text-gold-500 uppercase tracking-widest text-[10px] block mb-1">Confirmed Registry Table</span>
                          <h4 className="font-serif text-lg font-bold">Your booking is active on Highland Lounge</h4>
                          <p className="text-xs text-slate-400 mt-1">Table {activeReservation.tableNumber} • Guests: {activeReservation.guestsCount} • Date: {activeReservation.date} at {activeReservation.time}</p>
                        </div>
                        <button
                          onClick={() => setActiveReservation(null)}
                          className="px-4 py-2 bg-white/10 hover:bg-white/15 border border-white/10 rounded-lg text-xs font-semibold cursor-pointer text-white"
                        >
                          Clear Notice
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <Showcase
                  specials={menuItems.filter((m) => m.isChefSpecial)}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  theme={theme}
                />
              </div>
            )}

            {/* 2. CULINARY MENU SECTION */}
            {activeTab === 'menu' && (
              <MenuSection
                menuItems={menuItems}
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                theme={theme}
              />
            )}

            {/* 3. TABLE RESERVATIONS SECTION */}
            {activeTab === 'reservations' && (
              <ReservationSection
                user={user}
                onOpenAuth={() => setIsAuthOpen(true)}
                onAddReservation={handleAddReservation}
                theme={theme}
              />
            )}

            {/* 4. SECTIONS (ABOUT, BLOG, GALLERY, FAQ) */}
            {['about', 'blog', 'gallery', 'faq'].includes(activeTab) && (
              <InfoPages activeSection={activeTab as any} theme={theme} />
            )}

            {/* 5. MULTI-ROLE SaaS DASHBOARD */}
            {activeTab === 'dashboard' && user && (
              <DashboardLayout
                user={user}
                onLogout={handleLogout}
                menuItems={menuItems}
                onRefreshMenu={fetchMenuItems}
                theme={theme}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Sliding Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cart={cart}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            user={user}
            onOpenAuth={() => {
              setIsCartOpen(false);
              setIsAuthOpen(true);
            }}
            onOrderPlaced={handleOrderPlaced}
            theme={theme}
          />
        )}
      </AnimatePresence>

      {/* Floating Authenticate Modal */}
      <AnimatePresence>
        {isAuthOpen && (
          <AuthModal
            isOpen={isAuthOpen}
            onClose={() => setIsAuthOpen(false)}
            onAuthSuccess={handleAuthSuccess}
            theme={theme}
          />
        )}
      </AnimatePresence>

      {/* Floating custom Toast Notifications manager */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ type: 'spring', damping: 20, stiffness: 220 }}
              className={`p-4 rounded-xl border flex items-center gap-3 shadow-xl backdrop-blur-md pointer-events-auto ${
                isDark 
                  ? 'bg-royal-card border-gold-500/20 text-white' 
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-500">
                {toast.type === 'success' && <ShieldCheck size={16} />}
                {toast.type === 'wishlist' && <Heart size={16} fill="currentColor" />}
                {toast.type === 'cart' && <ShoppingBag size={16} />}
                {toast.type === 'info' && <Info size={16} />}
              </div>
              <div className="flex-1 text-xs font-medium pr-4 leading-normal">
                {toast.message}
              </div>
              <button
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                className="text-slate-400 hover:text-slate-100 transition-colors"
              >
                ✕
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Footer Block */}
      <footer className={`py-12 border-t text-center space-y-4 text-xs ${
        isDark ? 'bg-black/40 border-white/5 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif text-base font-bold tracking-wide text-gold-500">Raman Cafe</span>
            <span className="opacity-60">|</span>
            <span className="opacity-80">© 2026 Raman Cafe, Debre Birhan. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4 opacity-80">
            <button onClick={() => handleNavigate('faq')} className="hover:text-gold-500 transition-colors cursor-pointer">Protocol</button>
            <button onClick={() => handleNavigate('about')} className="hover:text-gold-500 transition-colors cursor-pointer">Legacy</button>
            <button onClick={() => handleNavigate('blog')} className="hover:text-gold-500 transition-colors cursor-pointer">Journal</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
