/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, Heart, ShoppingBag, Clock, Flame, Sparkles, Filter, Info, Eye, CheckCircle2 } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuSectionProps {
  menuItems: MenuItem[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (item: MenuItem, notes?: string) => void;
  theme: 'dark' | 'light';
}

export default function MenuSection({ menuItems, wishlist, onToggleWishlist, onAddToCart, theme }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState(1200);
  const [maxCal, setMaxCal] = useState(1000);
  const [onlyChefSpecials, setOnlyChefSpecials] = useState(false);
  const [selectedAllergens, setSelectedAllergens] = useState<string[]>([]);
  
  const [selectedItemForView, setSelectedItemForView] = useState<MenuItem | null>(null);
  const [notes, setNotes] = useState('');
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);

  const categories = useMemo(() => {
    return ['All', ...new Set(menuItems.map((item) => item.category))];
  }, [menuItems]);

  const allergensList = useMemo(() => {
    const list = new Set<string>();
    menuItems.forEach(item => item.allergens.forEach(a => list.add(a)));
    return Array.from(list);
  }, [menuItems]);

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchPrice = item.price <= maxPrice;
      const matchCal = item.calories <= maxCal;
      const matchChef = !onlyChefSpecials || item.isChefSpecial;
      
      // Filter out if item contains any allergen selected by user to avoid
      const matchesAllergenFilter = selectedAllergens.length === 0 || 
                                    !item.allergens.some(a => selectedAllergens.includes(a));

      return matchCategory && matchSearch && matchPrice && matchCal && matchChef && matchesAllergenFilter;
    });
  }, [menuItems, activeCategory, searchQuery, maxPrice, maxCal, onlyChefSpecials, selectedAllergens]);

  const toggleAllergen = (allergen: string) => {
    if (selectedAllergens.includes(allergen)) {
      setSelectedAllergens(selectedAllergens.filter(a => a !== allergen));
    } else {
      setSelectedAllergens([...selectedAllergens, allergen]);
    }
  };

  const handleAddToCart = (item: MenuItem, itemNotes?: string) => {
    onAddToCart(item, itemNotes || '');
    setLastAddedId(item.id);
    setTimeout(() => setLastAddedId(null), 2000);
  };

  const isDark = theme === 'dark';

  return (
    <section className={`py-24 relative overflow-hidden ${isDark ? 'bg-royal-dark text-white' : 'bg-royal-light text-slate-950'}`}>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title & Introduction */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs text-gold-500 tracking-widest uppercase">Highland Coffee & Cuisine</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light">
            Savor Our <span className="font-semibold italic text-gold-500">Curated Menu</span>
          </h2>
          <p className={`text-sm leading-relaxed font-light ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Every recipe is engineered from the ground up by culinary scholars using zero-mile organic produce, 
            heritage grains, and the finest spices on earth.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="space-y-6 mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Horizontal Categories Scroll */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-gold-600 to-gold-500 text-white shadow-md shadow-gold-500/10'
                      : isDark
                        ? 'bg-white/5 hover:bg-white/10 text-slate-300'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input and Filter Toggle */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-72">
                <Search className="absolute left-3.5 top-3 text-slate-400" size={16} />
                <input
                  type="text"
                  placeholder="Search coffee, tibs, doro..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-full text-xs focus:outline-none transition-colors border ${
                    isDark 
                      ? 'bg-white/5 border-white/10 text-white focus:border-gold-500' 
                      : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-gold-500'
                  }`}
                />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2.5 rounded-full border transition-all cursor-pointer flex items-center gap-1.5 px-4 text-xs font-semibold ${
                  showFilters || selectedAllergens.length > 0 || onlyChefSpecials
                    ? 'border-gold-500 text-gold-500 bg-gold-500/5'
                    : isDark ? 'border-white/10 text-slate-300 hover:bg-white/5' : 'border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <SlidersHorizontal size={15} />
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Expanded Advanced Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`overflow-hidden rounded-2xl border p-6 ${
                  isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200 shadow-sm'
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  {/* Price Filter */}
                  <div className="space-y-3">
                    <label className="text-xs font-semibold tracking-wider uppercase text-slate-400">Maximum Price</label>
                    <div className="flex items-center justify-between text-xs font-mono font-bold">
                      <span>50 ETB</span>
                      <span className="text-gold-500">{maxPrice} ETB</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="1500"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                      className="w-full accent-gold-500 cursor-pointer"
                    />
                  </div>

                  {/* Calories Filter */}
                  <div className="space-y-3">
                    <label className="text-xs font-semibold tracking-wider uppercase text-slate-400">Maximum Energy</label>
                    <div className="flex items-center justify-between text-xs font-mono font-bold">
                      <span>100 kcal</span>
                      <span className="text-gold-500">{maxCal} kcal</span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="1000"
                      value={maxCal}
                      onChange={(e) => setMaxCal(parseInt(e.target.value))}
                      className="w-full accent-gold-500 cursor-pointer"
                    />
                  </div>

                  {/* Dietary & Chef Specials Filters */}
                  <div className="space-y-3">
                    <label className="text-xs font-semibold tracking-wider uppercase text-slate-400 block">Dietary & Chef Choice</label>
                    <label className="flex items-center gap-3 text-xs cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={onlyChefSpecials}
                        onChange={(e) => setOnlyChefSpecials(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-gold-500 focus:ring-gold-500 accent-gold-500"
                      />
                      <span>Only Show Chef's Specials</span>
                    </label>
                  </div>

                  {/* Allergen Avoidance */}
                  <div className="space-y-3">
                    <label className="text-xs font-semibold tracking-wider uppercase text-slate-400 block">Exclude Allergens</label>
                    <div className="flex flex-wrap gap-1.5">
                      {allergensList.map((allergen) => (
                        <button
                          key={allergen}
                          onClick={() => toggleAllergen(allergen)}
                          className={`px-2.5 py-1 rounded text-[10px] font-semibold border transition-all cursor-pointer ${
                            selectedAllergens.includes(allergen)
                              ? 'bg-red-500/10 border-red-500 text-red-500'
                              : isDark ? 'bg-black/20 border-white/5 hover:bg-black/40 text-slate-400' : 'bg-white border-slate-200 hover:bg-slate-100 text-slate-600'
                          }`}
                        >
                          No {allergen}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredItems.map((item) => {
              const isWishlisted = wishlist.includes(item.id);
              const isAdded = lastAddedId === item.id;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className={`group relative rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1.5 ${
                    isDark 
                      ? 'bg-royal-card border-white/5 text-white gold-glow-hover' 
                      : 'bg-white border-slate-200 text-slate-900 shadow-md hover:shadow-xl'
                  }`}
                >
                  {/* Upper image frame */}
                  <div className="relative h-60 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {/* Badge */}
                    {item.isChefSpecial && (
                      <div className="absolute top-4 left-4 bg-gradient-to-r from-gold-600 to-gold-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                        <Sparkles size={10} />
                        <span>Chef Special</span>
                      </div>
                    )}

                    {/* Wishlist triggers */}
                    <button
                      onClick={() => onToggleWishlist(item.id)}
                      className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
                        isWishlisted
                          ? 'bg-red-500 text-white'
                          : 'bg-black/40 text-white border border-white/15 hover:bg-black/60'
                      }`}
                    >
                      <Heart size={14} fill={isWishlisted ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  {/* Body text area */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gold-500">{item.category}</span>
                      <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400">
                        <Clock size={12} className="text-gold-500" />
                        <span>{item.prepTime}m</span>
                        <span className="opacity-50">|</span>
                        <Flame size={12} className="text-gold-500" />
                        <span>{item.calories}cal</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-serif text-xl font-medium tracking-wide leading-tight group-hover:text-gold-400 transition-colors">
                        {item.name}
                      </h3>
                      <p className={`text-xs line-clamp-2 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {item.description}
                      </p>
                    </div>

                    {/* Footer price / action */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <span className="font-serif text-lg font-semibold text-gold-500">{item.price} ETB</span>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedItemForView(item)}
                          className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                            isDark ? 'border-white/10 hover:bg-white/5 text-slate-400' : 'border-slate-200 hover:bg-slate-100 text-slate-600'
                          }`}
                          title="Quick view details"
                        >
                          <Eye size={14} />
                        </button>
                        
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="px-3.5 py-2 bg-gold-600 hover:bg-gold-500 text-white rounded-lg text-xs font-semibold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                        >
                          {isAdded ? (
                            <>
                              <CheckCircle2 size={13} className="text-white" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag size={13} />
                              <span>Experience</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty state representation */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <span className="block text-4xl mb-4">🍽️</span>
            <h4 className="font-serif text-xl tracking-wide">No exquisite creations found</h4>
            <p className="text-sm text-slate-400 max-w-md mx-auto mt-2">
              We do not currently have items that match your allergen avoidance, price filters, or search terms. Try refining your parameters.
            </p>
          </div>
        )}
      </div>

      {/* Item Quick View Modal */}
      <AnimatePresence>
        {selectedItemForView && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItemForView(null)}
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
                onClick={() => setSelectedItemForView(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors cursor-pointer"
              >
                ✕
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-[280px] md:h-[480px]">
                  <img src={selectedItemForView.image} alt={selectedItemForView.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </div>
                <div className="p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <span className="text-xs font-mono text-gold-500 uppercase tracking-widest">{selectedItemForView.category}</span>
                    <h3 className="font-serif text-3xl font-semibold tracking-wide">{selectedItemForView.name}</h3>
                    <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{selectedItemForView.description}</p>
                    
                    <div className="space-y-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">Dietary & Ingredients</span>
                      <p className="text-sm italic opacity-85 leading-relaxed">
                        {selectedItemForView.ingredients.join(', ')}.
                      </p>
                    </div>

                    <div className="pt-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">Nutritional Breakdown</span>
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className={`p-2 rounded ${isDark ? 'bg-white/5' : 'bg-slate-100'}`}>
                          <span className="block text-slate-400 text-[10px]">Protein</span>
                          <span className="font-bold">{selectedItemForView.nutrition.protein}</span>
                        </div>
                        <div className={`p-2 rounded ${isDark ? 'bg-white/5' : 'bg-slate-100'}`}>
                          <span className="block text-slate-400 text-[10px]">Carbs</span>
                          <span className="font-bold">{selectedItemForView.nutrition.carbs}</span>
                        </div>
                        <div className={`p-2 rounded ${isDark ? 'bg-white/5' : 'bg-slate-100'}`}>
                          <span className="block text-slate-400 text-[10px]">Fats</span>
                          <span className="font-bold">{selectedItemForView.nutrition.fat}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Add personal dining notes (e.g., extra dry)..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className={`w-full px-4 py-2 text-xs rounded-lg border focus:outline-none transition-colors ${
                        isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                    <button
                      onClick={() => {
                        handleAddToCart(selectedItemForView, notes);
                        setNotes('');
                        setSelectedItemForView(null);
                      }}
                      className="w-full py-3.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-white font-medium rounded-xl text-sm transition-all shadow-lg"
                    >
                      Add to Cart • {selectedItemForView.price} ETB
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
