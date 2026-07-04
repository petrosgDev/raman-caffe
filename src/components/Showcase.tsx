/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Clock, Flame, Heart, ShoppingBag, ChevronRight, Info, Eye, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { MenuItem } from '../types';

interface ShowcaseProps {
  specials: MenuItem[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (item: MenuItem, notes?: string) => void;
  theme: 'dark' | 'light';
}

export default function Showcase({ specials, wishlist, onToggleWishlist, onAddToCart, theme }: ShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [notes, setNotes] = useState('');
  const [showAddedMsg, setShowAddedMsg] = useState(false);

  const activeDish = specials[activeIdx] || specials[0];

  const handleAddToCart = () => {
    if (!activeDish) return;
    onAddToCart(activeDish, notes);
    setNotes('');
    setShowAddedMsg(true);
    setTimeout(() => setShowAddedMsg(false), 2000);
  };

  if (!activeDish) return null;

  const isDark = theme === 'dark';

  return (
    <section className={`py-24 relative overflow-hidden ${isDark ? 'bg-royal-dark text-white' : 'bg-royal-light text-slate-900'}`}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <div className="flex items-center gap-2 text-gold-500 font-medium text-xs uppercase tracking-widest mb-3">
              <Sparkles size={14} />
              <span>Chef's Masterpieces</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight">
              Curated <span className="font-semibold italic text-gold-500">Specials</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {specials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
                  idx === activeIdx ? 'w-10 bg-gold-500' : 'w-2.5 bg-gold-500/30'
                }`}
                aria-label={`Showcase item ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Dynamic Display Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Gorgeous Luxury Food Imagery */}
          <div className="lg:col-span-6 relative flex justify-center">
            {/* Visual Backlight Glow */}
            <div className="absolute inset-0 bg-gold-500/10 rounded-full blur-[100px] transform scale-75 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDish.id}
                initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotate: 3 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative group cursor-pointer"
                onClick={() => setIsQuickViewOpen(true)}
              >
                {/* Image Border Accent */}
                <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-gold-600 to-amber-400 opacity-30 group-hover:opacity-60 blur-sm transition duration-1000" />
                
                <div className="relative w-[340px] h-[340px] sm:w-[450px] sm:h-[450px] rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src={activeDish.image}
                    alt={activeDish.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Category Pill Tag */}
                  <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full glass border border-white/10 text-xs font-semibold text-gold-400">
                    {activeDish.category}
                  </div>

                  {/* Heart / Wishlist Trigger */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(activeDish.id);
                    }}
                    className={`absolute top-6 right-6 p-3 rounded-full transition-all duration-300 backdrop-blur-md cursor-pointer ${
                      wishlist.includes(activeDish.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-black/40 text-white border border-white/10 hover:bg-black/60'
                    }`}
                  >
                    <Heart size={16} fill={wishlist.includes(activeDish.id) ? 'currentColor' : 'none'} />
                  </button>

                  {/* Bottom Image Micro Tag */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                    <div>
                      <h4 className="font-serif text-lg tracking-wide">{activeDish.name}</h4>
                      <p className="text-xs text-gold-400 font-mono">{activeDish.price} ETB</p>
                    </div>
                    <div className="flex items-center gap-1 bg-black/50 px-3 py-1 rounded-full text-xs border border-white/10">
                      <Clock size={12} className="text-gold-400" />
                      <span>{activeDish.prepTime} Mins</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side: Premium Details, Ingredients, Nutrition Breakdown */}
          <div className="lg:col-span-6 space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDish.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                {/* Header Info */}
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-gold-500 tracking-widest uppercase">Highland Selection</span>
                    <div className="flex items-center gap-1 text-gold-500 text-xs">
                      <span>★</span>
                      <span className="font-semibold text-slate-300">{activeDish.rating}</span>
                      <span className="opacity-60 font-light">({activeDish.reviewsCount} reviews)</span>
                    </div>
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight tracking-wide">
                    {activeDish.name}
                  </h3>
                  <p className={`text-sm leading-relaxed font-light ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {activeDish.description}
                  </p>
                </div>

                {/* Preparation Time & Calorie Counter */}
                <div className="grid grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl border flex items-center gap-3 ${
                    isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-100 shadow-sm'
                  }`}>
                    <div className="p-2.5 rounded-lg bg-gold-500/10 text-gold-500">
                      <Clock size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">Preparation Time</span>
                      <span className="text-sm font-semibold">{activeDish.prepTime} minutes</span>
                    </div>
                  </div>

                  <div className={`p-4 rounded-xl border flex items-center gap-3 ${
                    isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-100 shadow-sm'
                  }`}>
                    <div className="p-2.5 rounded-lg bg-gold-500/10 text-gold-500">
                      <Flame size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">Energy Density</span>
                      <span className="text-sm font-semibold">{activeDish.calories} kcal</span>
                    </div>
                  </div>
                </div>

