import React from 'react';

interface MicroBurstProps {
  /** Change this key to replay the one-shot burst animation. */
  triggerKey?: string | number;
  size?: 'sm' | 'lg';
  className?: string;
}

const PARTICLES = [
  { x: -34, y: -24, color: '#0B40F1', shape: 'dot', r: 3.5, delay: 0 },
  { x: 34, y: -26, color: '#FFC928', shape: 'dot', r: 4, delay: 30 },
  { x: -42, y: 6, color: '#1BC47D', shape: 'dash', rot: -18, delay: 45 },
  { x: 42, y: 4, color: '#0B40F1', shape: 'dash', rot: 22, delay: 20 },
  { x: -24, y: 30, color: '#FFC928', shape: 'dot', r: 3, delay: 55 },
  { x: 26, y: 28, color: '#1BC47D', shape: 'dot', r: 3.5, delay: 15 },
  { x: -10, y: -38, color: '#1BC47D', shape: 'dash', rot: -75, delay: 35 },
  { x: 14, y: -36, color: '#FFC928', shape: 'dash', rot: 70, delay: 50 },
] as const;

/**
 * Tiny GPU-composited celebratory micro-burst (pure SVG/CSS, zero dependencies).
 * Plays once briefly and fades out cleanly so UI stays calm and trustworthy.
 */
export const MicroBurst: React.FC<MicroBurstProps> = ({
  triggerKey,
  size = 'sm',
  className = '',
}) => {
  const dim = size === 'lg' ? 120 : 96;
  const scale = size === 'lg' ? 1.18 : 1;

  return (
    <svg
      key={triggerKey}
      aria-hidden="true"
      width={dim}
      height={dim}
      viewBox="-60 -60 120 120"
      className={`pointer-events-none overflow-visible ${className}`}
    >
      <g transform={`scale(${scale})`}>
        {PARTICLES.map((p, i) => (
          <g
            key={i}
            className="qwb-burst-particle"
            style={
              {
                '--tx': `${p.x}px`,
                '--ty': `${p.y}px`,
                '--delay': `${p.delay}ms`,
              } as React.CSSProperties
            }
          >
            {p.shape === 'dot' ? (
              <circle cx={0} cy={0} r={p.r} fill={p.color} />
            ) : (
              <rect
                x={-4.5}
                y={-1.8}
                width={9}
                height={3.6}
                rx={1.8}
                fill={p.color}
                transform={`rotate(${p.rot})`}
              />
            )}
          </g>
        ))}
      </g>
    </svg>
  );
};
