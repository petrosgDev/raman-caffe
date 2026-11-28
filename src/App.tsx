/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import SplashScreen from './components/SplashScreen';
import LandingHeader from './components/LandingHeader';
import LandingHero from './components/LandingHero';
import RitualShowcase from './components/RitualShowcase';
import TastingBento from './components/TastingBento';
import ArtisansAndProof from './components/ArtisansAndProof';
import VisitReserveSection from './components/VisitReserveSection';
import LandingFooter from './components/LandingFooter';
import MobileBottomDock from './components/MobileBottomDock';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [preferredDishNote, setPreferredDishNote] = useState<string>('');

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#090807] text-white flex flex-col">
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>

      <LandingHeader />

      <main className="flex-1">
        <LandingHero />
        <RitualShowcase />
        <TastingBento onSelectDishForReservation={setPreferredDishNote} />
        <ArtisansAndProof />
        <VisitReserveSection preferredDishNote={preferredDishNote} />
      </main>

      <LandingFooter />
      <MobileBottomDock />
    </div>
  );
}
