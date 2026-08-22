import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 126;

export default function Features() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const frameIndexRef = useRef({ frame: 1 });
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Story chapter refs
  const chapter1Ref = useRef(null);
  const chapter2Ref = useRef(null);
  const chapter3Ref = useRef(null);

  useEffect(() => {
    // Preload frames progressively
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

    // Load first frame immediately for instant rendering
    const firstImg = new Image();
    firstImg.src = `/frames/edit1/f_0001.webp`;
    firstImg.onload = () => {
      imgs[0] = firstImg;
      imagesRef.current = imgs;
      setImagesLoaded(true);
      resizeCanvas();
      drawFrame(1);
    };

    // Buffer the remaining frames in the background
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const numStr = String(i).padStart(4, '0');
      img.src = `/frames/edit1/f_${numStr}.webp`;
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
      // Pin section and scrub canvas frame sequence
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=250%',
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

      // Chapter 1 animation (0% - 30% progress)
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

      // Chapter 2 animation (35% - 65% progress)
      scrollTl.fromTo(
        chapter2Ref.current,
        { opacity: 0, y: 40, filter: 'blur(4px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.2, ease: 'power2.out' },
        0.35
      );
      scrollTl.to(
        chapter2Ref.current,
        { opacity: 0, y: -30, filter: 'blur(3px)', duration: 0.15, ease: 'power2.in' },
        0.65
      );

      // Chapter 3 animation (70% - 100% progress)
      scrollTl.fromTo(
        chapter3Ref.current,
        { opacity: 0, y: 40, filter: 'blur(4px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.2, ease: 'power2.out' },
        0.72
      );
      scrollTl.to(
        chapter3Ref.current,
        { opacity: 1, y: 0, duration: 0.28 },
        0.92
      );
    }, containerRef);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="features"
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

      {/* STORYTELLING CHAPTER 1: AEROSPACE METAL (LEFT) */}
      <div
        ref={chapter1Ref}
        style={{
          position: 'absolute',
          left: 'clamp(30px, 6vw, 90px)',
          top: '28%',
          zIndex: 10,
          maxWidth: '380px',
          pointerEvents: 'none',
          opacity: 0,
        }}
      >
        <h2
          style={{
            fontSize: 'clamp(4rem, 7vw, 6.8rem)',
            fontWeight: 500,
            margin: 0,
            lineHeight: 0.85,
            letterSpacing: '-3px',
            background: 'linear-gradient(180deg, #ffffff 30%, rgba(255, 255, 255, 0.4) 65%, rgba(0, 0, 0, 0) 95%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
          }}
        >
          01
        </h2>

        <div style={{ marginTop: '14px', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '2px', color: '#9ca3af', fontWeight: 500 }}>
          Sculpted Architecture
        </div>

        <div style={{ marginTop: '8px', fontSize: 'clamp(1.2rem, 1.6vw, 1.55rem)', fontWeight: 500, lineHeight: 1.25, color: '#ffffff', letterSpacing: '-0.3px' }}>
          aerospace-grade metal build with diamond-cut rotary crown.
        </div>

        <div style={{ marginTop: '12px', fontSize: '0.95rem', lineHeight: 1.4, color: '#a3a3a3', letterSpacing: '-0.1px' }}>
          <div>• Precision milled alloy chassis</div>
          <div>• Tactile haptic feedback crown</div>
          <div>• Scratch-resistant sapphire bezel</div>
        </div>
      </div>

      {/* STORYTELLING CHAPTER 2: AMOLED DISPLAY (RIGHT) */}
      <div
        ref={chapter2Ref}
        style={{
          position: 'absolute',
          right: 'clamp(30px, 6vw, 90px)',
          top: '28%',
          zIndex: 10,
          maxWidth: '400px',
          textAlign: 'right',
          pointerEvents: 'none',
          opacity: 0,
        }}
      >
        <h2
          style={{
            fontSize: 'clamp(4rem, 7vw, 6.8rem)',
            fontWeight: 500,
            margin: 0,
            lineHeight: 0.85,
            letterSpacing: '-3px',
            background: 'linear-gradient(180deg, #ffffff 30%, rgba(255, 255, 255, 0.4) 65%, rgba(0, 0, 0, 0) 95%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
          }}
        >
          02
        </h2>

        <div style={{ marginTop: '14px', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '2px', color: '#9ca3af', fontWeight: 500 }}>
          Pure Luminescence
        </div>

        <div style={{ marginTop: '8px', fontSize: 'clamp(1.2rem, 1.6vw, 1.55rem)', fontWeight: 500, lineHeight: 1.25, color: '#ffffff', letterSpacing: '-0.3px' }}>
          1.46" retina amoled display with 1,000 nits peak brightness.
        </div>

        <div style={{ marginTop: '12px', fontSize: '0.95rem', lineHeight: 1.4, color: '#a3a3a3', letterSpacing: '-0.1px' }}>
          <div>466 x 466 ultra-dense pixels •</div>
          <div>always-on ambient mode •</div>
          <div>sunlight-boost clarity •</div>
        </div>
      </div>

      {/* STORYTELLING CHAPTER 3: BIOMETRIC AI & WATERPROOF (SPLIT BOTTOM) */}
      <div
        ref={chapter3Ref}
        style={{
          position: 'absolute',
          bottom: '12%',
          left: 0,
          right: 0,
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          padding: '0 clamp(30px, 6vw, 90px)',
          pointerEvents: 'none',
          opacity: 0,
        }}
      >
        <div style={{ maxWidth: '340px' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 500, color: '#ffffff', letterSpacing: '-0.3px' }}>
            30m water resistance
          </div>
          <div style={{ fontSize: '0.92rem', color: '#a3a3a3', marginTop: '4px', lineHeight: 1.35 }}>
            engineered to withstand intense workouts, showers, and deep open waters.
          </div>
        </div>

        <div style={{ maxWidth: '340px', textAlign: 'right' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 500, color: '#ffffff', letterSpacing: '-0.3px' }}>
            biometric ai & standalone gps
          </div>
          <div style={{ fontSize: '0.92rem', color: '#a3a3a3', marginTop: '4px', lineHeight: 1.35 }}>
            continuous heart rate, spO2, sleep tracking, and multi-satellite path tracking.
          </div>
        </div>
      </div>
    </section>
  );
}

