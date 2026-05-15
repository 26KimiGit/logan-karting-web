import React from 'react';
import { Navbar, Hero, PitWalk, Footer } from './BetaApp';

export default function PitLanePage() {
  const [activeGarage, setActiveGarage] = React.useState<number | null>(null);

  const handleNavbarItemClick = (index: number) => {
    // Scroll to the Pit Walk section first
    document.getElementById('pit-walk')?.scrollIntoView({ behavior: 'smooth' });
    // Then set the active garage
    setActiveGarage(index);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: 'var(--color-surface)' }}>
      <Navbar onItemClick={handleNavbarItemClick} />
      <main>
        <Hero />
        <PitWalk activeGarage={activeGarage} onActiveChange={setActiveGarage} />
      </main>
      <Footer />
    </div>
  );
}
