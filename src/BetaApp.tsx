import React from 'react';
import { Trophy, Clock, MapPin, Gauge, Calendar, ChevronRight, Activity, Zap, Flag, Camera } from 'lucide-react';

export const Navbar = ({ onItemClick }: { onItemClick?: (index: number, id: string) => void }) => (
  <nav style={{ borderBottom: '1px solid var(--color-accent-lines)', backgroundColor: 'rgba(17, 20, 20, 0.95)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 1000 }}>
    <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => window.location.href = '/'}>
        <div style={{ width: '40px', height: '24px', background: 'repeating-linear-gradient(45deg, #00A19C 0, #00A19C 5px, transparent 5px, transparent 10px)' }}></div>
        <div style={{ fontWeight: 800, fontSize: '1.4rem', color: 'var(--color-primary)', letterSpacing: '-0.05em' }}>LOGAN KARTING <span style={{ color: 'var(--color-on-surface)' }}>RS</span></div>
      </div>
      
      <div className="paddock-menu">
        {[
          { num: '01', label: 'TRAŤ', href: 'track' },
          { num: '02', label: 'GALÉRIA', href: 'gallery' },
          { num: '03', label: 'REBRÍČEK', href: 'leaderboard' },
          { num: '04', label: 'CENNÍK', href: 'pricing' },
          { num: '05', label: 'REZERVÁCIA', href: 'booking' },
        ].map((item, i) => (
          <div key={i} className="garage-box" onClick={() => {
            if (onItemClick) {
              onItemClick(i, item.href);
            } else {
              document.getElementById(item.href)?.scrollIntoView({ behavior: 'smooth' });
            }
          }}>
            <div className="garage-door">
              <span className="box-number">{item.num}</span>
              <span className="tech-label" style={{ fontSize: '0.6rem', color: 'var(--color-on-surface)' }}>PIT_BOX</span>
            </div>
            <div className="garage-content">
              <span className="box-label">{item.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </nav>
);

export const StartingGrid = () => (
  <div style={{ 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    height: '140px', 
    background: '#1a1d1d', 
    zIndex: 15, 
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    overflow: 'hidden',
    boxShadow: '0 -20px 40px rgba(0,0,0,0.5)'
  }}>
    {/* TOP CURB */}
    <div style={{ 
      height: '10px', 
      width: '100%', 
      background: 'repeating-linear-gradient(90deg, #ff3e3e 0, #ff3e3e 40px, #fff 40px, #fff 80px)',
      boxShadow: '0 2px 5px rgba(0,0,0,0.3)'
    }}></div>
    
    {/* TRACK SURFACE */}
    <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', padding: '0 5%', justifyContent: 'space-between' }}>
      {/* Asphalt texture overlay */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'url("https://www.transparenttextures.com/patterns/asphalt-dark.png")' }}></div>

      {/* TRACK INFO AREA - NOW ON THE LEFT */}
      <div style={{ position: 'relative', zIndex: 2, borderRight: '1px solid rgba(255,255,255,0.1)', paddingRight: '40px', display: 'flex', gap: '40px' }}>
        <div>
          <div className="tech-label" style={{ fontSize: '0.5rem', opacity: 0.4, marginBottom: '2px' }}>TRACK_LENGTH</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 900, fontFamily: 'var(--font-tech)', color: 'white' }}>400.2M</div>
        </div>
        <div>
          <div className="tech-label" style={{ fontSize: '0.5rem', opacity: 0.4, marginBottom: '2px' }}>TURNS</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 900, fontFamily: 'var(--font-tech)', color: 'white' }}>14 (8L/6R)</div>
        </div>
        <div>
          <div className="tech-label" style={{ fontSize: '0.5rem', opacity: 0.4, marginBottom: '2px' }}>MAX_WIDTH</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 900, fontFamily: 'var(--font-tech)', color: 'white' }}>6.5M</div>
        </div>
        <div>
          <div className="tech-label" style={{ fontSize: '0.5rem', opacity: 0.4, marginBottom: '2px' }}>SURFACE</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 900, fontFamily: 'var(--font-tech)', color: 'white' }}>ASPHALT</div>
        </div>
      </div>

      {/* 6 STAGGERED SLOTS - NOW ON THE RIGHT, NUMBERED 1-6 FROM FINISH LINE */}
      <div style={{ 
        display: 'flex', 
        gap: '60px', 
        alignItems: 'center', 
        position: 'relative', 
        zIndex: 2,
        marginRight: '80px' // Space for finish line
      }}>
        {[5, 4, 3, 2, 1, 0].map((i) => (
          <div key={i} style={{ 
            width: '40px', 
            height: '60px', 
            border: '3px solid rgba(255,255,255,0.4)', 
            borderLeft: 'none', 
            position: 'relative',
            marginTop: i % 2 === 0 ? '-35px' : '35px', // Increased vertical spread
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span className="tech-label" style={{ fontSize: '0.55rem', opacity: 0.3, transform: 'rotate(-90deg)' }}>P{i + 1}</span>
          </div>
        ))}
      </div>

      {/* NARROW VERTICAL CHECKERED LINE - FAR RIGHT */}
      <div style={{ 
        position: 'absolute',
        right: '4%',
        top: 0,
        bottom: 0,
        width: '20px',
        background: 'repeating-conic-gradient(#fff 0% 25%, #000 0% 50%) 0% 0% / 10px 10px',
        borderLeft: '1px solid #000',
        zIndex: 3
      }}></div>
    </div>

    {/* BOTTOM CURB */}
    <div style={{ 
      height: '10px', 
      width: '100%', 
      background: 'repeating-linear-gradient(90deg, #ff3e3e 0, #ff3e3e 40px, #fff 40px, #fff 80px)',
      boxShadow: '0 -2px 5px rgba(0,0,0,0.3)'
    }}></div>
  </div>
);

export const AvailabilityCalendar = () => {
  const timeSlots = [
    { time: '13:00', status: 'AVAILABLE', color: 'var(--color-primary)' },
    { time: '14:00', status: 'OCCUPIED', color: '#ff3e3e', opacity: 0.3 },
    { time: '15:00', status: 'OCCUPIED', color: '#ff3e3e', opacity: 0.3 },
    { time: '16:00', status: 'AVAILABLE', color: 'var(--color-primary)' },
    { time: '17:00', status: 'LIMITED', color: '#ffb4ab' },
    { time: '18:00', status: 'AVAILABLE', color: 'var(--color-primary)' },
    { time: '19:00', status: 'OCCUPIED', color: '#ff3e3e', opacity: 0.3 },
    { time: '20:00', status: 'AVAILABLE', color: 'var(--color-primary)' },
  ];

  return (
    <div className="tech-border" style={{ padding: '20px', background: 'rgba(17, 20, 20, 0.8)', backdropFilter: 'blur(10px)', marginTop: 'var(--space-md)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <div className="tech-label" style={{ fontSize: '0.6rem', color: 'var(--color-primary)' }}>// LIVE_TRACK_AVAILABILITY</div>
        <div style={{ fontSize: '0.55rem', opacity: 0.4, fontFamily: 'var(--font-tech)' }}>{new Date().toLocaleDateString('sk-SK')}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
        {timeSlots.map((slot, i) => (
          <div key={i} style={{ 
            padding: '8px', 
            background: 'rgba(255,255,255,0.02)',
            border: `1px solid ${slot.opacity ? 'rgba(255,255,255,0.05)' : 'rgba(0, 161, 156, 0.2)'}`,
            textAlign: 'center',
            opacity: slot.opacity || 1
          }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, fontFamily: 'var(--font-tech)' }}>{slot.time}</div>
            <div style={{ fontSize: '0.45rem', marginTop: '2px', color: slot.color, fontWeight: 700 }}>{slot.status}</div>
          </div>
        ))}
      </div>
      <button className="secondary" style={{ width: '100%', marginTop: '15px', padding: '8px', fontSize: '0.65rem', border: '1px solid rgba(255,255,255,0.1)' }}>VIEW_FULL_SCHEDULE</button>
    </div>
  );
};

export const Hero = () => {
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    setMousePos({
      x: (clientX / window.innerWidth - 0.5) * 15,
      y: (clientY / window.innerHeight - 0.5) * 15,
    });
  };

  return (
    <section 
      onMouseMove={handleMouseMove}
      style={{ 
        height: 'calc(100vh - 80px)', 
        display: 'flex', 
        alignItems: 'flex-start', 
        paddingTop: '20px',
        position: 'relative', 
        overflow: 'hidden', 
        backgroundColor: '#0c0f0f' 
      }}
    >
      {/* Background Image shifted heavily to the RIGHT */}
      <div 
        style={{ 
          position: 'absolute', 
          inset: 0,
          width: '100%',
          zIndex: 1,
          transform: `translate3d(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px, 0)`,
          transition: 'transform 0.1s ease-out',
          background: 'url("/fotky/homepage.jpg") right -250px center / cover no-repeat', 
          filter: 'brightness(0.75) contrast(1.15)',
        }}
      />

      {/* 40/60 Split Masking - Tilted -10 degrees */}
      <div style={{ 
        position: 'absolute', 
        inset: 0, 
        zIndex: 5, 
        background: `
          linear-gradient(100deg, #0c0f0f 0%, #0c0f0f 35%, rgba(12, 15, 15, 0.8) 45%, rgba(12, 15, 15, 0.2) 60%, transparent 80%),
          linear-gradient(to bottom, transparent 70%, rgba(12, 15, 15, 0.8) 90%, rgba(12, 15, 15, 1) 100%)
        `,
        pointerEvents: 'none'
      }}></div>

      {/* Content Aligned within 40% of the screen width */}
      <div className="container" style={{ position: 'relative', zIndex: 10, width: '100%', display: 'flex', justifyContent: 'flex-start' }}>
        <div className="fade-in" style={{ width: '50%', minWidth: '450px', textAlign: 'left' }}>
          <div style={{ marginBottom: '80px' }}>
            <h1 style={{ fontSize: '2.8rem', fontWeight: 950, fontStyle: 'italic', lineHeight: 0.9, letterSpacing: '-0.04em', margin: 0 }}>
              MOTOKÁRY <br/>
              <span style={{ color: 'var(--color-primary)', fontSize: '2rem', fontStyle: 'normal' }}>RIMAVSKÁ SOBOTA</span>
            </h1>
          </div>

          <h2 style={{ fontSize: '2.8rem', fontWeight: 950, fontStyle: 'italic', lineHeight: 0.9, letterSpacing: '-0.04em', marginBottom: 'var(--space-md)', opacity: 0.8 }}>
            AKO SA <br/>
            <span style={{ color: 'var(--color-primary)' }}>SEM DOSTAŤ</span>
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <div style={{ width: '4px', background: 'var(--color-primary)' }}></div>
                <div>
                    <div className="tech-label" style={{ opacity: 0.6, fontSize: '0.6rem' }}>LOKALITA</div>
                    <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'white' }}>Cukrovarská ulica 4, Rimavská Sobota</div>
                </div>
            </div>

            <button 
              className="primary" 
              onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=Logan+Karting+RS', '_blank')}
              style={{ padding: '16px 24px', fontSize: '1rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '12px', width: 'fit-content' }}
            >
              <MapPin size={20} /> SPUSTIŤ NAVIGÁCIU
            </button>
          </div>
        </div>
      </div>

      {/* Vertical orientation text */}
      <div style={{ position: 'absolute', bottom: '160px', right: '40px', zIndex: 6, transform: 'rotate(90deg)', transformOrigin: 'right bottom' }}>
        <span className="tech-label" style={{ opacity: 0.2, fontSize: '0.6rem' }}>// SCANNING_SYSTEM_READY // 97.4%_STABLE</span>
      </div>

      <StartingGrid />
    </section>
  );
};

export const PitWalk = ({ activeGarage: externalActive, onActiveChange }: { activeGarage?: number | null, onActiveChange?: (index: number | null) => void }) => {
  const [internalActive, setInternalActive] = React.useState<number | null>(null);
  const activeGarage = externalActive !== undefined ? externalActive : internalActive;
  const setActiveGarage = onActiveChange || setInternalActive;

  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const garageRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  const scrollToGarage = (index: number) => {
    if (garageRefs.current[index]) {
      garageRefs.current[index]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'center'
      });
    }
  };

  const handleGarageClick = (index: number) => {
    setActiveGarage(index);
    setTimeout(() => scrollToGarage(index), 50);
  };

  // Sync scroll when activeGarage changes externally
  React.useEffect(() => {
    if (activeGarage !== null) {
      scrollToGarage(activeGarage);
    }
  }, [activeGarage]);

  const panoramicImg = '/fotky/Garáž/pit_walk.png';
  const emptyGarageImg = '/fotky/Garáž/prazdna garaz.png';
  
  const garages = [
    { 
      id: 'track', 
      label: 'TRAŤ',
      component: <TechHighlights minimal />,
      customBg: '/fotky/Garáž/garáž sekcia.png',
      customPadding: '260px',
      customScale: '0.68'
    },
    { 
      id: 'pricing', 
      label: 'CENNÍK',
      component: <Pricing minimal />,
      customBg: '/fotky/Garáž/garáž sekcia.png',
      customPadding: '260px',
      customScale: '0.68'
    },
    { 
      id: 'gallery', 
      label: 'GALÉRIA',
      component: <Gallery minimal />,
      customBg: '/fotky/Garáž/garáž sekcia.png',
      customPadding: '260px',
      customScale: '0.68'
    },
    { 
      id: 'leaderboard', 
      label: 'REBRÍČEK',
      component: <Leaderboard minimal />,
      customBg: '/fotky/Garáž/garáž sekcia.png',
      customPadding: '260px',
      customScale: '0.68'
    },
    { 
      id: 'booking', 
      label: 'REZERVÁCIA',
      component: <Booking minimal />,
      customBg: '/fotky/Garáž/garáž sekcia.png',
      customPadding: '260px',
      customScale: '0.68'
    },
  ];

  return (
    <section id="pit-walk" style={{ 
      backgroundColor: '#050707', 
      overflow: 'hidden',
      borderTop: '2px solid var(--color-accent-lines)',
      borderBottom: '2px solid var(--color-accent-lines)',
      position: 'relative',
      padding: 0,
      height: '90vh'
    }}>
      {/* HEADER OVERLAY */}
      <div style={{ 
        position: 'absolute', 
        top: '40px', 
        left: '5%', 
        zIndex: 100, 
        pointerEvents: 'none',
        opacity: activeGarage !== null ? 0 : 1,
        transition: 'opacity 0.5s ease'
      }}>
        <h2 style={{ fontSize: '4rem', fontWeight: 950, fontStyle: 'italic', lineHeight: 1, color: 'white' }}>PIT LANE WALK</h2>
        <div className="tech-label" style={{ color: 'var(--color-primary)' }}>// VYBERTE_BOX_PRE_VSTUP</div>
      </div>

      {/* CLOSE BUTTONS (LEFT & RIGHT) */}
      {activeGarage !== null && (
        <>
          <button 
            onClick={() => setActiveGarage(null)}
            style={{
              position: 'absolute',
              top: '40px',
              left: '30px',
              zIndex: 200,
              background: 'var(--color-primary)',
              color: 'black',
              padding: '12px 24px',
              fontWeight: 950,
              fontSize: '0.8rem',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 0 30px var(--color-primary-glow)',
              fontFamily: 'var(--font-tech)',
              letterSpacing: '0.05em'
            }}
          >
            [X] ODÍSŤ_Z_BOXU
          </button>
          <button 
            onClick={() => setActiveGarage(null)}
            style={{
              position: 'absolute',
              top: '40px',
              right: '30px',
              zIndex: 200,
              background: 'var(--color-primary)',
              color: 'black',
              padding: '12px 24px',
              fontWeight: 950,
              fontSize: '0.8rem',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 0 30px var(--color-primary-glow)',
              fontFamily: 'var(--font-tech)',
              letterSpacing: '0.05em'
            }}
          >
            ODÍSŤ_Z_BOXU [X]
          </button>
        </>
      )}

      {/* PANORAMIC / ZOOMABLE AREA */}
      <div 
        ref={scrollContainerRef}
        style={{ 
          display: 'flex', 
          overflowX: activeGarage !== null ? 'hidden' : 'auto', 
          overflowY: 'hidden',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
          height: '100%',
          backgroundColor: '#050707',
          scrollSnapType: 'x mandatory'
        }}
      >
        {garages.map((garage, i) => (
          <div 
            key={i} 
            ref={el => garageRefs.current[i] = el}
            onClick={() => handleGarageClick(i)}
            style={{ 
              minWidth: '100vw', 
              height: '100%', 
              flexShrink: 0,
              position: 'relative',
              overflow: 'hidden',
              cursor: activeGarage === null ? 'pointer' : 'default',
              transition: 'transform 1.0s cubic-bezier(0.4, 0, 0.2, 1)',
              transformOrigin: '55% 51.5%',
              scrollSnapAlign: 'center',
              transform: activeGarage === i 
                ? 'scale(1)' // Full size
                : activeGarage !== null ? 'scale(0.8) opacity(0)' : 'scale(1)',
              zIndex: activeGarage === i ? 50 : 1
            }}
          >
            {/* BACKGROUND IMAGE - Dynamic swap */}
            <img 
              src={activeGarage === i ? (garage.customBg || emptyGarageImg) : panoramicImg} 
              alt={garage.id} 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover',
                transition: activeGarage === i ? 'none' : 'opacity 0.3s ease-out'
              }} 
            />

            {/* WATERMARK MASK - Dark gradient overlay at the bottom */}
            {activeGarage === i && (
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '200px',
                background: 'linear-gradient(to top, rgba(5, 7, 7, 1) 0%, rgba(5, 7, 7, 0.8) 20%, transparent 100%)',
                pointerEvents: 'none',
                zIndex: 55
              }}></div>
            )}

            {/* LIVE CONTENT INSIDE THE OPENING - Stable, non-moving layer */}
            {garage.component && activeGarage === i && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 60,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-start',
                overflow: 'hidden', // Disabled internal scrolling for stability
                backgroundColor: 'transparent'
              }}>
                <div style={{ 
                  width: '100%',
                  maxWidth: '1200px',
                  transform: `scale(${garage.customScale || 1})`, 
                  transformOrigin: 'top center', 
                  margin: '0 auto',
                  paddingTop: garage.customPadding || '380px', 
                  backgroundColor: 'transparent',
                  pointerEvents: 'all'
                }}>
                  {garage.component}
                </div>
              </div>
            )}

            {/* INITIAL DOOR WITH TEXT - Perfectly centered on the slats */}
            {activeGarage === null && (
              <div 
                className="garage-label-container"
                style={{
                  position: 'absolute',
                  top: '51.5%',        
                  left: '55%',
                  width: '67.5%',
                  height: '15%',
                  transform: 'translate(-50%, -50%)',
                  zIndex: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none'
                }}
              >
                <h3 className="garage-label-text">
                  {garage.label}
                </h3>
              </div>
            )}

            {/* PANORAMIC SHADING */}
            {activeGarage === null && (
               <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, #050707 0%, transparent 20%, transparent 80%, #050707 100%)',
                pointerEvents: 'none',
                zIndex: 20
              }}></div>
            )}
          </div>
        ))}
      </div>

      <style>{`
        .garage-label-text {
          font-size: 5.5vw;
          font-weight: 950;
          color: white;
          font-style: italic;
          text-transform: uppercase;
          letter-spacing: -0.02em;
          text-shadow: 0 10px 30px rgba(0,0,0,1);
          margin: 0;
          transition: all 0.3s ease;
        }

        @media (max-width: 768px) {
          .garage-label-container {
            left: 50% !important;
          }
          .garage-label-text {
            font-size: 12vw;
          }
        }

        div::-webkit-scrollbar {
          width: 4px;
        }
        div::-webkit-scrollbar-thumb {
          background: var(--color-primary);
        }
      `}</style>
    </section>
  );
};export const Curb = ({ side = 'both' }) => (
  <div className="track-divider">
    <div className="edge-line"></div>
    {(side === 'left' || side === 'both') && <div className="corner-curb corner-curb-left"></div>}
    {(side === 'right' || side === 'both') && <div className="corner-curb corner-curb-right"></div>}
  </div>
);

