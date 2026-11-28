/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Coffee, Compass, Flame, UtensilsCrossed } from 'lucide-react';
import EditorialImage from './EditorialImage';
import { RITUAL_CHAPTERS } from '../data/landingData';

const CHAPTER_ICONS = {
  coffee: Coffee,
  flame: Flame,
  utensils: UtensilsCrossed,
  compass: Compass,
};

export default function RitualShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = RITUAL_CHAPTERS[activeIndex];

  return (
    <section id="ritual" className="bg-[#FAF9F6] text-[#111113] py-20 lg:py-32">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-10 lg:pb-16">
          <div className="lg:col-span-7 space-y-3.5">
            <p className="text-sm font-medium text-[#9A6515] inline-flex items-center gap-2">
              <Flame size={15} aria-hidden="true" />
              <span>The Highland Ritual</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#111113]">
              Crafted slowly over clay, ember, and highland spice.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-md">
              Every service at Raman Cafe honors four unhurried Ethiopian traditions—from washing
              green Sidamo beans at dawn to pouring spiced Niter Kibe over cast-iron Tibs.
            </p>
          </div>
        </div>

        {/* MOBILE BESPOKE EXPERIENCE: Swipeable Horizontal Rounded Story Cards */}
        <div className="lg:hidden -mx-5 px-5 flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {RITUAL_CHAPTERS.map((chapter) => {
            const Icon = CHAPTER_ICONS[chapter.iconKey];
            return (
              <article
                key={chapter.id}
                className="snap-center shrink-0 w-[84vw] max-w-[340px] rounded-[28px] bg-white border border-neutral-200/90 p-3 flex flex-col gap-4 shadow-sm"
              >
                <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden">
                  <EditorialImage
                    src={chapter.image}
                    alt={chapter.title}
                    fallbackTitle={chapter.title}
                    containerClassName="w-full h-full"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                  />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                    <span className="font-mono text-xs text-[#E0A94F]">
                      {chapter.index} · {chapter.kicker}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center">
                      <Icon size={14} aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="px-2 pb-2 space-y-2.5">
                  <h3 className="font-display text-xl font-medium tracking-tight text-[#111113]">
                    {chapter.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{chapter.summary}</p>
                  <p className="text-[11px] font-mono text-neutral-500 pt-2 border-t border-neutral-100">
                    {chapter.originNote}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* DESKTOP ARCHITECTURAL SPLIT: Interactive Rounded Chapter List + 8K Gallery Stage */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {RITUAL_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              const Icon = CHAPTER_ICONS[chapter.iconKey];

              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  className={`w-full text-left p-6 rounded-[24px] border transition-all duration-200 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2B] ${
                    isActive
                      ? 'bg-white border-neutral-300 shadow-[0_14px_36px_rgba(17,17,19,0.06)]'
                      : 'bg-transparent border-neutral-200/80 hover:bg-white/70 hover:border-neutral-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors shrink-0 ${
                          isActive
                            ? 'bg-[#111113] text-[#E0A94F]'
                            : 'bg-neutral-200/70 text-neutral-600 group-hover:bg-neutral-200'
                        }`}
                      >
                        <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block font-mono text-[11px] text-neutral-500 tabular-nums">
                          {chapter.index}. {chapter.kicker}
                        </span>
                        <h3
                          className={`font-display text-xl font-medium tracking-tight transition-colors ${
                            isActive ? 'text-[#111113]' : 'text-neutral-700 group-hover:text-[#111113]'
                          }`}
                        >
                          {chapter.title}
                        </h3>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-200 ${
                        isActive
                          ? 'text-[#9A6515] translate-x-0.5 -translate-y-0.5'
                          : 'text-neutral-400 group-hover:text-neutral-700'
                      }`}
                    />
                  </div>

                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="pt-4 mt-4 border-t border-neutral-100 space-y-2.5"
                    >
                      <p className="text-sm text-neutral-700 leading-relaxed">{chapter.summary}</p>
                      <p className="text-xs text-neutral-500 leading-relaxed">{chapter.detail}</p>
                      <p className="pt-1 text-xs font-mono text-[#9A6515]">{chapter.originNote}</p>
                    </motion.div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Sculpted Rounded 8K Gallery Stage */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative w-full h-full min-h-[540px] rounded-[32px] overflow-hidden bg-neutral-200 border border-neutral-200 p-3 bg-white shadow-[0_20px_50px_rgba(17,17,19,0.07)]">
              <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#141210]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <EditorialImage
                      src={current.image}
                      alt={current.title}
                      fallbackTitle={current.title}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/20 to-transparent"
                    />
                    <div className="absolute bottom-0 inset-x-0 p-8 text-white">
                      <p className="text-xs font-mono text-[#E0A94F] mb-2">
                        {current.index} · {current.kicker}
                      </p>
                      <p className="font-display text-2xl font-medium text-white max-w-xl leading-snug">
                        {current.imageCaption}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
