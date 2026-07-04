/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Table, ChefHat, Compass, Eye } from 'lucide-react';

interface HeroProps {
  onNavigate: (tab: string) => void;
  theme: 'dark' | 'light';
}

export default function Hero({ onNavigate, theme }: HeroProps) {
  const isDark = theme === 'dark';

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Immersive Cinematic Background Image with Dark Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=1920"
          alt="Ethiopian Coffee House Atmosphere"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-105 filter brightness-[0.22]"
        />
        {/* Color overlay to blend with theme */}
        <div className={`absolute inset-0 mix-blend-multiply opacity-80 ${isDark ? 'bg-royal-dark' : 'bg-slate-900'}`} />
        <div className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${
          isDark ? 'from-royal-dark' : 'from-royal-light'
        }`} />
      </div>

      {/* Floating Animated Golden Light Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold-500/5 blur-[120px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-amber-500/5 blur-[120px] animate-pulse pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center space-y-12">
        {/* Upper Micro-Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gold-500/20 text-gold-400 text-xs font-medium tracking-widest uppercase"
        >
          <Sparkles size={13} className="text-gold-500 animate-spin-slow" />
          <span>Highland Clay-Pot Brews • Debre Birhan</span>
        </motion.div>

        {/* Brand Display Header */}
        <div className="space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl sm:text-7xl lg:text-8xl font-light tracking-tight text-white leading-[1.1]"
          >
            Raman Cafe <br />
            <span className="font-medium italic text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-amber-400">
              Highland Heritage
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.4 }}
            className="max-w-2xl mx-auto text-sm sm:text-base lg:text-lg text-slate-300/90 leading-relaxed font-light font-sans"
          >
            Savor the legendary warmth of Ethiopian hospitality in the heart of Debre Birhan. 
            Experience our traditional clay-pot Jebena Bunna, rich sautéed Tibs, spiced Chechebsa, 
            and slow-simmered highland delicacies crafted with honor and authentic mountain herbs.
          </motion.p>
        </div>

        {/* Buttons Action Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 pt-4"
        >
          <button
            onClick={() => onNavigate('menu')}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-white font-medium text-sm tracking-wide transition-all duration-300 shadow-xl shadow-gold-600/25 hover:shadow-gold-500/40 transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
          >
            <Compass size={16} />
            Explore Menu
          </button>

          <button
            onClick={() => onNavigate('reservations')}
            className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium text-sm tracking-wide transition-all duration-300 backdrop-blur-md transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
          >
            <Table size={16} className="text-gold-400" />
            Reserve a Table
          </button>
        </motion.div>

        {/* Trust Indicators / Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto pt-16 border-t border-white/5 text-center"
        >
          <div>
            <span className="block font-serif text-3xl font-semibold text-gold-500">3050m</span>
            <span className="text-[11px] uppercase tracking-wider text-slate-400">Highland Altitude</span>
          </div>
          <div>
            <span className="block font-serif text-3xl font-semibold text-gold-500">100%</span>
            <span className="text-[11px] uppercase tracking-wider text-slate-400">Organic Arabica</span>
          </div>
          <div>
            <span className="block font-serif text-3xl font-semibold text-gold-500">Jebena</span>
            <span className="text-[11px] uppercase tracking-wider text-slate-400">Traditional Brew</span>
          </div>
          <div>
            <span className="block font-serif text-3xl font-semibold text-gold-500">5★</span>
            <span className="text-[11px] uppercase tracking-wider text-slate-400">Guest Ratings</span>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-widest uppercase text-slate-400/80">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-1.5 h-6 rounded-full bg-gold-500/60"
        />
      </div>
    </section>
  );
}
