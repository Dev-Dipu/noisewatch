import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Pricing from './components/Pricing';

export default function App() {
  return (
    <div style={{ backgroundColor: '#000000', color: '#ffffff', minHeight: '100vh', width: '100%', position: 'relative', overflowX: 'hidden', fontFamily: "'Neue Montreal', system-ui, -apple-system, sans-serif", userSelect: 'none' }}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <Pricing />
      </main>
    </div>
  );
}
