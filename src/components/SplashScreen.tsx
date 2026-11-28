/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import BrandMark from './BrandMark';
import { HERO_MEDIA } from '../data/landingData';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      onComplete();
    }, 1850);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      exit={{
        y: '-100%',
        borderBottomLeftRadius: '48px',
        borderBottomRightRadius: '48px',
        transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
      }}
      onClick={onComplete}
      role="status"
      aria-label="Loading Raman Cafe experience"
      className="fixed inset-0 z-[100] bg-[#080706] text-white flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none"
    >
      {/* Subtle 8K Atmospheric Glow Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img
          src={HERO_MEDIA.backdropImage}
          alt=""
          className="w-full h-full object-cover opacity-25 scale-105 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080706] via-[#080706]/85 to-[#080706]/80" />
      </div>

      {/* Centered Sculpted Brand Reveal */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 space-y-6">
        <motion.div
          initial={{ scale: 0.84, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="w-20 h-20 rounded-[26px] bg-white/[0.04] border border-[#E0A94F]/30 flex items-center justify-center shadow-2xl shadow-black/60"
        >
          <BrandMark size={46} className="text-white" />
        </motion.div>

        <div className="space-y-2">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-white"
          >
            Raman Cafe
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm text-zinc-400 tracking-wide"
          >
            Debre Birhan · Ethiopian Highland Coffee &amp; Kitchen
          </motion.p>
        </div>

        {/* Refined Minimalist Progress Track */}
        <div className="w-44 h-[2px] rounded-full bg-white/10 overflow-hidden mt-2">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full bg-gradient-to-r from-[#C88A2B] via-[#E8BC71] to-[#C88A2B] origin-left"
          />
        </div>
      </div>

      {/* Instant Skip Control */}
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.3 }}
        onClick={(e) => {
          e.stopPropagation();
          onComplete();
        }}
        className="absolute bottom-8 right-6 sm:right-10 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-zinc-300 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors cursor-pointer"
      >
        <span>Enter</span>
        <ArrowRight size={13} aria-hidden="true" />
      </motion.button>
    </motion.div>
  );
}
