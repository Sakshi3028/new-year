import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STEPS = [
  { label: '3', sub: 'Midnight is calling…' },
  { label: '2', sub: 'Gather every dream…' },
  { label: '1', sub: 'Light up the sky…' },
  { label: '2027', sub: '✨ HAPPY NEW YEAR ✨' },
];

export default function OpeningIntro({ onTriggerFireworks, onComplete, onStartWithMusic }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [exiting, setExiting] = useState(false);
  const finishedRef = useRef(false);
  const timersRef = useRef([]);

  const finishIntro = (delay = 450) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    setExiting(true);
    window.setTimeout(() => onComplete?.(), delay);
  };

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStepIdx(1), 950),
      window.setTimeout(() => setStepIdx(2), 1900),
      window.setTimeout(() => {
        setStepIdx(3);
        onTriggerFireworks?.();
      }, 2850),
      window.setTimeout(() => {
        finishIntro(650);
      }, 4100),
    ];
    timersRef.current = timers;

    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, [onComplete, onTriggerFireworks]);

  const current = STEPS[stepIdx];
  const progress = ((stepIdx + 1) / STEPS.length) * 100;
  const ringCircumference = 2 * Math.PI * 116;

  return (
    <motion.div
      className="intro-overlay"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.08 : 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Swirling midnight aura */}
      <div className="intro-aura" />

      {/* Expanding golden shockwave on final reveal */}
      {stepIdx === 3 && (
        <motion.div
          className="intro-shockwave"
          initial={{ scale: 0.2, opacity: 0.95 }}
          animate={{ scale: 4.2, opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      )}

      <div className="intro-stage">
        {/* Golden circular progress ring */}
        <svg className="intro-ring" viewBox="0 0 260 260">
          <defs>
            <linearGradient id="introGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff7c2" />
              <stop offset="45%" stopColor="#ffd700" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <circle
            cx="130"
            cy="130"
            r="116"
            stroke="rgba(255, 215, 0, 0.14)"
            strokeWidth="3"
            fill="none"
          />
          <motion.circle
            cx="130"
            cy="130"
            r="116"
            stroke="url(#introGoldGrad)"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={ringCircumference}
            animate={{ strokeDashoffset: ringCircumference * (1 - progress / 100) }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            transform="rotate(-90 130 130)"
          />
        </svg>

        {/* Orbiting golden sparkdots */}
        <div className="intro-orbit">
          <span className="intro-orbit-dot" />
          <span className="intro-orbit-dot intro-orbit-dot--2" />
        </div>

        {/* Countdown number */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.label}
            className={`intro-number ${stepIdx === 3 ? 'intro-number--year' : ''}`}
            initial={{ scale: 0.35, opacity: 0, rotateX: 35, filter: 'blur(12px)' }}
            animate={{ scale: 1, opacity: 1, rotateX: 0, filter: 'blur(0px)' }}
            exit={{ scale: 1.85, opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            {current.label}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={current.sub}
          className="intro-subtitle"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4 }}
        >
          {current.sub}
        </motion.p>
      </AnimatePresence>

      <div className="intro-actions">
        <button
          type="button"
          className="intro-pill intro-pill--gold"
          onClick={() => {
            onStartWithMusic?.();
            onTriggerFireworks?.();
            finishIntro(480);
          }}
        >
          Enter with Music 🎵
        </button>
        <button
          type="button"
          className="intro-pill"
          onClick={() => {
            onTriggerFireworks?.();
            finishIntro(420);
          }}
        >
          Skip Intro →
        </button>
      </div>
    </motion.div>
  );
}
