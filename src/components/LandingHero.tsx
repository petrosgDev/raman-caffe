/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Coffee,
  Flame,
  Mountain,
  UtensilsCrossed,
} from 'lucide-react';
import { motion } from 'motion/react';
import EditorialImage from './EditorialImage';
import { HERO_MEDIA, HIGHLAND_FACTS } from '../data/landingData';

const FACT_ICONS = {
  mountain: Mountain,
  coffee: Coffee,
  flame: Flame,
  clock: Clock,
};

export default function LandingHero() {
  return (
    <section
      id="top"
      className="relative min-h-[96vh] flex flex-col justify-between bg-[#090807] text-white overflow-hidden pt-20 md:pt-28 pb-8"
    >
      {/* Full-Bleed 8K Ethiopian Coffee Ceremony Backdrop — Composed to Frame Host on the Right */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <EditorialImage
          src={HERO_MEDIA.backdropImage}
          alt="Ethiopian coffee ceremony host pouring steaming black clay Jebena coffee at Raman Cafe in Debre Birhan"
          priority
          containerClassName="w-full h-full"
          className="object-[74%_25%] md:object-right scale-[1.01] brightness-[0.82] contrast-[1.04]"
        />
        {/* Measured Directional Scrim: Strong Contrast Left for Typography, Warm Open Glow Right for Subject */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#090807] via-[#090807]/78 via-48% to-[#090807]/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/25 to-[#090807]/50"
        />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10 flex-1 flex flex-col justify-end md:justify-center pt-28 pb-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Unboxed Quiet Cultural Descriptor */}
            <p className="text-xs sm:text-sm text-zinc-200 tracking-wide flex flex-wrap items-center gap-2">
              <span className="text-[#E0A94F] font-medium">Debre Birhan, Ethiopia</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span>Jebena Coffee House &amp; Highland Kitchen</span>
            </p>

            {/* Monumental Balanced Headline */}
            <h1 className="font-display font-medium tracking-[-0.035em] leading-[1.03] text-white text-[clamp(2.4rem,5.3vw,4.75rem)] max-w-3xl">
              Highland coffee and fire-kissed Ethiopian dining.
            </h1>

            {/* Concrete Subcopy Matched Directly to the 8K Ceremony Visual */}
            <p className="text-sm sm:text-base lg:text-lg text-zinc-200/90 leading-relaxed max-w-xl">
              Step out of the crisp highland air into the warmth of frankincense, freshly poured
              black-clay Jebena Bunna, sizzling cast-iron Tibs, and ivory teff injera crafted daily
              in Debre Birhan.
            </p>

            {/* Sculpted Rounded Action Row */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#visit"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#090807] bg-[#E0A94F] hover:bg-[#ECB862] transition-colors duration-150 rounded-full whitespace-nowrap shrink-0 shadow-lg shadow-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#090807]"
              >
                <Calendar size={16} aria-hidden="true" />
                <span>Reserve a Table</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>

              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-medium text-white bg-white/[0.10] hover:bg-white/[0.18] backdrop-blur-md border border-white/20 transition-colors duration-150 rounded-full whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A94F]"
              >
                <UtensilsCrossed size={15} aria-hidden="true" />
                <span>Signature Menu</span>
              </a>
            </div>
          </motion.div>

          {/* Desktop Right-Bottom Floating Rounded Sanctuary Preview Card (Does NOT Obstruct Host Face) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex lg:col-span-5 justify-end"
          >
            <a
              href="#ritual"
              className="group w-[300px] bg-[#121110]/82 backdrop-blur-xl border border-white/15 hover:border-[#E0A94F]/50 rounded-[26px] p-3 transition-colors duration-200 shadow-2xl shadow-black/50"
            >
              <div className="aspect-[16/10] rounded-[16px] overflow-hidden">
                <EditorialImage
                  src={HERO_MEDIA.loungeFeatureImage}
                  alt="Curved walnut architecture inside Raman Cafe lounge"
                  priority
                  containerClassName="w-full h-full"
                  className="group-hover:scale-[1.04] transition-transform duration-500"
                />
              </div>
              <div className="pt-3 px-1.5 pb-1 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-white">Highland Timber Lounge</p>
                  <p className="text-[11px] text-zinc-400">Private Jebena alcoves · Open daily</p>
                </div>
                <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#E0A94F] group-hover:text-[#090807] text-white flex items-center justify-center transition-colors shrink-0">
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </div>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Sculpted Rounded 4-Column Highland Facts Dock Below Split */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="rounded-[28px] bg-[#121110]/82 backdrop-blur-xl border border-white/12 px-5 sm:px-8 py-5 sm:py-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-6 lg:gap-8">
            {HIGHLAND_FACTS.map((fact) => {
              const Icon = FACT_ICONS[fact.iconKey];
              return (
                <div key={fact.label} className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-2xl bg-white/[0.07] border border-white/10 flex items-center justify-center text-[#E0A94F] shrink-0 mt-0.5">
                    <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dd className="font-display text-lg sm:text-xl font-medium text-white tabular-nums tracking-tight leading-tight">
                      {fact.value}
                    </dd>
                    <dt className="text-[11px] sm:text-xs text-zinc-400 mt-1 leading-snug">
                      {fact.label}
                    </dt>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
