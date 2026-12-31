import React from 'react';
import { motion } from 'framer-motion';

export default function TopControls({ isPlaying, onToggleMusic, onReplayIntro }) {
  return (
    <motion.header
      className="top-controls"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.7 }}
    >
      <div className="top-hint">
        <span className="top-hint-dot" />
        <span className="top-hint-text">Click sky for fireworks</span>
      </div>

      <div className="top-actions">
        <button
          type="button"
          className="control-pill"
          onClick={onReplayIntro}
          title="Replay Midnight Countdown Intro"
        >
          ↺ Replay Intro
        </button>

        <button
          type="button"
          className={`control-pill control-pill--music ${isPlaying ? 'is-playing' : ''}`}
          onClick={onToggleMusic}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause celebration music' : 'Play celebration music'}
        >
          {isPlaying ? (
            <span className="eq-bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          ) : (
            <span aria-hidden="true">🔇</span>
          )}
          <span>{isPlaying ? 'Music On' : 'Play Music'}</span>
        </button>
      </div>
    </motion.header>
  );
}
