/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp } from 'lucide-react';
import BrandMark from './BrandMark';

export default function LandingFooter() {
  return (
    <footer className="bg-[#060504] text-zinc-400 border-t border-white/10 pb-28 md:pb-16">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10 pt-16 lg:pt-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <a href="#top" className="inline-flex items-center gap-3.5 group">
              <span className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/12 flex items-center justify-center">
                <BrandMark size={30} className="text-white" />
              </span>
              <span className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-white leading-none">
                Raman Cafe
              </span>
            </a>
            <p className="text-sm text-zinc-400 max-w-sm">
              Highland coffee house and contemporary Ethiopian dining room in Debre Birhan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href="#ritual" className="hover:text-white transition-colors">
                The Ritual
              </a>
              <a href="#menu" className="hover:text-white transition-colors">
                Signature Menu
              </a>
              <a href="#artisans" className="hover:text-white transition-colors">
                Artisans
              </a>
              <a href="#visit" className="hover:text-white transition-colors">
                Visit &amp; Reserve
              </a>
            </nav>

            <a
              href="#top"
              aria-label="Back to top"
              className="w-10 h-10 rounded-full bg-white/[0.06] hover:bg-[#E0A94F] hover:text-[#090807] border border-white/12 text-zinc-200 flex items-center justify-center transition-colors"
            >
              <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} Raman Cafe · Atse Zerayacob Avenue, Debre Birhan, Ethiopia
          </p>
          <p className="font-mono tabular-nums">Open Daily 07:00 – 22:00 EAT</p>
        </div>
      </div>
    </footer>
  );
}
