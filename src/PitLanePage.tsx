import React from 'react';
import { Navbar, Hero, PitWalk, NavigationSection, Footer } from './BetaApp';

export default function PitLanePage() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: 'var(--color-surface)' }}>
      <Navbar />
      <main>
        <Hero />
        <PitWalk />
        <NavigationSection />
      </main>
      <Footer />
    </div>
  );
}
