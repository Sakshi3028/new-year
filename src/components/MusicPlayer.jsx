import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MusicPlayer({
  isPlaying,
  track,
  volume,
  onToggle,
  onNextTrack,
  onVolumeChange,
  onUploadAudio,
  showAutoHint,
}) {
  const [showVolume, setShowVolume] = useState(false);
  const fileInputRef = useRef(null);

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onUploadAudio?.(file);
    e.target.value = '';
  };

  return (
    <motion.div
      className="music-dock-wrap"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.65 }}
    >
      <AnimatePresence>
        {showAutoHint && !isPlaying && (
          <motion.div
            className="music-hint-bubble"
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{
              opacity: { duration: 0.35 },
              y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            🎶 Tap Play for Happy New Year Music
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`music-dock ${isPlaying ? 'is-playing' : ''}`}>
        <button
          type="button"
          className="music-play-btn"
          onClick={onToggle}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? '❚❚' : '▶'}
        </button>

        <div
          className="music-meta"
          onClick={onToggle}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onToggle();
            }
          }}
        >
          <div className="music-title-row">
            {isPlaying ? (
              <span className="eq-bars eq-bars--dock" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
            ) : (
              <span className="music-note-icon" aria-hidden="true">♫</span>
            )}
            <span className="music-title">{track.title}</span>
          </div>
          <span className="music-subtitle">{track.subtitle}</span>
        </div>

        <button
          type="button"
          className="music-icon-btn"
          onClick={onNextTrack}
          aria-label="Next music track"
          title="Next built-in New Year track"
        >
          ⏭
        </button>

        <button
          type="button"
          className="music-icon-btn"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Upload your own MP3 song"
          title="Choose your own Happy New Year MP3"
        >
          📂
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          className="music-file-input"
          onChange={handleFilePick}
          aria-hidden="true"
          tabIndex={-1}
        />

        <button
          type="button"
          className="music-icon-btn"
          onClick={() => setShowVolume((v) => !v)}
          aria-label="Toggle volume slider"
          title="Volume"
        >
          {volume <= 0.01 ? '🔇' : volume < 0.5 ? '🔉' : '🔊'}
        </button>
      </div>

      <AnimatePresence>
        {showVolume && (
          <motion.div
            className="music-volume-pop"
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.2 }}
          >
            <span className="music-vol-label">Volume</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className="music-vol-slider"
              aria-label="Music volume"
            />
            <span className="music-vol-pct">{Math.round(volume * 100)}%</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