                {/* Elegant Ingredients */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold tracking-wider uppercase text-slate-400 block">Organic Ingredients</span>
                  <div className="flex flex-wrap gap-2">
                    {activeDish.ingredients.map((ing, i) => (
                      <span
                        key={i}
                        className={`text-xs px-3 py-1.5 rounded-lg border ${
                          isDark ? 'bg-black/40 border-white/5 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                        }`}
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Macro Nutrition Indicators */}
                <div className="space-y-3">
                  <span className="text-xs font-semibold tracking-wider uppercase text-slate-400 block">Macronutrient Breakdown</span>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400">Protein</span>
                        <span className="font-semibold text-gold-500">{activeDish.nutrition.protein}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gold-500 rounded-full" style={{ width: '65%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400">Carbohydrates</span>
                        <span className="font-semibold text-gold-500">{activeDish.nutrition.carbs}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gold-500 rounded-full animate-pulse" style={{ width: '40%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400">Healthy Fats</span>
                        <span className="font-semibold text-gold-500">{activeDish.nutrition.fat}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gold-500 rounded-full" style={{ width: '80%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Allergens Warning Badge if any */}
                {activeDish.allergens.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/15 flex items-center gap-2.5">
                    <ShieldAlert size={14} className="text-amber-500" />
                    <span className="text-xs text-amber-500 font-medium">
                      Allergens warning: contains {activeDish.allergens.join(', ')}
                    </span>
                  </div>
                )}

                {/* Interactive Notes Input before checkout */}
                <div className="pt-2">
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Traditional instructions (e.g. Extra spiced butter, fasting option)..."
                    className={`w-full px-4 py-2 text-xs rounded-lg border focus:outline-none transition-colors ${
                      isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                </div>

                {/* Add to Order Button */}
                <div className="flex gap-4 pt-2">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-white font-medium rounded-xl text-sm transition-all duration-300 shadow-lg shadow-gold-600/20 transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={16} />
                    <span>Experience Specially — Add to Order</span>
                  </button>

                  <button
                    onClick={() => setIsQuickViewOpen(true)}
                    className={`p-4 rounded-xl border transition-colors cursor-pointer ${
                      isDark ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-slate-100 border-slate-200 hover:bg-slate-200'
                    }`}
                    title="Quick Gallery View"
                  >
                    <Eye size={16} className="text-slate-400" />
                  </button>
                </div>

                {/* Interactive Toast Confirmation */}
                <AnimatePresence>
                  {showAddedMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-xs text-emerald-400 font-medium flex items-center gap-2"
                    >
                      <CheckCircle2 size={14} />
                      <span>Curated item added successfully to your selection!</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Quick View Interactive Overlay Modal */}
      <AnimatePresence>
        {isQuickViewOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQuickViewOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`relative max-w-4xl w-full rounded-2xl overflow-hidden border ${
                isDark ? 'bg-royal-card border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900 shadow-2xl'
              }`}
            >
              <button
                onClick={() => setIsQuickViewOpen(false)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors cursor-pointer"
              >
                ✕
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-[300px] md:h-[500px]">
                  <img src={activeDish.image} alt={activeDish.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </div>
                <div className="p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <span className="text-xs font-mono text-gold-500 uppercase tracking-widest">{activeDish.category}</span>
                    <h3 className="font-serif text-3xl font-semibold tracking-wide">{activeDish.name}</h3>
                    <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{activeDish.description}</p>
                    
                    <div className="space-y-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">Ingredients Masterlist</span>
                      <p className="text-sm italic opacity-85 leading-relaxed">
                        {activeDish.ingredients.join(', ')} and bespoke chef secret dressing.
                      </p>
                    </div>

                    <div className="pt-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">Nutritional Indices</span>
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className={`p-2 rounded ${isDark ? 'bg-white/5' : 'bg-slate-100'}`}>
                          <span className="block text-slate-400 text-[10px]">Protein</span>
                          <span className="font-bold">{activeDish.nutrition.protein}</span>
                        </div>
                        <div className={`p-2 rounded ${isDark ? 'bg-white/5' : 'bg-slate-100'}`}>
                          <span className="block text-slate-400 text-[10px]">Carbs</span>
                          <span className="font-bold">{activeDish.nutrition.carbs}</span>
                        </div>
                        <div className={`p-2 rounded ${isDark ? 'bg-white/5' : 'bg-slate-100'}`}>
                          <span className="block text-slate-400 text-[10px]">Fats</span>
                          <span className="font-bold">{activeDish.nutrition.fat}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      handleAddToCart();
                      setIsQuickViewOpen(false);
                    }}
                    className="w-full py-3.5 bg-gold-600 hover:bg-gold-500 text-white font-medium rounded-xl text-sm transition-all shadow-lg"
                  >
                    Add to Cart • {activeDish.price} ETB
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
