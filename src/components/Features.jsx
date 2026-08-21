import React from 'react';
import watchTwoImg from '../assets/images/noise2.png';

export default function Features() {
  return (
    <section id="features" style={{ position: 'relative', width: '100%', minHeight: '100vh', backgroundColor: '#000000', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '0 40px', boxSizing: 'border-box' }}>
      
      {/* CENTER WATCH IMAGE - NOISE2.PNG */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, pointerEvents: 'none' }}>
        <img
          src={watchTwoImg}
          alt="Noise Smartwatch Specs"
          style={{ height: '88vh', maxHeight: '920px', width: 'auto', objectFit: 'contain', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.95))' }}
        />
      </div>

      {/* LEFT CONTENT (01) - MEDIUM FONT */}
      <div style={{ position: 'absolute', left: '80px', top: '28%', zIndex: 10, maxWidth: '280px' }}>
        {/* Large Half-Fade Black Gradient Number 01 */}
        <h2 style={{ 
          fontSize: 'clamp(4.5rem, 8vw, 7.5rem)', 
          fontWeight: 500, 
          margin: 0, 
          lineHeight: 0.9, 
          letterSpacing: '-3px', 
          display: 'inline-block',
          background: 'linear-gradient(180deg, #ffffff 30%, rgba(255, 255, 255, 0.4) 65%, rgba(0, 0, 0, 0) 95%)', 
          WebkitBackgroundClip: 'text', 
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent'
        }}>
          01
        </h2>

        {/* Feature Bullet Text - Reduced Line Height */}
        <div style={{ marginTop: '10px', fontSize: '1.05rem', lineHeight: '1.15', fontWeight: 400, color: '#e5e5e5', textTransform: 'lowercase', letterSpacing: '-0.2px' }}>
          <div>1.46" amoled</div>
          <div>1000 nits brightness</div>
          <div>premium metal build</div>
        </div>
      </div>

      {/* RIGHT CONTENT (02) - MEDIUM FONT */}
      <div style={{ position: 'absolute', right: '80px', bottom: '20%', zIndex: 10, maxWidth: '280px', textAlign: 'right' }}>
        {/* Large Half-Fade Black Gradient Number 02 */}
        <h2 style={{ 
          fontSize: 'clamp(4.5rem, 8vw, 7.5rem)', 
          fontWeight: 500, 
          margin: 0, 
          lineHeight: 0.9, 
          letterSpacing: '-3px', 
          display: 'inline-block',
          background: 'linear-gradient(180deg, #ffffff 30%, rgba(255, 255, 255, 0.4) 65%, rgba(0, 0, 0, 0) 95%)', 
          WebkitBackgroundClip: 'text', 
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent'
        }}>
          02
        </h2>

        {/* Feature Bullet Text - Reduced Line Height */}
        <div style={{ marginTop: '10px', fontSize: '1.05rem', lineHeight: '1.15', fontWeight: 400, color: '#e5e5e5', textTransform: 'lowercase', letterSpacing: '-0.2px' }}>
          <div>built-in gps</div>
          <div>30m water resistance</div>
          <div>ai pro, super notifications</div>
        </div>
      </div>

    </section>
  );
}
