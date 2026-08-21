import React from 'react';

// Tech-only high-definition Unsplash image URLs (Smartwatches, Gadgets, Tech Devices)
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

export default function About() {
  const totalImages = imageList.length;
  const radius = 260; // Radius in pixels for circular layout

  return (
    <section id="about" style={{ position: 'relative', width: '100%', minHeight: '100vh', backgroundColor: '#ffffff', color: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 40px', overflow: 'hidden', boxSizing: 'border-box' }}>
      
      {/* LEFT SIDE TEXT - VERTICALLY CENTERED */}
      <div style={{ position: 'absolute', left: '60px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, display: 'flex', alignItems: 'center' }}>
        <span style={{ fontSize: '1.1rem', fontWeight: 500, letterSpacing: '-0.2px', color: '#000000', textTransform: 'lowercase', lineHeight: 1 }}>
          est. 2014 india
        </span>
      </div>

      {/* CENTER CIRCULAR CONTAINER */}
      <div style={{ position: 'relative', width: '620px', height: '620px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* CENTER PARAGRAPH TEXT */}
        <div style={{ maxWidth: '420px', textAlign: 'center', zIndex: 10, padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ fontSize: '1.125rem', lineHeight: '1.25', fontWeight: 500, color: '#000000', letterSpacing: '-0.3px', margin: 0 }}>
            born from a passion for tech, built to break the ordinary. noise brings bold design and smarter living to your everyday.
          </p>
        </div>

        {/* CIRCULAR TECH IMAGE THUMBNAILS */}
        {imageList.map((imgSrc, index) => {
          const angle = (index / totalImages) * 2 * Math.PI - Math.PI / 2;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <div
              key={index}
              style={{
                position: 'absolute',
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: 'translate(-50%, -50%)',
                width: '42px',
                height: '54px',
                borderRadius: '3px',
                overflow: 'hidden',
                backgroundColor: '#f5f5f5',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <img
                src={imgSrc}
                alt={`Noise tech item ${index + 1}`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
            </div>
          );
        })}

      </div>

    </section>
  );
}
