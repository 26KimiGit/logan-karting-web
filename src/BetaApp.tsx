import React from 'react';
import { Trophy, Clock, MapPin, Gauge, Calendar, ChevronRight, Activity, Zap, Flag, Camera } from 'lucide-react';

export const Navbar = () => (
  <nav style={{ borderBottom: '1px solid var(--color-accent-lines)', backgroundColor: 'rgba(17, 20, 20, 0.95)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 1000 }}>
    <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '40px', height: '24px', background: 'repeating-linear-gradient(45deg, #00A19C 0, #00A19C 5px, transparent 5px, transparent 10px)' }}></div>
        <div style={{ fontWeight: 800, fontSize: '1.4rem', color: 'var(--color-primary)', letterSpacing: '-0.05em' }}>LOGAN KARTING <span style={{ color: 'var(--color-on-surface)' }}>RS</span></div>
      </div>
      
      <div className="paddock-menu">
        {[
          { num: '01', label: 'TRAŤ', href: '#track' },
          { num: '02', label: 'GALÉRIA', href: '#gallery' },
          { num: '03', label: 'REBRÍČEK', href: '#leaderboard' },
          { num: '04', label: 'CENNÍK', href: '#pricing' },
          { num: '05', label: 'REZERVÁCIA', href: '#booking' },
        ].map((item, i) => (
          <div key={i} className="garage-box" onClick={() => window.location.href = item.href}>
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
    height: '160px', 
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
      height: '12px', 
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
      height: '12px', 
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
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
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
        <div className="fade-in" style={{ width: '40%', minWidth: '450px', textAlign: 'left' }}>
          <div className="tech-label" style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-sm)' }}>// AKO SA SEM DOSTAŤ</div>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 950, fontStyle: 'italic', lineHeight: 0.9, letterSpacing: '-0.04em', marginBottom: 'var(--space-lg)' }}>
            MOTOKÁRY <br/>
            <span style={{ color: 'var(--color-primary)', fontSize: '2.5rem', fontStyle: 'normal' }}>RIMAVSKÁ SOBOTA</span>
          </h1>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <button 
              className="primary" 
              onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=Logan+Karting+RS', '_blank')}
              style={{ padding: '20px 30px', fontSize: '1.1rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '12px', width: 'fit-content' }}
            >
              <MapPin size={24} /> SPUSTIŤ NAVIGÁCIU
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

export const PitWalk = () => {
  const [activeGarage, setActiveGarage] = React.useState<number | null>(null);
  const panoramicImg = '/fotky/Garáž/pit_walk.png';
  const emptyGarageImg = '/fotky/Garáž/prazdna garaz.png';
  
  const garages = [
    { id: 'track', label: 'TRAŤ', component: <TechHighlights /> },
    { id: 'pricing', label: 'CENNÍK', component: <Pricing /> },
    { id: 'gallery', label: 'GALÉRIA', component: <Gallery /> },
    { id: 'leaderboard', label: 'REBRÍČEK', component: <Leaderboard /> },
  ];

  return (
    <section style={{ 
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

      {/* CLOSE BUTTON */}
      {activeGarage !== null && (
        <button 
          onClick={() => setActiveGarage(null)}
          style={{
            position: 'absolute',
            top: '30px',
            right: '30px',
            zIndex: 200,
            background: 'var(--color-primary)',
            color: 'black',
            padding: '12px 24px',
            fontWeight: 900,
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 0 30px var(--color-primary-glow)'
          }}
        >
          ODÍSŤ_Z_BOXU [X]
        </button>
      )}

      {/* PANORAMIC / ZOOMABLE AREA */}
      <div style={{ 
        display: 'flex', 
        overflowX: activeGarage !== null ? 'hidden' : 'auto', 
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        WebkitOverflowScrolling: 'touch',
        height: '100%',
        backgroundColor: '#050707'
      }}>
        {garages.map((garage, i) => (
          <div 
            key={i} 
            onClick={() => activeGarage === null && setActiveGarage(i)}
            style={{ 
              minWidth: '100vw', 
              height: '100%', 
              flexShrink: 0,
              position: 'relative',
              overflow: 'hidden',
              cursor: activeGarage === null ? 'pointer' : 'default',
              transition: 'transform 1s cubic-bezier(0.7, 0, 0.3, 1)',
              transform: activeGarage === i 
                ? 'scale(2.3) translateY(12%)' 
                : activeGarage !== null ? 'scale(0.8) opacity(0.2)' : 'scale(1)',
              zIndex: activeGarage === i ? 50 : 1
            }}
          >
            {/* BACKGROUND IMAGE - Dynamic swap */}
            <img 
              src={activeGarage === i ? emptyGarageImg : panoramicImg} 
              alt={garage.id} 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover',
                transition: 'opacity 0.5s ease'
              }} 
            />

            {/* LIVE CONTENT INSIDE THE OPENING - Precision framing */}
            <div style={{
              position: 'absolute',
              top: '52%',          
              left: '50%',       
              width: '56%',        // Adjusted to show pillars
              height: '35%',       
              transform: 'translateX(-50%)',
              background: '#050707',
              zIndex: 5,
              overflowY: 'auto',
              display: activeGarage === i ? 'block' : 'none',
              padding: '20px',
              boxShadow: 'inset 0 0 40px rgba(0,0,0,1)',
            }}>
              <div style={{ transform: 'scale(0.35)', transformOrigin: 'top center', width: '285%' }}>
                {garage.component}
              </div>
            </div>

            {/* INITIAL DOOR WITH TEXT - Perfectly centered on the slats */}
            {activeGarage === null && (
              <div style={{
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
              }}>
                <h3 style={{ 
                  fontSize: '5.5vw', 
                  fontWeight: 950, 
                  color: 'white', 
                  fontStyle: 'italic',
                  textTransform: 'uppercase',
                  letterSpacing: '-0.02em',
                  textShadow: '0 10px 30px rgba(0,0,0,1)',
                  margin: 0
                }}>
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

export const NavigationSection = () => (
  <section id="location" style={{ padding: 'var(--space-xl) 0', backgroundColor: 'var(--color-surface)', position: 'relative', borderTop: '1px solid var(--color-accent-lines)' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)', alignItems: 'center' }}>
        <div className="fade-in">
          <div className="tech-label" style={{ color: 'var(--color-primary)' }}>// ROUTE_PLANNER</div>
          <h2 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: 'var(--space-md)', fontStyle: 'italic' }}>AKO SA K NÁM DOSTAŤ</h2>
          <p style={{ opacity: 0.8, marginBottom: 'var(--space-lg)', fontSize: '1.1rem' }}>
            Nachádzame sa v areáli bývalého cukrovaru v Rimavskej Sobote. Sledujte navigačné tabule "KARTING" hneď po vstupe do areálu.
          </p>
          <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <div style={{ width: '4px', background: 'var(--color-primary)' }}></div>
                <div>
                    <div className="tech-label">LOKALITA</div>
                    <div style={{ fontWeight: 600 }}>Cukrovarská ulica 4, Rimavská Sobota</div>
                </div>
            </div>
            <button 
              className="primary" 
              onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=Logan+Karting+RS', '_blank')}
              style={{ 
                marginTop: 'var(--space-md)', 
                padding: '24px', 
                fontSize: '1.2rem', 
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px'
              }}
            >
              <MapPin size={24} /> SPUSTIŤ NAVIGÁCIU
            </button>
          </div>
        </div>
        
        <div className="tech-border" style={{ height: '450px', overflow: 'hidden', position: 'relative', background: '#000' }}>
          {/* Refined Map Filter for better legibility */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2629.467471929311!2d20.0215!3d48.3845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473f6ff269a8448b%3A0xc3b4637e1966a345!2sLogan%20Karting%20RS!5e0!3m2!1ssk!2ssk!4v1715520000000!5m2!1ssk!2ssk" 
            width="100%" 
            height="100%" 
            style={{ 
                border: 0, 
                filter: 'grayscale(0.8) invert(0.9) contrast(1.2) brightness(0.9)',
                opacity: 0.8
            }} 
            allowFullScreen={true} 
            loading="lazy" 
          ></iframe>
          
          {/* Tactical Overlays */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', border: '20px solid transparent', borderImage: 'radial-gradient(circle, transparent 70%, rgba(0, 161, 156, 0.1) 100%) 1' }}></div>
          
          <div style={{ position: 'absolute', top: '20px', left: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ background: 'var(--color-primary)', color: 'black', padding: '4px 12px', fontSize: '0.7rem', fontWeight: 900, fontFamily: 'var(--font-tech)' }}>
                TARGET_LOCKED: ARENA_RS
            </div>
            <div style={{ background: 'rgba(0,0,0,0.8)', color: 'var(--color-primary)', padding: '4px 12px', fontSize: '0.6rem', fontFamily: 'var(--font-tech)', border: '1px solid var(--color-primary)' }}>
                48.3845° N, 20.0215° E
            </div>
          </div>

          <button 
            onClick={() => window.open('https://maps.app.goo.gl/3fX8Gg7N7X7Z7Z7Z7', '_blank')}
            style={{ 
                position: 'absolute', 
                bottom: '20px', 
                right: '20px', 
                background: 'rgba(0, 161, 156, 0.9)', 
                color: 'black', 
                border: 'none', 
                padding: '12px 20px', 
                fontFamily: 'var(--font-tech)', 
                fontSize: '0.7rem', 
                fontWeight: 900,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 0 20px rgba(0, 161, 156, 0.4)'
            }}
          >
            <Activity size={14} /> FULL_SCREEN_VIEW
          </button>

          {/* Scanning line animation overlay */}
          <div className="scanline" style={{ opacity: 0.1 }}></div>
        </div>
      </div>
    </div>
  </section>
);

export const TechHighlights = () => (
    <section id="track" style={{ padding: 'var(--space-xl) 0', position: 'relative' }}>
        <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-lg)' }}>
                <div className="tech-border" style={{ position: 'relative', overflow: 'hidden' }}>
                    <div style={{ height: '240px', background: 'url("/fotky/690700221_2048147846050756_2283854369280660034_n.jpg") center/cover' }}></div>
                    <div style={{ padding: 'var(--space-md)', backgroundColor: 'var(--color-surface-elevated)' }}>
                        <div className="tech-label" style={{ color: 'var(--color-primary)', marginBottom: '4px' }}>// CIRCUIT_LAYOUT</div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>400M ADRENALÍNU</h3>
                        <p style={{ fontSize: '0.9rem', opacity: 0.6 }}>Nedávno rozšírená technická trať v areáli bývalého cukrovaru s technickými vracákmi a rýchlou cieľovou rovinkou.</p>
                    </div>
                </div>
                <div className="tech-border" style={{ position: 'relative', overflow: 'hidden' }}>
                    <div style={{ height: '240px', background: 'url("/fotky/690616173_2048149596050581_4193219449439418585_n.jpg") center/cover' }}></div>
                    <div style={{ padding: 'var(--space-md)', backgroundColor: 'var(--color-surface-elevated)' }}>
                        <div className="tech-label" style={{ color: 'var(--color-primary)', marginBottom: '4px' }}>// POWER_PLANT</div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>SODI SR4 2020</h3>
                        <p style={{ fontSize: '0.9rem', opacity: 0.6 }}>Profesionálne motokáry s motormi Honda GX 270cc, ladené pre maximálu akceleráciu v halových podmienkach.</p>
                    </div>
                </div>
                <div className="tech-border" style={{ position: 'relative', overflow: 'hidden' }}>
                    <div style={{ height: '240px', background: 'url("/fotky/666856361_2026522824879925_6956829531879975360_n.jpg") center/cover' }}></div>
                    <div style={{ padding: 'var(--space-md)', backgroundColor: 'var(--color-surface-elevated)' }}>
                        <div className="tech-label" style={{ color: 'var(--color-primary)', marginBottom: '4px' }}>// SWS_SERIES</div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>SODI WORLD SERIES</h3>
                        <p style={{ fontSize: '0.9rem', opacity: 0.6 }}>Sme oficiálnou traťou SWS. Organizujeme pravidelné preteky pre amatérov aj profesionálov v kategórii Sprint.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
)

export const Gallery = () => (
    <section id="gallery" style={{ padding: 'var(--space-xl) 0', backgroundColor: 'var(--color-surface-elevated)' }}>
        <div className="container">
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-lg)' }}>
                <div className="tech-label" style={{ color: 'var(--color-primary)' }}>// VISUAL_DATA_DUMP</div>
                <h2 style={{ fontSize: '3rem', fontWeight: 900, fontStyle: 'italic' }}>GALÉRIA AREÁLY</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-sm)' }}>
                {[
                    '/fotky/657416512_2014587639406777_3151740438780371107_n.jpg',
                    '/fotky/663197407_2026523704879837_6771004457564671775_n.jpg',
                    '/fotky/669473839_2026523858213155_1627990538648417399_n.jpg',
                    '/fotky/690642437_2048150482717159_4476028337354662794_n.jpg',
                    '/fotky/656641770_2014588699406671_1539245775353743900_n.jpg',
                    '/fotky/599942587_1937644943767714_2100756867510667252_n.jpg'
                ].map((img, i) => (
                    <div key={i} className="tech-border" style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                        <img src={img} alt={`Gallery ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} className="motion-blur" />
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export const Leaderboard = () => (
  <section id="leaderboard" style={{ padding: 'var(--space-xl) 0', backgroundColor: '#0c0f0f', position: 'relative' }}>
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-lg)' }}>
        <div>
          <div className="tech-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Activity size={14} /> LIVE_TELEMETRY</div>
          <h2 style={{ fontSize: '3rem', fontWeight: 900, fontStyle: 'italic' }}>HALL OF FAME</h2>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="tech-label" style={{ color: 'rgba(248, 249, 249, 0.5)' }}>TRAŤOVÝ REKORD</div>
          <div style={{ fontFamily: 'var(--font-tech)', fontSize: '1.5rem', color: 'var(--color-primary)', fontWeight: 700 }}>27.894s</div>
        </div>
      </div>
      
      <div className="tech-border" style={{ overflowX: 'auto', background: 'linear-gradient(180deg, var(--color-surface-elevated) 0%, var(--color-surface) 100%)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-tech)' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--color-primary)', backgroundColor: 'rgba(0, 161, 156, 0.05)' }}>
              <th style={{ padding: 'var(--space-md)', color: 'var(--color-primary)' }}>#</th>
              <th style={{ padding: 'var(--space-md)' }}>PILOT_ID</th>
              <th style={{ padding: 'var(--space-md)' }}>LAP_TIME</th>
              <th style={{ padding: 'var(--space-md)' }}>DELTA</th>
              <th style={{ padding: 'var(--space-md)' }}>S1 / S2</th>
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
                <td style={{ padding: 'var(--space-md)', color: 'var(--color-primary)', fontWeight: 800 }}>{row.pos}</td>
                <td style={{ padding: 'var(--space-md)', fontWeight: 600 }}>{row.name}</td>
                <td style={{ padding: 'var(--space-md)', color: 'var(--color-on-surface)' }}>{row.time}s</td>
                <td style={{ padding: 'var(--space-md)', color: i === 0 ? 'var(--color-primary)' : '#ff3e3e' }}>{row.gap}</td>
                <td style={{ padding: 'var(--space-md)', opacity: 0.5, fontSize: '0.8rem' }}>{row.s}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

export const Pricing = () => (
  <section id="pricing" style={{ padding: 'var(--space-xl) 0', borderTop: '1px solid var(--color-accent-lines)', backgroundColor: 'var(--color-surface)' }}>
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
        <div className="tech-label" style={{ color: 'var(--color-primary)' }}>// SESSION_MODES</div>
        <h2 style={{ fontSize: '3rem', fontWeight: 900, fontStyle: 'italic' }}>CENNÍK JÁZD</h2>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-lg)' }}>
        {[
          { title: 'WARM-UP', time: '10 MIN', price: '9€', icon: <Zap size={32} /> },
          { title: 'GRAND PRIX', time: '20 MIN', price: '16€', icon: <Trophy size={32} /> },
          { title: 'ENDURANCE', time: '30 MIN', price: '23€', icon: <Activity size={32} /> },
        ].map((tier, i) => (
          <div key={i} className="tech-border" style={{ 
              padding: 'var(--space-lg)', 
              backgroundColor: 'var(--color-surface-elevated)', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              textAlign: 'center',
              position: 'relative',
              transition: 'transform 0.3s'
          }}>
            <div style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-md)' }}>{tier.icon}</div>
            <div className="tech-label" style={{ marginBottom: 'var(--space-sm)' }}>{tier.title}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{tier.time}</div>
            <div style={{ fontSize: '4rem', fontWeight: 900, margin: 'var(--space-md) 0', color: 'var(--color-primary)' }}>{tier.price}</div>
            <button className="primary" style={{ width: '100%', fontWeight: 900 }}>REZERVOVAŤ</button>
            {/* Corner tech element */}
            <div style={{ position: 'absolute', top: 0, right: 0, width: '30px', height: '30px', borderRight: '2px solid var(--color-primary)', borderTop: '2px solid var(--color-primary)' }}></div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Booking = () => (
  <section id="booking" style={{ padding: 'var(--space-xl) 0', position: 'relative' }} className="checkered-pattern">
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 'var(--space-xl)', alignItems: 'center' }}>
        <div className="fade-in">
          <div className="tech-label" style={{ color: 'var(--color-primary)' }}>// RACE_CONTROL</div>
          <h2 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: 'var(--space-md)', fontStyle: 'italic' }}>NAPLÁNUJ JAZDU</h2>
          <p style={{ opacity: 0.8, marginBottom: 'var(--space-lg)', fontSize: '1.1rem' }}>
            Náš systém v reálnom čase monitoruje dostupnosť trate. Zarezervuj si svoj slot a vyhni sa čakaniu v boxe.
          </p>
          <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <div style={{ width: '4px', background: 'var(--color-primary)' }}></div>
                <div>
                    <div className="tech-label">ADRESA</div>
                    <div style={{ fontWeight: 600 }}>Cukrovarská ulica 4, 979 01 Rimavská Sobota</div>
                </div>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <div style={{ width: '4px', background: 'var(--color-primary)' }}></div>
                <div>
                    <div className="tech-label">KONTAKT</div>
                    <div style={{ fontWeight: 600 }}>0944 788 588</div>
                </div>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <div style={{ width: '4px', background: '#ff3e3e' }}></div>
                <div>
                    <div className="tech-label">OTVÁRACIE HODINY</div>
                    <div style={{ fontWeight: 600 }}>PO-ŠT, NE: 13:00 - 21:00</div>
                    <div style={{ fontWeight: 600 }}>PI-SO: 11:00 - 22:00</div>
                </div>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-sm)' }}>
                <div style={{ width: '4px', background: 'rgba(248, 249, 249, 0.3)' }}></div>
                <div>
                    <div className="tech-label">BEZPEČNOSŤ</div>
                    <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>Min. vek: 15 rokov | Min. výška: 150 cm</div>
                </div>
            </div>
          </div>
        </div>
        
        <div className="tech-border" style={{ padding: 'var(--space-lg)', backgroundColor: 'rgba(30, 34, 34, 0.95)', borderTop: '4px solid var(--color-primary)' }}>
          <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                <div>
                    <label className="tech-label" style={{ display: 'block', marginBottom: '8px' }}>DÁTUM</label>
                    <input type="date" style={{ width: '100%', background: 'var(--color-surface)', border: '1px solid var(--color-accent-lines)', color: 'white', padding: '14px', fontFamily: 'var(--font-tech)' }} />
                </div>
                <div>
                    <label className="tech-label" style={{ display: 'block', marginBottom: '8px' }}>ČAS</label>
                    <input type="time" style={{ width: '100%', background: 'var(--color-surface)', border: '1px solid var(--color-accent-lines)', color: 'white', padding: '14px', fontFamily: 'var(--font-tech)' }} />
                </div>
            </div>
            <div>
              <label className="tech-label" style={{ display: 'block', marginBottom: '8px' }}>PILOTI (POČET OSÔB)</label>
              <input type="number" min="1" max="10" defaultValue="1" style={{ width: '100%', background: 'var(--color-surface)', border: '1px solid var(--color-accent-lines)', color: 'white', padding: '14px', fontFamily: 'var(--font-tech)' }} />
            </div>
            <button className="primary" style={{ marginTop: 'var(--space-md)', width: '100%', padding: '20px', fontSize: '1.2rem', fontWeight: 900 }}>VYŽIADAŤ SLOT</button>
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
        <PitWalk />
        <NavigationSection />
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
