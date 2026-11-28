/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import BrandMark from './BrandMark';

const NAV_LINKS = [
  { label: 'The Ritual', href: '#ritual' },
  { label: 'Signature Menu', href: '#menu' },
  { label: 'Artisans', href: '#artisans' },
  { label: 'Visit', href: '#visit' },
];

export default function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Desktop: Strict 3-Zone Floating Sculpted Top Bar */}
      <header className="hidden md:block fixed top-0 inset-x-0 z-50 px-6 lg:px-10 pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-[1360px] mx-auto h-16 px-6 flex items-center justify-between gap-8 rounded-full transition-all duration-300 ${
            scrolled
              ? 'bg-[#100F0E]/88 backdrop-blur-xl border border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
              : 'bg-[#090807]/35 backdrop-blur-md border border-white/10'
          }`}
        >
          {/* Zone 1: Single-line brand mark + wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A94F] rounded-full"
          >
            <BrandMark size={30} className="text-white shrink-0" />
            <span>Raman Cafe</span>
          </a>

          {/* Zone 2: 4 concise single-line text links */}
          <nav aria-label="Primary navigation" className="flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-zinc-200 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:rounded-full after:bg-[#E0A94F] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A94F] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA button */}
          <div className="shrink-0">
            <a
              href="#visit"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-tight text-[#090807] bg-white hover:bg-[#E0A94F] transition-colors duration-150 rounded-full whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A94F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090807]"
            >
              <Calendar size={14} aria-hidden="true" />
              <span>Reserve a Table</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile: Ultra-Slim Floating Brand Header (All Navigation Lives in Bottom Dock) */}
      <header className="md:hidden fixed top-0 inset-x-0 z-40 px-3 pt-3 pointer-events-none">
        <div
          className={`pointer-events-auto h-11 px-4 flex items-center justify-between rounded-full transition-colors duration-200 ${
            scrolled
              ? 'bg-[#100F0E]/90 backdrop-blur-xl border border-white/15 shadow-lg shadow-black/40'
              : 'bg-[#090807]/50 backdrop-blur-md border border-white/10'
          }`}
        >
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-display text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            <BrandMark size={24} className="text-white shrink-0" />
            <span>Raman Cafe</span>
          </a>
          <span className="text-[11px] font-mono text-zinc-300 tabular-nums whitespace-nowrap shrink-0">
            Debre Birhan · 2,840m
          </span>
        </div>
      </header>
    </>
  );
}
