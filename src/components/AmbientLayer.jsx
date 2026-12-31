import React, { useMemo } from 'react';

const BALLOON_CONFIG = [
  { left: '4%',  color: '#facc15', glow: 'rgba(250, 204, 21, 0.45)',  size: 52, duration: 22, delay: -2,  sway: 26 },
  { left: '12%', color: '#a855f7', glow: 'rgba(168, 85, 247, 0.45)',  size: 44, duration: 26, delay: -11, sway: 18 },
  { left: '21%', color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.4)',   size: 38, duration: 28, delay: -7,  sway: 22 },
  { left: '78%', color: '#f472b6', glow: 'rgba(244, 114, 182, 0.45)', size: 46, duration: 24, delay: -5,  sway: 24 },
  { left: '86%', color: '#ffd700', glow: 'rgba(255, 215, 0, 0.5)',    size: 56, duration: 21, delay: -14, sway: 28 },
  { left: '93%', color: '#60a5fa', glow: 'rgba(96, 165, 250, 0.4)',   size: 42, duration: 27, delay: -18, sway: 20 },
  { left: '34%', color: '#fde68a', glow: 'rgba(253, 230, 138, 0.35)', size: 34, duration: 31, delay: -9,  sway: 16 },
  { left: '66%', color: '#c084fc', glow: 'rgba(192, 132, 252, 0.35)', size: 36, duration: 29, delay: -16, sway: 18 },
];

export default function AmbientLayer({ mouseOffset }) {
  const bokeh = useMemo(
    () => [
      { left: '8%',  top: '18%', size: 14, color: '#ffd700', delay: 0,   dur: 4.2 },
      { left: '19%', top: '72%', size: 18, color: '#a855f7', delay: 1.2, dur: 5.1 },
      { left: '32%', top: '12%', size: 10, color: '#60a5fa', delay: 0.5, dur: 3.8 },
      { left: '48%', top: '86%', size: 16, color: '#ffd700', delay: 2.1, dur: 4.6 },
      { left: '64%', top: '16%', size: 12, color: '#f472b6', delay: 1.6, dur: 3.9 },
      { left: '76%', top: '68%', size: 20, color: '#38bdf8', delay: 0.8, dur: 5.4 },
      { left: '88%', top: '24%', size: 14, color: '#ffd700', delay: 2.4, dur: 4.1 },
      { left: '92%', top: '80%', size: 12, color: '#c084fc', delay: 1.0, dur: 4.8 },
      { left: '5%',  top: '48%', size: 10, color: '#fde68a', delay: 1.8, dur: 4.4 },
      { left: '95%', top: '52%', size: 11, color: '#ffd700', delay: 0.3, dur: 3.7 },
    ],
    []
  );

  const px = (mouseOffset?.x || 0) * 18;
  const py = (mouseOffset?.y || 0) * 14;

  return (
    <div className="ambient-layer" aria-hidden="true">
      {/* Animated aurora midnight orbs with subtle mouse parallax */}
      <div
        className="aurora-orb aurora-orb--purple"
        style={{ transform: `translate3d(${px * -0.9}px, ${py * -0.7}px, 0)` }}
      />
      <div
        className="aurora-orb aurora-orb--blue"
        style={{ transform: `translate3d(${px * 0.8}px, ${py * 0.6}px, 0)` }}
      />
      <div
        className="aurora-orb aurora-orb--gold"
        style={{ transform: `translate3d(${px * 0.4}px, ${py * -0.5}px, 0)` }}
      />

      {/* Mouse-tracking interactive spotlight */}
      <div
        className="mouse-spotlight"
        style={{
          left: `${((mouseOffset?.x || 0) * 0.5 + 0.5) * 100}%`,
          top: `${((mouseOffset?.y || 0) * 0.5 + 0.5) * 100}%`,
        }}
      />

      {/* Twinkling fairy bokeh lights */}
      {bokeh.map((light, idx) => (
        <span
          key={idx}
          className="twinkle-light"
          style={{
            left: light.left,
            top: light.top,
            width: light.size,
            height: light.size,
            background: `radial-gradient(circle, ${light.color} 0%, transparent 72%)`,
            animationDelay: `${light.delay}s`,
            animationDuration: `${light.dur}s`,
          }}
        />
      ))}

      {/* Floating festive balloons */}
      <div className="balloons-track">
        {BALLOON_CONFIG.map((b, idx) => (
          <div
            key={idx}
            className="balloon-wrap"
            style={{
              left: b.left,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
              '--sway': `${b.sway}px`,
            }}
          >
            <div
              className="balloon-body"
              style={{
                width: b.size,
                height: b.size * 1.24,
                background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.85) 0%, ${b.color} 38%, rgba(20,10,40,0.88) 120%)`,
                boxShadow: `0 0 26px ${b.glow}, inset -6px -10px 18px rgba(0,0,0,0.32)`,
              }}
            >
              <span className="balloon-shine" />
              <span className="balloon-knot" style={{ background: b.color }} />
            </div>
            <svg className="balloon-string" viewBox="0 0 20 70" fill="none">
              <path
                d="M10 0 C18 18, 2 35, 10 52 C14 60, 8 66, 10 70"
                stroke="rgba(255, 226, 140, 0.45)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}
