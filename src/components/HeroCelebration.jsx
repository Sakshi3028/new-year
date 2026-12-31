import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const HEADING_TEXT = 'HAPPY NEW YEAR';
const YEAR_DIGITS = ['2', '0', '2', '7'];
const TARGET_TIME = new Date('2027-01-01T00:00:00').getTime();

function getTimeRemaining() {
  const now = Date.now();
  const diff = TARGET_TIME - now;
  if (diff <= 0) {
    const elapsed = Math.abs(diff);
    return {
      isCelebrationTime: true,
      days: Math.floor(elapsed / (1000 * 60 * 60 * 24)),
      hours: Math.floor((elapsed / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((elapsed / (1000 * 60)) % 60),
      seconds: Math.floor((elapsed / 1000) % 60),
    };
  }
  return {
    isCelebrationTime: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n) => String(n).padStart(2, '0');

export default function HeroCelebration({ mouseOffset, onCelebrate }) {
  const [countdown, setCountdown] = useState(() => getTimeRemaining());

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getTimeRemaining()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const tiltX = (mouseOffset?.y || 0) * -9;
  const tiltY = (mouseOffset?.x || 0) * 11;

  return (
    <section className="hero-section" aria-label="New Year 2027 Celebration">
      <motion.div
        className="hero-glass-card"
        initial={{ opacity: 0, scale: 0.86, y: 36 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        style={{
          transform: `perspective(1200px) rotateX(${tiltX * 0.35}deg) rotateY(${tiltY * 0.35}deg)`,
        }}
      >
        {/* Animated golden border sheen */}
        <div className="card-border-glow" aria-hidden="true" />
        {/* Floating corner star sparkles */}
        <span className="corner-sparkle corner-sparkle--tl" aria-hidden="true">✦</span>
        <span className="corner-sparkle corner-sparkle--tr" aria-hidden="true">✦</span>
        <span className="corner-sparkle corner-sparkle--bl" aria-hidden="true">✧</span>
        <span className="corner-sparkle corner-sparkle--br" aria-hidden="true">✧</span>

        {/* Small glowing midnight badge */}
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
        >
          <span className="hero-badge-dot" />
          Midnight Celebration • Welcome 2027
        </motion.div>

        {/* Per-letter animated heading: 🎆 HAPPY NEW YEAR 🎆 */}
        <motion.h1 className="hero-heading" aria-label="HAPPY NEW YEAR">
          <motion.span
            className="hero-emoji"
            animate={{ rotate: [-12, 12, -12], scale: [1, 1.18, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            🎆
          </motion.span>

          <span className="hero-letters">
            {HEADING_TEXT.split('').map((char, index) => (
              <motion.span
                key={`${char}-${index}`}
                className={char === ' ' ? 'hero-space' : 'hero-letter'}
                initial={{ opacity: 0, y: 42, scale: 0.4, rotateZ: -12 }}
                animate={{
                  opacity: 1,
                  y: [0, -7, 0],
                  scale: 1,
                  rotateZ: 0,
                }}
                transition={{
                  opacity: { delay: 0.15 + index * 0.055, duration: 0.55 },
                  scale: { delay: 0.15 + index * 0.055, duration: 0.6, type: 'spring', stiffness: 220 },
                  rotateZ: { delay: 0.15 + index * 0.055, duration: 0.6 },
                  y: {
                    delay: 1.0 + index * 0.1,
                    duration: 3.1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
                whileHover={{
                  scale: 1.32,
                  y: -14,
                  color: '#fff9d6',
                  transition: { type: 'spring', stiffness: 360, damping: 14 },
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </span>

          <motion.span
            className="hero-emoji"
            animate={{ rotate: [12, -12, 12], scale: [1, 1.18, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            aria-hidden="true"
          >
            🎆
          </motion.span>
        </motion.h1>

        {/* Huge 3D rotating golden 2027 */}
        <motion.div
          className="year-3d-stage"
          initial={{ opacity: 0, scale: 0.55, rotateY: -45 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ delay: 0.55, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          }}
        >
          <div className="year-halo" aria-hidden="true" />
          <div className="year-orbit-ring" aria-hidden="true" />

          <div className="year-3d-spinner">
            {YEAR_DIGITS.map((digit, idx) => (
              <motion.span
                key={idx}
                className="year-digit"
                data-digit={digit}
                animate={{
                  y: [0, -10, 0],
                  rotateY: [-10, 10, -10],
                }}
                transition={{
                  duration: 4.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.28,
                }}
                whileHover={{
                  scale: 1.14,
                  rotateY: 18,
                  transition: { type: 'spring', stiffness: 260, damping: 14 },
                }}
              >
                {digit}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Love signature right beneath 2027 */}
        <motion.div
          className="hero-from-sakshi"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: [0, -4, 0] }}
          transition={{
            opacity: { delay: 1.0, duration: 0.8 },
            y: { delay: 1.6, duration: 3.8, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <span className="pulse-heart" aria-hidden="true">❤️</span>
          <span className="sakshi-script">With Love, From Sakshi</span>
          <span className="pulse-heart" aria-hidden="true">❤️</span>
        </motion.div>

        {/* Heartfelt message */}
        <motion.p
          className="hero-message"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          May this New Year bring endless happiness, success, love and beautiful
          memories into your life.
        </motion.p>

        {/* Interactive Celebrate CTA Button */}
        <motion.div
          className="hero-cta-wrap"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.38, duration: 0.7, type: 'spring', stiffness: 200 }}
        >
          <motion.button
            type="button"
            className="celebrate-btn"
            onClick={onCelebrate}
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 0 28px rgba(255, 215, 0, 0.45), 0 0 56px rgba(168, 85, 247, 0.25)',
                '0 0 44px rgba(255, 215, 0, 0.8), 0 0 82px rgba(244, 114, 182, 0.45)',
                '0 0 28px rgba(255, 215, 0, 0.45), 0 0 56px rgba(168, 85, 247, 0.25)',
              ],
            }}
            transition={{
              boxShadow: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <span className="celebrate-btn-shine" aria-hidden="true" />
            <span className="celebrate-btn-label">🎊 CLICK TO CELEBRATE 🎊</span>
          </motion.button>
        </motion.div>

        {/* Live countdown / celebration clock */}
        <motion.div
          className="countdown-strip"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, duration: 0.8 }}
        >
          <span className="countdown-label">
            {countdown.isCelebrationTime ? '✨ Celebrating 2027 For' : '⏳ Countdown to Midnight 2027'}
          </span>
          <div className="countdown-grid">
            {[
              { val: pad(countdown.days), unit: 'Days' },
              { val: pad(countdown.hours), unit: 'Hours' },
              { val: pad(countdown.minutes), unit: 'Mins' },
              { val: pad(countdown.seconds), unit: 'Secs' },
            ].map((item) => (
              <div key={item.unit} className="countdown-pill">
                <span className="countdown-val">{item.val}</span>
                <span className="countdown-unit">{item.unit}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Subtle scroll indicator */}
      <motion.a
        href="#wishes"
        className="scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 2.0, duration: 0.8 },
          y: { duration: 2.1, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <span>Scroll for Wishes &amp; Sky Lanterns</span>
        <span aria-hidden="true">↓</span>
      </motion.a>
    </section>
  );
}
