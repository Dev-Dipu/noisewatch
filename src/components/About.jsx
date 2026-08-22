import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// High-definition tech product images
const imageList = [
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1617043786394-f977fa12eddf?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=300&q=80'
];

const aboutParagraph = "born from a passion for tech, built to break the ordinary. noise brings bold design and smarter living to your everyday.";

export default function About() {
  const sectionRef = useRef(null);
  const wheelRef = useRef(null);
  const thumbnailsRef = useRef([]);
  const wordsRef = useRef([]);
  const estRef = useRef(null);

  const totalImages = imageList.length;
  const radius = 265; // Radius in pixels for circular layout

  useEffect(() => {
    let rotation = 0;
    let scrollVelocity = 0;
    let targetVelocity = 0;

    const ctx = gsap.context(() => {
      // Listen to scroll to affect rotation speed and direction
      ScrollTrigger.create({
        trigger: '.hero-about-stack',
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          // getVelocity gives scroll direction and speed (positive = down, negative = up)
          const vel = self.getVelocity();
          targetVelocity = vel * 0.00075;
        }
      });

      // High performance ticker for silky smooth continuous drift + scroll acceleration & direction
      const updateWheel = () => {
        scrollVelocity += (targetVelocity - scrollVelocity) * 0.07;
        targetVelocity *= 0.94; // natural inertia decay

        const baseDrift = 0.12; // gentle idle rotation
        rotation += baseDrift + scrollVelocity;

        if (wheelRef.current) {
          wheelRef.current.style.transform = `rotate(${rotation}deg)`;
        }

        // Counter-rotate each thumbnail so images stay perfectly upright
        if (thumbnailsRef.current) {
          thumbnailsRef.current.forEach((el) => {
            if (el) {
              el.style.transform = `translate(-50%, -50%) rotate(${-rotation}deg)`;
            }
          });
        }
      };

      gsap.ticker.add(updateWheel);

      // Text scroll reveal animation: smooth word illumination
      if (wordsRef.current.length > 0) {
        gsap.fromTo(
          wordsRef.current,
          {
            opacity: 0.15,
            y: 8,
            filter: 'blur(1.5px)',
          },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            stagger: 0.03,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.hero-about-stack',
              start: '20% top',
              end: '60% top',
            }
          }
        );
      }

      // Left "est. 2014 india" scroll reveal
      if (estRef.current) {
        gsap.fromTo(
          estRef.current,
          {
            opacity: 0,
            x: -25
          },
          {
            opacity: 1,
            x: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.hero-about-stack',
              start: '15% top',
              end: '50% top',
            }
          }
        );
      }

      return () => {
        gsap.ticker.remove(updateWheel);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const words = aboutParagraph.split(' ');

  return (
    <section 
      id="about" 
      ref={sectionRef}
      style={{ 
        position: 'relative', 
        width: '100%', 
        minHeight: '100vh', 
        backgroundColor: '#ffffff', 
        color: '#000000', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '80px 40px', 
        overflow: 'hidden', 
        boxSizing: 'border-box' 
      }}
    >
      
      {/* LEFT SIDE TEXT - VERTICALLY CENTERED */}
      <div 
        ref={estRef}
        style={{ 
          position: 'absolute', 
          left: '60px', 
          top: '50%', 
          transform: 'translateY(-50%)', 
          zIndex: 15, 
          display: 'flex', 
          alignItems: 'center',
          pointerEvents: 'none'
        }}
      >
        <span style={{ 
          fontSize: '1.1rem', 
          fontWeight: 500, 
          letterSpacing: '-0.2px', 
          color: '#000000', 
          textTransform: 'lowercase', 
          lineHeight: 1 
        }}>
          est. 2014 india
        </span>
      </div>

      {/* CENTER CIRCULAR CONTAINER */}
      <div style={{ 
        position: 'relative', 
        width: '640px', 
        height: '640px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        
        {/* CENTER PARAGRAPH TEXT - SMOOTH SCROLL REVEAL */}
        <div style={{ 
          maxWidth: '430px', 
          textAlign: 'center', 
          zIndex: 10, 
          padding: '0 20px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          pointerEvents: 'none'
        }}>
          <p style={{ 
            fontSize: '1.18rem', 
            lineHeight: '1.3', 
            fontWeight: 500, 
            color: '#000000', 
            letterSpacing: '-0.3px', 
            margin: 0 
          }}>
            {words.map((word, idx) => (
              <span
                key={idx}
                ref={(el) => (wordsRef.current[idx] = el)}
                style={{
                  display: 'inline-block',
                  marginRight: '6px',
                  opacity: 0.15,
                  willChange: 'opacity, transform, filter'
                }}
              >
                {word}
              </span>
            ))}
          </p>
        </div>

        {/* ROTATING CIRCULAR WHEEL */}
        <div 
          ref={wheelRef}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            top: 0,
            left: 0,
            willChange: 'transform',
            pointerEvents: 'none'
          }}
        >
          {imageList.map((imgSrc, index) => {
            const angle = (index / totalImages) * 2 * Math.PI - Math.PI / 2;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <div
                key={index}
                ref={(el) => (thumbnailsRef.current[index] = el)}
                className="tech-thumbnail"
                style={{
                  position: 'absolute',
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: 'translate(-50%, -50%)',
                  width: '44px',
                  height: '56px',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  backgroundColor: '#f5f5f5',
                  border: '1px solid rgba(0, 0, 0, 0.09)',
                  boxShadow: '0 3px 10px rgba(0, 0, 0, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'auto',
                  cursor: 'pointer',
                  willChange: 'transform'
                }}
              >
                <img
                  src={imgSrc}
                  alt={`Noise tech item ${index + 1}`}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    pointerEvents: 'none'
                  }}
                />
              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
}
