/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, ShoppingBag, Table, Menu, X, User, Moon, Sun, Laptop, ShieldCheck } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  user: UserType | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function Navbar({
  activeTab,
  onNavigate,
  cartCount,
  onOpenCart,
  user,
  onOpenAuth,
  onLogout,
  theme,
  onToggleTheme
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Salon', key: 'home' },
    { label: 'Culinary Menu', key: 'menu' },
    { label: 'Reservations', key: 'reservations' },
    { label: 'Legacy', key: 'about' },
    { label: 'Journal', key: 'blog' },
    { label: 'Protocol', key: 'faq' }
  ];

  const handleNavClick = (key: string) => {
    onNavigate(key);
    setMobileMenuOpen(false);
  };

  const isDark = theme === 'dark';

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-6 py-4">
      {/* Centered Floating Container */}
      <nav className={`max-w-7xl mx-auto rounded-full px-6 py-3.5 flex items-center justify-between border transition-all duration-300 ${
        isDark 
          ? 'bg-[#120B07]/80 border-white/5 text-white backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.4)]' 
          : 'bg-white/70 border-slate-200/80 text-slate-900 backdrop-blur-md shadow-md'
      }`}>
         
        {/* Logo Icon & Branding */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 cursor-pointer group text-left select-none"
        >
          <img
            src="/src/assets/images/raman_cafe_logo_1783175745361.jpg"
            alt="Raman Cafe Logo"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full border border-gold-500/30 object-cover shadow-[0_0_15px_rgba(184,134,11,0.3)] transition-transform duration-300 group-hover:scale-105"
          />
          <div>
            <span className="font-serif text-lg font-bold tracking-wide block leading-none">Raman</span>
            <span className="text-[8px] text-gold-500 uppercase tracking-widest font-semibold block mt-0.5">Cafe & Lounge</span>
          </div>
        </button>

        {/* Desktop menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNavClick(item.key)}
              className={`text-xs uppercase tracking-widest font-medium transition-colors cursor-pointer select-none relative pb-1 ${
                activeTab === item.key 
                  ? 'text-gold-500 font-bold' 
                  : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
              {activeTab === item.key && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 rounded-full"
                />
              )}
            </button>
          ))}
        </div>

        {/* Action controls (Cart, Auth, Theme, Mobile toggle) */}
        <div className="flex items-center gap-3">
          
          {/* Theme Toggler Button */}
          <button
            onClick={onToggleTheme}
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              isDark ? 'hover:bg-white/10 text-gold-400' : 'hover:bg-slate-100 text-gold-600'
            }`}
            title={isDark ? 'Sartorial Light Mode' : 'Cinematic Dark Mode'}
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Cart triggers */}
          <button
            onClick={onOpenCart}
            className={`p-2 rounded-full transition-colors cursor-pointer relative ${
              isDark ? 'hover:bg-white/10 text-slate-300 hover:text-white' : 'hover:bg-slate-100 text-slate-600 hover:text-slate-950'
            }`}
          >
            <ShoppingBag size={15} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold-500 text-white rounded-full text-[8px] font-bold flex items-center justify-center border border-black animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Auth triggers */}
          {user ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleNavClick('dashboard')}
                className={`flex items-center gap-2 p-1.5 rounded-full border text-xs font-semibold cursor-pointer select-none ${
                  activeTab === 'dashboard'
                    ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                    : isDark ? 'border-white/5 bg-black/40 text-slate-300 hover:bg-black/60' : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 shadow-sm'
                }`}
              >
                <img src={user.avatar} alt={user.name} referrerPolicy="no-referrer" className="w-5 h-5 rounded-full object-cover" />
                <span className="hidden sm:inline pr-1 font-mono text-[10px] uppercase font-bold text-gold-500">{user.role}</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-4 py-2 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 text-white text-xs font-semibold rounded-full shadow-md shadow-gold-500/10 cursor-pointer"
            >
              Sign In
            </button>
          )}

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-full transition-colors cursor-pointer ${
              isDark ? 'hover:bg-white/10 text-white' : 'hover:bg-slate-100 text-slate-900'
            }`}
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Slide-in Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`absolute top-20 left-6 right-6 p-6 rounded-2xl border flex flex-col gap-4 lg:hidden ${
              isDark ? 'bg-royal-card border-white/5 text-white shadow-2xl backdrop-blur-xl' : 'bg-white border-slate-200 text-slate-900 shadow-2xl'
            }`}
          >
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavClick(item.key)}
                className={`text-left py-2 text-xs uppercase tracking-widest font-medium border-b border-white/5 pb-2 cursor-pointer ${
                  activeTab === item.key ? 'text-gold-500 font-bold' : 'opacity-80'
                }`}
              >
                {item.label}
              </button>
            ))}
            {user && (
              <button
                onClick={() => handleNavClick('dashboard')}
                className="text-left py-2 text-xs uppercase tracking-widest font-bold text-gold-500 cursor-pointer"
              >
                👑 My Command Workspace
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