export const TechHighlights = ({ minimal = false }: { minimal?: boolean }) => (
    <section id="track" style={{ padding: minimal ? '0' : 'var(--space-xl) 0', position: 'relative' }}>
        <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-lg)' }}>
                <div className="tech-border" style={{ position: 'relative', overflow: 'hidden' }}>
                    <div style={{ height: minimal ? '180px' : '240px', background: 'url("/fotky/690700221_2048147846050756_2283854369280660034_n.jpg") center/cover' }}></div>
                    <div style={{ padding: 'var(--space-md)', backgroundColor: minimal ? 'rgba(30, 34, 34, 0.8)' : 'var(--color-surface-elevated)' }}>
                        <div className="tech-label" style={{ color: 'var(--color-primary)', marginBottom: '4px' }}>// CIRCUIT_LAYOUT</div>
                        <h3 style={{ fontSize: minimal ? '1.2rem' : '1.5rem', marginBottom: '8px' }}>400M ADRENALÍNU</h3>
                        <p style={{ fontSize: minimal ? '0.75rem' : '0.9rem', opacity: 0.6 }}>Nedávno rozšírená technická trať v areáli bývalého cukrovaru s technickými vracákmi a rýchlou cieľovou rovinkou.</p>
                    </div>
                </div>
                <div className="tech-border" style={{ position: 'relative', overflow: 'hidden' }}>
                    <div style={{ height: minimal ? '180px' : '240px', background: 'url("/fotky/690616173_2048149596050581_4193219449439418585_n.jpg") center/cover' }}></div>
                    <div style={{ padding: 'var(--space-md)', backgroundColor: minimal ? 'rgba(30, 34, 34, 0.8)' : 'var(--color-surface-elevated)' }}>
                        <div className="tech-label" style={{ color: 'var(--color-primary)', marginBottom: '4px' }}>// POWER_PLANT</div>
                        <h3 style={{ fontSize: minimal ? '1.2rem' : '1.5rem', marginBottom: '8px' }}>SODI SR4 2020</h3>
                        <p style={{ fontSize: minimal ? '0.75rem' : '0.9rem', opacity: 0.6 }}>Profesionálne motokáry s motormi Honda GX 270cc, ladené pre maximálu akceleráciu v halových podmienkach.</p>
                    </div>
                </div>
                <div className="tech-border" style={{ position: 'relative', overflow: 'hidden' }}>
                    <div style={{ height: minimal ? '180px' : '240px', background: 'url("/fotky/666856361_2026522824879925_6956829531879975360_n.jpg") center/cover' }}></div>
                    <div style={{ padding: 'var(--space-md)', backgroundColor: minimal ? 'rgba(30, 34, 34, 0.8)' : 'var(--color-surface-elevated)' }}>
                        <div className="tech-label" style={{ color: 'var(--color-primary)', marginBottom: '4px' }}>// SWS_SERIES</div>
                        <h3 style={{ fontSize: minimal ? '1.2rem' : '1.5rem', marginBottom: '8px' }}>SODI WORLD SERIES</h3>
                        <p style={{ fontSize: minimal ? '0.75rem' : '0.9rem', opacity: 0.6 }}>Sme oficiálnou traťou SWS. Organizujeme pravidelné preteky pre amatérov aj profesionálov v kategórii Sprint.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
)

