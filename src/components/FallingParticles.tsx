import React, { useMemo } from 'react';

interface Particle {
  id: number;
  char: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

interface FallingParticlesProps {
  type?: 'romantic' | 'cyber' | 'flowers';
  count?: number;
}

export const FallingParticles: React.FC<FallingParticlesProps> = ({ count = 28 }) => {
  const particles = useMemo<Particle[]>(() => {
    const items = ['🌸', '💖', '✨', '🌹', '💕', '🌺', '❤️', '🌷', '⭐', '🌻'];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      char: items[Math.floor(Math.random() * items.length)],
      left: Math.random() * 100, // percentage across screen
      size: 14 + Math.random() * 18, // 14px to 32px
      duration: 3.5 + Math.random() * 4.5, // 3.5s to 8s
      delay: Math.random() * 3, // stagger start
      drift: (Math.random() - 0.5) * 60, // drift left/right in px
      opacity: 0.65 + Math.random() * 0.35,
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute select-none animate-float-down"
          style={{
            left: `${p.left}%`,
            top: '-20px',
            fontSize: `${p.size}px`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'linear',
            filter: 'drop-shadow(0 2px 8px rgba(244, 63, 94, 0.4))',
          }}
        >
          {p.char}
        </div>
      ))}
    </div>
  );
};
