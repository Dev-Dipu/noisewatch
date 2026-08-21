import React from 'react';
import sideLookImg from '../assets/images/nosie-sidelook.png';

export default function Pricing() {
  return (
    <section id="pricing" style={{ position: 'relative', width: '100%', minHeight: '100vh', backgroundColor: '#000000', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '0 40px', boxSizing: 'border-box' }}>
      
      {/* CENTER WATCH IMAGE - NOSIE-SIDELOOK.PNG */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, pointerEvents: 'none' }}>
        <img
          src={sideLookImg}
          alt="Noise Pro 6R Smartwatch Side Look"
          style={{ height: '88vh', maxHeight: '920px', width: 'auto', objectFit: 'contain', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.95))' }}
        />
      </div>

      {/* LEFT CONTENT (PRICE & MODEL) - MEDIUM FONT */}
      <div style={{ position: 'absolute', left: '80px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, maxWidth: '280px' }}>
        <div style={{ fontSize: '1.6rem', fontWeight: 500, color: '#ffffff', letterSpacing: '-0.5px' }}>
          ₹6,999
        </div>
        <div style={{ fontSize: '1.1rem', fontWeight: 400, color: '#ffffff', textTransform: 'lowercase', marginTop: '2px', letterSpacing: '-0.2px' }}>
          pro 6r smartwatch
        </div>
      </div>

      {/* RIGHT CONTENT (TAGLINE) */}
      <div style={{ position: 'absolute', right: '80px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, maxWidth: '320px', textAlign: 'right' }}>
        <div style={{ fontSize: '1.25rem', lineHeight: '1.25', fontWeight: 400, color: '#ffffff', textTransform: 'lowercase', letterSpacing: '-0.3px' }}>
          make some noise.<br />
          technology that refuses to<br />
          blend in.
        </div>
      </div>

      {/* CENTER BOTTOM BUY NOW BUTTON */}
      <div style={{ position: 'absolute', bottom: '45px', left: '50%', transform: 'translateX(-50%)', zIndex: 20 }}>
        <button style={{ 
          backgroundColor: '#ffffff', 
          color: '#000000', 
          border: 'none', 
          borderRadius: '4px', 
          padding: '6px 14px', 
          fontSize: '13px', 
          fontWeight: 500, 
          display: 'flex', 
          alignItems: 'center', 
          gap: '6px', 
          cursor: 'pointer',
          boxShadow: '0 4px 14px rgba(0,0,0,0.4)',
          transition: 'opacity 0.2s'
        }}>
          <span style={{ fontSize: '9px' }}>•</span> Buy now
        </button>
      </div>

    </section>
  );
}