export const Gallery = ({ minimal = false }: { minimal?: boolean }) => (
    <section id="gallery" style={{ padding: minimal ? '0' : 'var(--space-xl) 0', backgroundColor: minimal ? 'transparent' : 'var(--color-surface-elevated)' }}>
        <div className="container">
            <div style={{ textAlign: 'center', marginBottom: minimal ? 'var(--space-md)' : 'var(--space-lg)' }}>
                <h2 style={{ fontSize: minimal ? '3.5rem' : '3rem', fontWeight: 950, fontStyle: 'italic', color: 'white' }}>GALÉRIA AREÁLU</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: minimal ? 'repeat(4, 1fr)' : 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-sm)' }}>
                {[
                    '/fotky/657416512_2014587639406777_3151740438780371107_n.jpg',
                    '/fotky/663197407_2026523704879837_6771004457564671775_n.jpg',
                    '/fotky/613648024_1956862648512610_1263677292939724469_n.jpg',
                    '/fotky/615178841_1956862795179262_1281106753200510464_n.jpg',
                    '/fotky/669473839_2026523858213155_1627990538648417399_n.jpg',
                    '/fotky/690642437_2048150482717159_4476028337354662794_n.jpg',
                    '/fotky/656641770_2014588699406671_1539245775353743900_n.jpg',
                    '/fotky/599942587_1937644943767714_2100756867510667252_n.jpg'
                ].map((img, i) => (
                    <div key={i} className="tech-border" style={{ height: minimal ? '140px' : '200px', overflow: 'hidden', position: 'relative' }}>
                        <img src={img} alt={`Gallery ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} className="motion-blur" />
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export const Leaderboard = ({ minimal = false }: { minimal?: boolean }) => (
  <section id="leaderboard" style={{ padding: minimal ? '0' : 'var(--space-xl) 0', backgroundColor: minimal ? 'transparent' : '#0c0f0f', position: 'relative' }}>
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: minimal ? 'var(--space-md)' : 'var(--space-lg)' }}>
        <div>
          <div className="tech-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Activity size={14} /> LIVE_TELEMETRY</div>
          <h2 style={{ fontSize: minimal ? '3.5rem' : '3rem', fontWeight: 950, fontStyle: 'italic', color: 'white' }}>HALL OF FAME</h2>
        </div>
        {!minimal && (
          <div style={{ textAlign: 'right' }}>
            <div className="tech-label" style={{ color: 'rgba(248, 249, 249, 0.5)' }}>TRAŤOVÝ REKORD</div>
            <div style={{ fontFamily: 'var(--font-tech)', fontSize: '1.5rem', color: 'var(--color-primary)', fontWeight: 700 }}>27.894s</div>
          </div>
        )}
      </div>
      
      <div className="tech-border" style={{ overflowX: 'auto', background: minimal ? 'rgba(17, 20, 20, 0.8)' : 'linear-gradient(180deg, var(--color-surface-elevated) 0%, var(--color-surface) 100%)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-tech)' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--color-primary)', backgroundColor: 'rgba(0, 161, 156, 0.05)' }}>
              <th style={{ padding: minimal ? '8px' : 'var(--space-md)', color: 'var(--color-primary)' }}>#</th>
              <th style={{ padding: minimal ? '8px' : 'var(--space-md)' }}>PILOT_ID</th>
              <th style={{ padding: minimal ? '8px' : 'var(--space-md)' }}>LAP_TIME</th>
              {!minimal && <th style={{ padding: 'var(--space-md)' }}>DELTA</th>}
              <th style={{ padding: minimal ? '8px' : 'var(--space-md)' }}>S1 / S2</th>
            </tr>
          </thead>
          <tbody>
            {[
              { pos: '01', name: 'MICHAL_K', time: '28.452', gap: '-', s: '12.1 / 16.3' },
              { pos: '02', name: 'ADAM_RS', time: '28.610', gap: '+0.158', s: '12.2 / 16.4' },
              { pos: '03', name: 'LOGAN_FAN', time: '28.892', gap: '+0.440', s: '12.4 / 16.4' },
              { pos: '04', name: 'SPEEDY_G', time: '29.102', gap: '+0.650', s: '12.5 / 16.6' },
              { pos: '05', name: 'RACER_88', time: '29.450', gap: '+0.998', s: '12.7 / 16.7' },
            ].map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--color-accent-lines)', transition: 'background-color 0.2s' }}>
                <td style={{ padding: minimal ? '8px' : 'var(--space-md)', color: 'var(--color-primary)', fontWeight: 800 }}>{row.pos}</td>
                <td style={{ padding: minimal ? '8px' : 'var(--space-md)', fontWeight: 600 }}>{row.name}</td>
                <td style={{ padding: minimal ? '8px' : 'var(--space-md)', color: 'var(--color-on-surface)' }}>{row.time}s</td>
                {!minimal && <td style={{ padding: 'var(--space-md)', color: i === 0 ? 'var(--color-primary)' : '#ff3e3e' }}>{row.gap}</td>}
                <td style={{ padding: minimal ? '8px' : 'var(--space-md)', opacity: 0.5, fontSize: '0.8rem' }}>{row.s}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

export const Pricing = ({ minimal = false }: { minimal?: boolean }) => (
  <section id="pricing" style={{ 
    padding: minimal ? '0' : 'var(--space-xl) 0', 
    borderTop: minimal ? 'none' : '1px solid var(--color-accent-lines)', 
    backgroundColor: 'transparent' 
  }}>
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: minimal ? 'var(--space-md)' : 'var(--space-xl)' }}>
        <h2 style={{ fontSize: minimal ? '3.5rem' : '3rem', fontWeight: 950, fontStyle: 'italic', color: 'white' }}>CENNÍK JÁZD</h2>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-lg)' }}>
        {[
          { title: 'WARM-UP', time: '10 MIN', price: '9€', icon: <Zap size={minimal ? 48 : 32} /> },
          { title: 'GRAND PRIX', time: '20 MIN', price: '16€', icon: <Trophy size={minimal ? 48 : 32} /> },
          { title: 'ENDURANCE', time: '30 MIN', price: '23€', icon: <Activity size={minimal ? 48 : 32} /> },
        ].map((tier, i) => (
          <div key={i} className="tech-border" style={{ 
              padding: 'var(--space-lg)', 
              backgroundColor: 'rgba(17, 20, 20, 0.8)', 
              backdropFilter: 'blur(10px)',
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              textAlign: 'center',
              position: 'relative',
              transition: 'transform 0.3s'
          }}>
            <div style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-md)' }}>{tier.icon}</div>
            <div className="tech-label" style={{ marginBottom: 'var(--space-sm)', fontSize: minimal ? '1rem' : 'inherit' }}>{tier.title}</div>
            <div style={{ fontSize: minimal ? '2.5rem' : '1.5rem', fontWeight: 800 }}>{tier.time}</div>
            <div style={{ fontSize: minimal ? '6rem' : '4rem', fontWeight: 900, margin: 'var(--space-md) 0', color: 'var(--color-primary)' }}>{tier.price}</div>
            <button className="primary" style={{ width: '100%', fontWeight: 900, padding: minimal ? '20px' : 'inherit' }}>REZERVOVAŤ</button>
            {/* Corner tech element */}
            <div style={{ position: 'absolute', top: 0, right: 0, width: '30px', height: '30px', borderRight: '2px solid var(--color-primary)', borderTop: '2px solid var(--color-primary)' }}></div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Booking = ({ minimal = false }: { minimal?: boolean }) => (
  <section id="booking" style={{ padding: minimal ? '0' : 'var(--space-xl) 0', position: 'relative' }} className={minimal ? "" : "checkered-pattern"}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: minimal ? '1fr 1.2fr' : 'repeat(auto-fit, minmax(350px, 1fr))', gap: minimal ? 'var(--space-lg)' : 'var(--space-xl)', alignItems: 'center' }}>
        <div className="fade-in">
          <div className="tech-label" style={{ color: 'var(--color-primary)' }}>// RACE_CONTROL</div>
          <h2 style={{ fontSize: minimal ? '3.5rem' : '3rem', fontWeight: 950, fontStyle: 'italic', color: 'white', marginBottom: '10px' }}>NAPLÁNUJ JAZDU</h2>
          <p style={{ opacity: 0.8, marginBottom: minimal ? '15px' : 'var(--space-lg)', fontSize: minimal ? '0.9rem' : '1.1rem' }}>
            Náš systém v reálnom čase monitoruje dostupnosť trate. Zarezervuj si svoj slot a vyhni sa čakaniu v boxe.
          </p>
          <div style={{ display: 'grid', gap: minimal ? '8px' : 'var(--space-md)' }}>
            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <div style={{ width: '4px', background: 'var(--color-primary)' }}></div>
                <div>
                    <div className="tech-label" style={{ fontSize: minimal ? '0.5rem' : 'inherit' }}>ADRESA</div>
                    <div style={{ fontWeight: 600, fontSize: minimal ? '0.8rem' : 'inherit' }}>Cukrovarská ulica 4, Rimavská Sobota</div>
                </div>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <div style={{ width: '4px', background: 'var(--color-primary)' }}></div>
                <div>
                    <div className="tech-label" style={{ fontSize: minimal ? '0.5rem' : 'inherit' }}>KONTAKT</div>
                    <div style={{ fontWeight: 600, fontSize: minimal ? '0.8rem' : 'inherit' }}>0944 788 588</div>
                </div>
            </div>
          </div>
        </div>
        
        <div className="tech-border" style={{ padding: minimal ? 'var(--space-md)' : 'var(--space-lg)', backgroundColor: 'rgba(30, 34, 34, 0.95)', borderTop: '4px solid var(--color-primary)' }}>
          <div style={{ display: 'grid', gap: minimal ? '10px' : 'var(--space-md)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                <div>
                    <label className="tech-label" style={{ display: 'block', marginBottom: '4px', fontSize: '0.6rem' }}>DÁTUM</label>
                    <input type="date" style={{ width: '100%', background: 'var(--color-surface)', border: '1px solid var(--color-accent-lines)', color: 'white', padding: minimal ? '8px' : '14px', fontFamily: 'var(--font-tech)' }} />
                </div>
                <div>
                    <label className="tech-label" style={{ display: 'block', marginBottom: '4px', fontSize: '0.6rem' }}>ČAS</label>
                    <input type="time" style={{ width: '100%', background: 'var(--color-surface)', border: '1px solid var(--color-accent-lines)', color: 'white', padding: minimal ? '8px' : '14px', fontFamily: 'var(--font-tech)' }} />
                </div>
            </div>
            <div>
              <label className="tech-label" style={{ display: 'block', marginBottom: '4px', fontSize: '0.6rem' }}>PILOTI</label>
              <input type="number" min="1" max="10" defaultValue="1" style={{ width: '100%', background: 'var(--color-surface)', border: '1px solid var(--color-accent-lines)', color: 'white', padding: minimal ? '8px' : '14px', fontFamily: 'var(--font-tech)' }} />
            </div>
            <button className="primary" style={{ marginTop: '8px', width: '100%', padding: minimal ? '14px' : '20px', fontSize: minimal ? '1rem' : '1.2rem', fontWeight: 900 }}>VYŽIADAŤ SLOT</button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const Footer = () => (
  <footer style={{ padding: 'var(--space-xl) 0', borderTop: '1px solid var(--color-accent-lines)', backgroundColor: '#050707' }}>
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-lg)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '30px', height: '18px', background: 'repeating-linear-gradient(45deg, #00A19C 0, #00A19C 4px, transparent 4px, transparent 8px)' }}></div>
            <div style={{ fontWeight: 800, fontSize: '1.2rem' }}>LOGAN KARTING <span style={{ color: 'var(--color-primary)' }}>RS</span></div>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-xl)' }}>
            <div>
                <div className="tech-label">KONTAKT</div>
                <div style={{ marginTop: '8px' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>0944 788 588</div>
                    <div style={{ opacity: 0.6, fontSize: '0.8rem' }}>logankartingrs@gmail.com</div>
                </div>
            </div>
            <div>
                <div className="tech-label">FOLLOW_US</div>
                <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: '8px' }}>
                    <a href="https://www.facebook.com/anton.roth.585" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>FACEBOOK</a>
                    <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>INSTAGRAM</a>
                </div>
            </div>
            <div>
                <div className="tech-label">SYSTEM_OS</div>
                <div style={{ marginTop: '8px', fontFamily: 'var(--font-tech)', fontSize: '0.8rem', opacity: 0.5 }}>V2.1_BETA // PIT_WALK_MODULE</div>
            </div>
        </div>
      </div>
    </div>
  </footer>
);

export default function BetaApp() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: 'var(--color-surface)' }}>
      <Navbar />
      <main>
        <Hero />
        <TechHighlights />
        <Curb side="left" />
        <Gallery />
        <Curb side="right" />
        <Leaderboard />
        <Curb side="right" />
        <Pricing />
        <Curb side="left" />
        <Booking />
        <Curb side="both" />
      </main>
      <Footer />
    </div>
  );
}
