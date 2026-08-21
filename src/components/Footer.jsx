import React from 'react';

export default function Footer() {
  return (
    <footer style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 40px', fontSize: '13px', fontWeight: 500, letterSpacing: '3px', color: '#ffffff', textTransform: 'uppercase', pointerEvents: 'none', backgroundColor: 'transparent' }}>
      <div>POWERFUL.</div>
      <div style={{ textAlign: 'center' }}>PRECISE.</div>
      <div style={{ textAlign: 'right' }}>CONNECTED.</div>
    </footer>
  );
}
