import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 232;

export default function Pricing() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const frameIndexRef = useRef({ frame: 1 });
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Story chapter refs
  const chapter1Ref = useRef(null);
  const chapter2Ref = useRef(null);
  const finaleRef = useRef(null);

  useEffect(() => {
    let loadedCount = 0;
    const imgs = [];

    const drawFrame = (index) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = imagesRef.current[index - 1];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = window.devicePixelRatio || 1;
      const cw = canvas.width;
      const ch = canvas.height;

      ctx.clearRect(0, 0, cw, ch);

      // Aspect-ratio contain scaling
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = cw / ch;

      let drawWidth, drawHeight, drawX, drawY;

      if (imgRatio > canvasRatio) {
        drawWidth = cw;
        drawHeight = cw / imgRatio;
        drawX = 0;
        drawY = (ch - drawHeight) / 2;
      } else {
        drawHeight = ch;
        drawWidth = ch * imgRatio;
        drawX = (cw - drawWidth) / 2;
        drawY = 0;
      }

      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    };

    // Load first frame immediately
    const firstImg = new Image();
    firstImg.src = `/frames/edit2/f_0001.webp`;
    firstImg.onload = () => {
      imgs[0] = firstImg;
      imagesRef.current = imgs;
      setImagesLoaded(true);
      resizeCanvas();
      drawFrame(1);
    };

    // Buffer the remaining frames
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const numStr = String(i).padStart(4, '0');
      img.src = `/frames/edit2/f_${numStr}.webp`;
      img.onload = () => {
        imgs[i - 1] = img;
        loadedCount++;
        if (loadedCount === 1) {
          imagesRef.current = imgs;
        }
      };
    }
    imagesRef.current = imgs;

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      drawFrame(Math.round(frameIndexRef.current.frame));
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=260%',
          pin: true,
          scrub: 0.8,
          onUpdate: (self) => {
            const frame = Math.min(
              TOTAL_FRAMES,
              Math.max(1, Math.round(self.progress * (TOTAL_FRAMES - 1) + 1))
            );
            frameIndexRef.current.frame = frame;
            drawFrame(frame);
          },
        },
      });

      // Chapter 1: Straps & Ergonomics (0% - 30% progress)
      scrollTl.fromTo(
        chapter1Ref.current,
        { opacity: 0, y: 40, filter: 'blur(4px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.2, ease: 'power2.out' },
        0
      );
      scrollTl.to(
        chapter1Ref.current,
        { opacity: 0, y: -30, filter: 'blur(3px)', duration: 0.15, ease: 'power2.in' },
        0.28
      );

      // Chapter 2: Battery & Charging (35% - 68% progress)
      scrollTl.fromTo(
        chapter2Ref.current,
        { opacity: 0, y: 40, filter: 'blur(4px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.2, ease: 'power2.out' },
        0.35
      );
      scrollTl.to(
        chapter2Ref.current,
        { opacity: 0, y: -30, filter: 'blur(3px)', duration: 0.15, ease: 'power2.in' },
        0.68
      );

      // Chapter 3: Finale & Pricing (72% - 100% progress)
      scrollTl.fromTo(
        finaleRef.current,
        { opacity: 0, y: 35, filter: 'blur(4px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.25, ease: 'power2.out' },
        0.74
      );
      scrollTl.to(
        finaleRef.current,
        { opacity: 1, y: 0, duration: 0.26 },
        0.99
      );
    }, containerRef);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="pricing"
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        backgroundColor: '#000000',
        color: '#ffffff',
        overflow: 'hidden',
      }}
    >
      {/* FULLSCREEN CANVAS PLAYER */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'block',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* STORYTELLING CHAPTER 1: STRAPS & ERGONOMICS (LEFT) */}
      <div
        ref={chapter1Ref}
        style={{
          position: 'absolute',
          left: 'clamp(30px, 6vw, 90px)',
          top: '32%',
          zIndex: 10,
          maxWidth: '380px',
          pointerEvents: 'none',
          opacity: 0,
        }}
      >
        <div style={{ textTransform: 'uppercase', fontSize: '12px', letterSpacing: '2px', color: '#9ca3af', fontWeight: 500 }}>
          Ergonomic Mastery
        </div>
        <div style={{ marginTop: '8px', fontSize: 'clamp(1.4rem, 2vw, 1.85rem)', fontWeight: 500, lineHeight: 1.2, color: '#ffffff', letterSpacing: '-0.4px' }}>
          interchangeable arc straps with quick-release lock.
        </div>
        <div style={{ marginTop: '10px', fontSize: '0.95rem', lineHeight: 1.4, color: '#a3a3a3' }}>
          <div>• High-grade fluoroelastomer silicone</div>
          <div>• Brushed stainless steel magnetic links</div>
          <div>• Seamless zero-friction wrist contour</div>
        </div>
      </div>

      {/* STORYTELLING CHAPTER 2: BATTERY & CHARGING (RIGHT) */}
      <div
        ref={chapter2Ref}
        style={{
          position: 'absolute',
          right: 'clamp(30px, 6vw, 90px)',
          top: '32%',
          zIndex: 10,
          maxWidth: '380px',
          textAlign: 'right',
          pointerEvents: 'none',
          opacity: 0,
        }}
      >
        <div style={{ textTransform: 'uppercase', fontSize: '12px', letterSpacing: '2px', color: '#9ca3af', fontWeight: 500 }}>
          Relentless Energy
        </div>
        <div style={{ marginTop: '8px', fontSize: 'clamp(1.4rem, 2vw, 1.85rem)', fontWeight: 500, lineHeight: 1.2, color: '#ffffff', letterSpacing: '-0.4px' }}>
          7-day uninterrupted battery life on a single charge.
        </div>
        <div style={{ marginTop: '10px', fontSize: '0.95rem', lineHeight: 1.4, color: '#a3a3a3' }}>
          <div>magnetic snap fast charging •</div>
          <div>0 to 100% in just 45 minutes •</div>
          <div>ai dynamic power preservation •</div>
        </div>
      </div>

      {/* STORYTELLING CHAPTER 3: GRAND FINALE & PRICING */}
      <div
        ref={finaleRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          pointerEvents: 'none',
          opacity: 0,
        }}
      >
        {/* LEFT PRICE BLOCK */}
        <div style={{ position: 'absolute', left: 'clamp(30px, 6vw, 90px)', top: '50%', transform: 'translateY(-50%)', maxWidth: '320px' }}>
          <div style={{ fontSize: 'clamp(2rem, 3.2vw, 2.8rem)', fontWeight: 500, color: '#ffffff', letterSpacing: '-0.8px', lineHeight: 1 }}>
            ₹6,999
          </div>
          <div style={{ fontSize: '1.15rem', fontWeight: 400, color: '#ffffff', textTransform: 'lowercase', marginTop: '6px', letterSpacing: '-0.2px' }}>
            pro 6r smartwatch
          </div>
          <div style={{ marginTop: '12px', display: 'flex', gap: '8px', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', color: '#9ca3af' }}>
            <span>• Carbon</span>
            <span>• Titanium</span>
            <span>• Gold</span>
          </div>
        </div>

        {/* RIGHT TAGLINE */}
        <div style={{ position: 'absolute', right: 'clamp(30px, 6vw, 90px)', top: '50%', transform: 'translateY(-50%)', maxWidth: '340px', textAlign: 'right' }}>
          <div style={{ fontSize: 'clamp(1.3rem, 1.8vw, 1.6rem)', lineHeight: '1.25', fontWeight: 400, color: '#ffffff', textTransform: 'lowercase', letterSpacing: '-0.4px' }}>
            make some noise.<br />
            technology that refuses to<br />
            blend in.
          </div>
        </div>

        {/* CENTER BOTTOM BUY NOW BUTTON */}
        <div style={{ position: 'absolute', bottom: '50px', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'auto' }}>
          <button
            type="button"
            className="hover:scale-105 transition-transform duration-300"
            style={{ 
              backgroundColor: '#ffffff', 
              color: '#000000', 
              border: 'none', 
              borderRadius: '6px', 
              padding: '10px 24px', 
              fontSize: '14px', 
              fontWeight: 500, 
              letterSpacing: '0.5px',
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              cursor: 'pointer',
              boxShadow: '0 8px 30px rgba(255,255,255,0.25), 0 4px 14px rgba(0,0,0,0.6)',
            }}
          >
            <span style={{ display: 'inline-block', width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#22c55e' }} />
            Buy now • In stock
          </button>
        </div>
      </div>
    </section>
  );
}

