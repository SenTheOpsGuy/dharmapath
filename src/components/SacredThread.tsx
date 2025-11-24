import { useState } from 'react';

interface SacredThreadProps {
  activeSection: number;
}

// Add keyframes for animations
const styles = `
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-50%) translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(-50%) translateX(0);
    }
  }
`;

export default function SacredThread({ activeSection }: SacredThreadProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const sections = [
    { top: '12%', label: 'Divine Welcome', symbol: '🕉️', sectionId: 0 },
    { top: '30%', label: 'Sacred Practices', symbol: '✨', sectionId: 1 },
    { top: '58%', label: 'Spiritual Tools', symbol: '🛍️', sectionId: 2 },
    { top: '82%', label: 'Begin Journey', symbol: '🙏', sectionId: 3 },
    { top: '94%', label: 'Sacred Community', symbol: '🪷', sectionId: 4 }
  ];

  const scrollToSection = (sectionId: number) => {
    const scrollPercentages = [0, 0.25, 0.5, 0.75, 0.92];
    const targetScroll = scrollPercentages[sectionId] * (document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <>
      <style>{styles}</style>
      <div 
        style={{
          position: 'fixed',
          left: isHovered ? '20px' : '20px',
          top: 0,
          height: '100vh',
          width: isHovered ? '300px' : '50px',
          zIndex: 999,
          transition: 'all 0.4s ease',
          pointerEvents: 'none'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
      {/* Woven Thread Path - SVG for smooth curves */}
      <svg
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none'
        }}
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
      >
        {/* Main woven thread path */}
        <path
          d="M 30 0 Q 20 50, 30 100 Q 40 150, 30 200 Q 20 250, 30 300 Q 40 350, 30 400 Q 20 450, 30 500 Q 40 550, 30 600 Q 20 650, 30 700 Q 40 750, 30 800 Q 20 850, 30 900 Q 40 950, 30 1000"
          stroke="url(#threadGradient)"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          style={{
            filter: 'drop-shadow(0 0 8px rgba(234, 88, 12, 0.6))',
            transition: 'all 0.4s ease'
          }}
        />
        
        {/* Thread texture overlay - creates woven effect */}
        <path
          d="M 30 0 Q 20 50, 30 100 Q 40 150, 30 200 Q 20 250, 30 300 Q 40 350, 30 400 Q 20 450, 30 500 Q 40 550, 30 600 Q 20 650, 30 700 Q 40 750, 30 800 Q 20 850, 30 900 Q 40 950, 30 1000"
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="4 8"
          style={{
            transition: 'all 0.4s ease'
          }}
        />
        
        {/* Gradient definition */}
        <defs>
          <linearGradient id="threadGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="2%" stopColor="#ea580c" />
            <stop offset="15%" stopColor="#eab308" />
            <stop offset="30%" stopColor="#ea580c" />
            <stop offset="50%" stopColor="#dc2626" />
            <stop offset="70%" stopColor="#ea580c" />
            <stop offset="85%" stopColor="#eab308" />
            <stop offset="98%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>
      {/* Interactive Knots */}
      {sections.map((knot, index) => {
        const isActive = activeSection === knot.sectionId;
        // Calculate wave position for each knot
        const waveOffset = index % 2 === 0 ? -5 : 5;
        
        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: knot.top,
              left: isHovered ? '60px' : `calc(25px + ${waveOffset}px)`,
              transform: 'translate(-50%, -50%)',
              zIndex: 1,
              pointerEvents: 'auto',
              cursor: 'pointer',
              transition: 'all 0.4s ease'
            }}
            onClick={() => scrollToSection(knot.sectionId)}
          >
            {/* Knot Circle with Decorative Rings */}
            <div style={{
              position: 'relative',
              width: isHovered ? (isActive ? '56px' : '48px') : '32px',
              height: isHovered ? (isActive ? '56px' : '48px') : '32px',
              transition: 'all 0.4s ease'
            }}>
              {/* Outer decorative ring - only show when hovered */}
              {isHovered && (
                <div style={{
                  position: 'absolute',
                  width: isActive ? '80px' : '60px',
                  height: isActive ? '80px' : '60px',
                  borderRadius: '50%',
                  border: `3px solid ${isActive ? 'rgba(234, 88, 12, 0.6)' : 'rgba(234, 88, 12, 0.3)'}`,
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  animation: isActive ? `pulse 1.5s ease-in-out infinite` : `pulse 3s ease-in-out infinite`,
                  animationDelay: `${index * 0.4}s`,
                  boxShadow: isActive ? '0 0 20px rgba(234, 88, 12, 0.6)' : 'none',
                  transition: 'all 0.3s ease'
                }}></div>
              )}
              
              {/* Main Knot Circle */}
              <div style={{
                position: 'absolute',
                width: isHovered ? (isActive ? '56px' : '48px') : '32px',
                height: isHovered ? (isActive ? '56px' : '48px') : '32px',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 30% 30%, #fbbf24, #ea580c, #dc2626)',
                border: isHovered ? `${isActive ? '6px' : '5px'} solid #fff` : '3px solid #fff',
                boxShadow: isActive 
                  ? '0 8px 24px rgba(234, 88, 12, 0.9), inset 0 2px 8px rgba(0, 0, 0, 0.4), 0 0 30px rgba(234, 88, 12, 0.6)' 
                  : '0 4px 12px rgba(234, 88, 12, 0.7), inset 0 2px 4px rgba(0, 0, 0, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                animation: isActive ? `pulse 1.5s ease-in-out infinite` : `pulse 2.5s ease-in-out infinite`,
                animationDelay: `${index * 0.4 + 0.2}s`,
                transition: 'all 0.4s ease'
              }}>
                {/* Inner knot detail */}
                <div style={{
                  width: isHovered ? (isActive ? '20px' : '16px') : '12px',
                  height: isHovered ? (isActive ? '20px' : '16px') : '12px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, #fff, #dc2626)',
                  boxShadow: isActive 
                    ? '0 0 15px rgba(220, 38, 38, 1)' 
                    : '0 0 10px rgba(220, 38, 38, 0.9)',
                  transition: 'all 0.4s ease'
                }}></div>
              </div>
            </div>
            
            {/* Label and Symbol - Only show when hovered */}
            {isHovered && (
              <div style={{
                position: 'absolute',
                left: '70px',
                top: '50%',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                backgroundColor: isActive ? 'rgba(254, 243, 226, 1)' : 'rgba(255, 255, 255, 0.98)',
                padding: isActive ? '10px 20px' : '8px 16px',
                borderRadius: '25px',
                border: `3px solid ${isActive ? '#dc2626' : '#ea580c'}`,
                boxShadow: isActive 
                  ? '0 8px 20px rgba(234, 88, 12, 0.4), 0 0 30px rgba(234, 88, 12, 0.3)' 
                  : '0 6px 12px rgba(0, 0, 0, 0.15)',
                whiteSpace: 'nowrap',
                transition: 'all 0.4s ease',
                transform: 'translateY(-50%)',
                animation: 'slideIn 0.4s ease'
              }}>
                <span style={{ 
                  fontSize: isActive ? '28px' : '24px',
                  transition: 'all 0.3s ease'
                }}>{knot.symbol}</span>
                <span style={{ 
                  fontSize: isActive ? '18px' : '16px',
                  fontWeight: 'bold', 
                  color: isActive ? '#dc2626' : '#ea580c',
                  fontFamily: 'Georgia, serif',
                  transition: 'all 0.3s ease'
                }}>
                  {knot.label}
                </span>
              </div>
            )}
            
            {/* Active indicator - Diya icon when active and hovered */}
            {isActive && isHovered && (
              <div style={{
                position: 'absolute',
                left: '45px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '28px',
                animation: 'pulse 1.5s ease-in-out infinite',
                filter: 'drop-shadow(0 0 12px rgba(234, 88, 12, 0.9))',
                transition: 'all 0.4s ease'
              }}>
                🪔
              </div>
            )}
          </div>
        );
      })}
      
      {/* Decorative Beads - Follow the woven path */}
      {[...Array(40)].map((_, i) => {
        const topPercent = (i * 2.5);
        // Create wave effect for beads
        const waveX = Math.sin(i * 0.5) * 8;
        
        return (
          <div
            key={`bead-${i}`}
            style={{
              position: 'absolute',
              top: `${topPercent}%`,
              left: `calc(30px + ${waveX}px)`,
              transform: 'translate(-50%, -50%)',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #fbbf24, #ea580c)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              boxShadow: '0 1px 3px rgba(234, 88, 12, 0.4)',
              zIndex: 0,
              opacity: 0.5,
              transition: 'all 0.4s ease'
            }}
          />
        );
      })}
      </div>
    </>
  );
}
