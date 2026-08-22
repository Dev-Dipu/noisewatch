import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Pricing from './components/Pricing';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const stackRef = useRef(null);
  const aboutFixedRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis for buttery-smooth scrolling across the entire site
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.8,
      infinite: false,
    });

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // From 0 to 100vh: Hero scrolls up, About stays stationary at top: 0 (revealed underneath)
      // From 100vh to 200vh: About translates upwards out of view as Features scrolls in
      gsap.fromTo(
        aboutFixedRef.current,
        {
          yPercent: 0,
        },
        {
          yPercent: -100,
          ease: 'none',
          scrollTrigger: {
            trigger: stackRef.current,
            start: 'center top', // scrollY = 100vh
            end: 'bottom top',   // scrollY = 200vh
            scrub: true,
          },
        }
      );

      // Manage visibility of fixed About layer
      ScrollTrigger.create({
        trigger: stackRef.current,
        start: 'top top',
        end: 'bottom top',
        onToggle: (self) => {
          if (aboutFixedRef.current) {
            aboutFixedRef.current.style.visibility = self.isActive ? 'visible' : 'hidden';
          }
        },
      });
    }, stackRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return (
    <div style={{ backgroundColor: '#000000', color: '#ffffff', minHeight: '100vh', width: '100%', position: 'relative', fontFamily: "'Neue Montreal', system-ui, -apple-system, sans-serif", userSelect: 'none' }}>
      <Navbar />
      <main style={{ position: 'relative', width: '100%' }}>
        {/* HERO & ABOUT STACK (200vh total scroll track) */}
        <div ref={stackRef} className="hero-about-stack" style={{ position: 'relative', width: '100%', height: '200vh' }}>
          {/* STATIONARY / FIXED ABOUT LAYER UNDERNEATH (zIndex 1) */}
          <div 
            ref={aboutFixedRef}
            style={{ 
              position: 'fixed', 
              top: 0, 
              left: 0, 
              width: '100%', 
              height: '100vh', 
              zIndex: 1, 
              backgroundColor: '#ffffff', 
              overflow: 'hidden',
              willChange: 'transform'
            }}
          >
            <About />
          </div>

          {/* SLIDING HERO LAYER ON TOP (zIndex 2, 100vh) */}
          <div 
            style={{ 
              position: 'relative', 
              zIndex: 2, 
              width: '100%', 
              height: '100vh', 
              backgroundColor: '#000000',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.12)' 
            }}
          >
            <Hero />
          </div>
        </div>

        {/* SUBSEQUENT SECTIONS: Features & Pricing (zIndex 3) */}
        <div style={{ position: 'relative', zIndex: 3, width: '100%', backgroundColor: '#000000' }}>
          <Features />
          <Pricing />
        </div>
      </main>
    </div>
  );
}
