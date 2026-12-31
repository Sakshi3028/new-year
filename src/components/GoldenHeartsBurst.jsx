import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GoldenHeartsBurst({ bursts }) {
  return (
    <div className="hearts-burst-layer" aria-hidden="true">
      <AnimatePresence>
        {bursts.map((heart) => (
          <motion.div
            key={heart.id}
            className="floating-golden-heart"
            style={{ left: `${heart.left}%`, bottom: `${heart.bottom}%` }}
            initial={{ opacity: 0, scale: 0.2, y: 0, x: 0, rotate: heart.rotateStart }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.3, heart.scale, heart.scale * 1.15, heart.scale * 0.6],
              y: -heart.rise,
              x: heart.drift,
              rotate: heart.rotateEnd,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <defs>
                <linearGradient id={`hg-${heart.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fff7cc" />
                  <stop offset="45%" stopColor="#ffd700" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill={`url(#hg-${heart.id})`}
                filter="drop-shadow(0 0 8px rgba(255,215,0,0.85))"
              />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
