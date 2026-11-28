/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Home, Flame, UtensilsCrossed, Users, Calendar } from 'lucide-react';

const DOCK_ITEMS = [
  { id: 'top', label: 'Home', href: '#top', icon: Home },
  { id: 'ritual', label: 'Ritual', href: '#ritual', icon: Flame },
  { id: 'menu', label: 'Menu', href: '#menu', icon: UtensilsCrossed },
  { id: 'artisans', label: 'People', href: '#artisans', icon: Users },
  { id: 'visit', label: 'Reserve', href: '#visit', icon: Calendar },
];

/**
 * Bespoke mobile-only floating bottom dock navigation bar (completely distinct from desktop top bar).
 * Engineered for thumb-zone ergonomics with >= 44px tap targets and live scroll-spy active pill.
 */
export default function MobileBottomDock() {
  const [activeSection, setActiveSection] = useState<string>('top');

  useEffect(() => {
    const sectionIds = DOCK_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleTap = (id: string) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-3 inset-x-3 z-50 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-md mx-auto bg-[#121110]/92 backdrop-blur-xl border border-white/15 rounded-[26px] px-1.5 py-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
        <div className="grid grid-cols-5 items-center gap-0.5">
          {DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const isReserve = item.id === 'visit';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTap(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-[20px] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A94F] ${
                  isActive
                    ? isReserve
                      ? 'text-[#09090B]'
                      : 'text-white'
                    : isReserve
                      ? 'text-[#E0A94F]'
                      : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-dock-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 rounded-[20px] ${
                      isReserve
                        ? 'bg-[#C88A2B]'
                        : 'bg-white/[0.12] border border-white/10'
                    }`}
                  />
                )}
                <Icon
                  size={18}
                  strokeWidth={isActive ? 2.1 : 1.75}
                  className="relative z-10"
                  aria-hidden="true"
                />
                <span className="relative z-10 text-[10px] font-medium tracking-tight leading-none">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
