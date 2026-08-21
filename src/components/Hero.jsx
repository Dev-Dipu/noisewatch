import React from 'react';
import watchImg from '../assets/images/watch-one.png';

export default function Hero() {
  return (
    <section style={{ position: 'relative', width: '100%', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000000', color: '#ffffff', overflow: 'hidden' }}>
      
      {/* CENTER WATCH IMAGE */}
      <img
        src={watchImg}
        alt="Noise Pro 6R Smartwatch"
        style={{ height: '88vh', maxHeight: '920px', width: 'auto', objectFit: 'contain', position: 'absolute', zIndex: 1, pointerEvents: 'none', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.95))' }}
      />

      {/* OVERLAID TEXT IN CENTER - MEDIUM FONT */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: '#ffffff', pointerEvents: 'none', padding: '0 20px', maxWidth: '900px' }}>
        <h1 style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4.5rem)', fontWeight: 500, letterSpacing: '-0.5px', textTransform: 'uppercase', margin: 0, lineHeight: 1, textShadow: '0 4px 20px rgba(0,0,0,0.95)' }}>
          PRO 6R SMARTWATCH
        </h1>
        
        <p style={{ marginTop: '14px', fontSize: 'clamp(0.875rem, 1.1vw, 1.1rem)', color: '#f5f5f5', fontWeight: 400, letterSpacing: '0.5px', lineHeight: 1.4, textShadow: '0 2px 10px rgba(0,0,0,0.95)' }}>
          built for bold moves, smarter moments,<br />
          and everyday performance.
        </p>
      </div>

      {/* SCROLL DOWN INDICATOR */}
      <div style={{ position: 'absolute', bottom: '65px', left: '50%', transform: 'translateX(-50%)', zIndex: 20 }}>
        <span style={{ fontFamily: 'monospace', fontSize: '13px', letterSpacing: '2px', color: '#e5e5e5', textTransform: 'lowercase', cursor: 'pointer' }}>
          [scroll down]
        </span>
      </div>

      {/* HERO SECTION BOTTOM STATUS LABELS (HERO PAGE ONLY) */}
      <div style={{ position: 'absolute', bottom: '24px', left: 0, right: 0, zIndex: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', fontSize: '13px', fontWeight: 500, letterSpacing: '3px', color: '#ffffff', textTransform: 'uppercase', pointerEvents: 'none' }}>
        <div>POWERFUL.</div>
        <div style={{ textAlign: 'center' }}>PRECISE.</div>
        <div style={{ textAlign: 'right' }}>CONNECTED.</div>
      </div>

    </section>
  );
}
