/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Calendar, Clock, Coffee, Flame, UtensilsCrossed, X } from 'lucide-react';
import EditorialImage from './EditorialImage';
import { TASTING_MENU, TastingDish } from '../data/landingData';

type MenuCategory = 'All Selections' | 'Mains' | 'Morning & Bites' | 'Coffee & Sweets';

const CATEGORIES: { label: MenuCategory; icon: typeof UtensilsCrossed }[] = [
  { label: 'All Selections', icon: UtensilsCrossed },
  { label: 'Mains', icon: Flame },
  { label: 'Morning & Bites', icon: Clock },
  { label: 'Coffee & Sweets', icon: Coffee },
];

interface TastingBentoProps {
  onSelectDishForReservation: (dishName: string) => void;
}

export default function TastingBento({ onSelectDishForReservation }: TastingBentoProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All Selections');
  const [selectedDish, setSelectedDish] = useState<TastingDish | null>(null);

  const filteredDishes =
    activeCategory === 'All Selections'
      ? TASTING_MENU
      : TASTING_MENU.filter((dish) => dish.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDish(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleReserveWithDish = (dishName: string) => {
    setSelectedDish(null);
    onSelectDishForReservation(dishName);
    const visitEl = document.getElementById('visit');
    if (visitEl) {
      visitEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="menu" className="bg-[#090807] text-white py-20 lg:py-32 border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Header & Rounded Segmented Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 pb-10 lg:pb-16">
          <div className="space-y-3.5 max-w-2xl">
            <p className="text-sm font-medium text-[#E0A94F] inline-flex items-center gap-2">
              <UtensilsCrossed size={15} aria-hidden="true" />
              <span>Signature Tasting Menu</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-medium tracking-[-0.03em] leading-[1.06] text-white">
              Ethiopian classics prepared to order.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Tap any plate to inspect house ingredients, spice notes, and preparation craft.
              Prices listed in Ethiopian Birr (ETB).
            </p>
          </div>

          {/* Interactive Rounded-Full Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter signature menu by category"
            className="flex items-center gap-1.5 p-1.5 bg-[#151311] border border-white/10 rounded-full overflow-x-auto max-w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORIES.map(({ label, icon: Icon }) => {
              const active = activeCategory === label;
              return (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(label)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-xs font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A94F] ${
                    active
                      ? 'bg-[#E0A94F] text-[#090807] font-semibold'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <Icon size={13} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sculpted Rounded Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {filteredDishes.map((dish, idx) => {
            const spanClass =
              activeCategory === 'All Selections'
                ? dish.spanClass || 'md:col-span-4'
                : filteredDishes.length === 1
                  ? 'md:col-span-12'
                  : filteredDishes.length === 2
                    ? 'md:col-span-6'
                    : idx === 0
                      ? 'md:col-span-7'
                      : 'md:col-span-5';

            const isLargeCard =
              spanClass.includes('col-span-7') ||
              spanClass.includes('col-span-6') ||
              spanClass.includes('col-span-12');

            return (
              <motion.article
                key={dish.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={`${spanClass} group bg-[#141210] border border-white/10 hover:border-[#E0A94F]/40 transition-colors duration-200 rounded-[28px] p-3 flex flex-col`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedDish(dish)}
                  className="text-left flex flex-col h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A94F] rounded-[20px]"
                >
                  {/* Nested Radius Math: outer 28px - padding 12px = ~18-20px inner */}
                  <div
                    className={`w-full overflow-hidden rounded-[20px] ${
                      isLargeCard ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <EditorialImage
                      src={dish.image}
                      alt={dish.name}
                      fallbackTitle={dish.name}
                      containerClassName="w-full h-full"
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="px-3 pt-5 pb-3 flex flex-col flex-1 justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-4 text-xs text-zinc-400">
                        <span className="flex items-center gap-2">
                          <span>{dish.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{dish.prepMinutes} min</span>
                        </span>
                        <span className="font-mono text-sm font-medium text-[#E0A94F] tabular-nums">
                          ETB {dish.priceEtb}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-white group-hover:text-[#E0A94F] transition-colors">
                        {dish.name}
                      </h3>

                      <p className="text-sm text-zinc-400 leading-relaxed">{dish.summary}</p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
                      <span>Tasting notes &amp; ingredients</span>
                      <span className="w-8 h-8 rounded-full bg-white/[0.06] group-hover:bg-[#E0A94F] group-hover:text-[#090807] flex items-center justify-center transition-colors">
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Responsive Tasting Sheet: Native Bottom Sheet on Mobile, Sculpted Rounded Modal on Desktop */}
      <AnimatePresence>
        {selectedDish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedDish(null)}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-end md:items-center justify-center p-0 md:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dish-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 32 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full md:max-w-2xl bg-[#141210] border-t md:border border-white/15 rounded-t-[32px] md:rounded-[32px] overflow-hidden max-h-[90vh] flex flex-col shadow-2xl"
            >
              {/* Mobile Grab Handle */}
              <div className="md:hidden pt-3 pb-1 flex justify-center shrink-0">
                <span className="w-10 h-1.5 rounded-full bg-white/20" aria-hidden="true" />
              </div>

              <div className="relative p-3 pb-0 shrink-0">
                <div className="relative aspect-[16/10] rounded-[22px] overflow-hidden">
                  <EditorialImage
                    src={selectedDish.image}
                    alt={selectedDish.name}
                    fallbackTitle={selectedDish.name}
                    containerClassName="w-full h-full"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#141210]/70 via-transparent to-black/25"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedDish(null)}
                    aria-label="Close tasting notes"
                    className="absolute top-3.5 right-3.5 w-11 h-11 bg-black/65 hover:bg-black/90 border border-white/15 text-white flex items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A94F]"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-zinc-400">
                      {selectedDish.category} · Prepared in {selectedDish.prepMinutes} minutes
                    </p>
                    <h3
                      id="dish-modal-title"
                      className="font-display text-2xl sm:text-3xl font-medium text-white tracking-tight"
                    >
                      {selectedDish.name}
                    </h3>
                  </div>
                  <span className="font-mono text-lg font-medium text-[#E0A94F] tabular-nums">
                    ETB {selectedDish.priceEtb}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                  {selectedDish.summary}
                </p>

                <p className="text-sm text-zinc-400 leading-relaxed border-t border-white/10 pt-4">
                  {selectedDish.story}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-white/10 pt-4 text-sm">
                  <div>
                    <h4 className="text-xs font-mono text-zinc-400 mb-1.5">Key Ingredients</h4>
                    <p className="text-zinc-200 leading-relaxed">
                      {selectedDish.ingredients.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-zinc-400 mb-1.5">Dietary &amp; Allergens</h4>
                    <p className="text-zinc-200 leading-relaxed">
                      {selectedDish.allergens.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedDish(null)}
                    className="px-5 py-3 min-h-[44px] text-xs font-medium text-zinc-300 hover:text-white border border-white/15 hover:border-white/35 rounded-full transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => handleReserveWithDish(selectedDish.name)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-xs font-semibold text-[#090807] bg-[#E0A94F] hover:bg-[#ECB862] rounded-full transition-colors cursor-pointer"
                  >
                    <Calendar size={14} aria-hidden="true" />
                    <span>Reserve Table for This Dish</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
