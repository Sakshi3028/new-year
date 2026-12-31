import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WISH_CARDS = [
  {
    icon: '🌟',
    title: 'Endless Happiness',
    text: 'May every sunrise in 2027 greet you with genuine smiles, warm laughter, and moments that light up your soul.',
    accent: 'gold',
  },
  {
    icon: '🏆',
    title: 'Boundless Success',
    text: 'May every goal you chase turn into a milestone, and every dream you dare to hold bloom brighter than ever.',
    accent: 'purple',
  },
  {
    icon: '💖',
    title: 'Deepest Love',
    text: 'May your days overflow with kindness, heartfelt connections, and people who cherish your presence.',
    accent: 'rose',
  },
  {
    icon: '✨',
    title: 'Golden Memories',
    text: 'May this year write unforgettable stories filled with magic, courage, adventure, and sweet surprises.',
    accent: 'blue',
  },
];

export default function WishesSection({ onLanternRelease }) {
  const [wishText, setWishText] = useState('');
  const [lanterns, setLanterns] = useState([]);
  const [sentNote, setSentNote] = useState('');

  const handleRelease = (e) => {
    e.preventDefault();
    const cleaned = wishText.trim();
    if (!cleaned) return;

    const id = Date.now() + Math.random();
    const newLantern = {
      id,
      text: cleaned,
      left: 16 + Math.random() * 68,
    };
    setLanterns((prev) => [...prev, newLantern]);
    setWishText('');
    setSentNote('Your wish is floating into the 2027 sky! ✨');
    onLanternRelease?.();

    window.setTimeout(() => {
      setLanterns((prev) => prev.filter((item) => item.id !== id));
    }, 8500);
    window.setTimeout(() => setSentNote(''), 4000);
  };

  return (
    <section id="wishes" className="wishes-section">
      {/* Floating Sky Lanterns */}
      <div className="lantern-sky" aria-hidden="true">
        <AnimatePresence>
          {lanterns.map((l) => (
            <motion.div
              key={l.id}
              className="sky-lantern"
              style={{ left: `${l.left}%` }}
              initial={{ opacity: 0, y: 0, scale: 0.7 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: -640,
                x: [0, 22, -16, 12],
                scale: [0.7, 1, 0.9, 0.65],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 8, ease: 'easeOut' }}
            >
              <div className="lantern-body">
                <span className="lantern-flame" />
              </div>
              <span className="lantern-tag">{l.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <motion.div
        className="wishes-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-eyebrow">✨ Blessings for the Year Ahead</span>
        <h2 className="section-title">A Golden Wish for Every Season</h2>
      </motion.div>

      <div className="wishes-grid">
        {WISH_CARDS.map((card, idx) => (
          <motion.article
            key={card.title}
            className={`wish-card wish-card--${card.accent}`}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{ delay: idx * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -10, scale: 1.03 }}
          >
            <div className="wish-card-icon">{card.icon}</div>
            <h3 className="wish-card-title">{card.title}</h3>
            <p className="wish-card-text">{card.text}</p>
          </motion.article>
        ))}
      </div>

      {/* Interactive Sky Lantern Wish Box */}
      <motion.div
        className="lantern-box"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55 }}
      >
        <h3 className="lantern-box-title">🏮 Release a 2027 Wish to the Sky</h3>
        <p className="lantern-box-sub">
          Write your dearest dream for 2027 and watch it rise as a glowing golden lantern.
        </p>
        <form className="lantern-form" onSubmit={handleRelease}>
          <input
            type="text"
            className="lantern-input"
            maxLength={60}
            value={wishText}
            onChange={(e) => setWishText(e.target.value)}
            placeholder="e.g., Health, joy, and magical adventures…"
            aria-label="Your 2027 wish"
          />
          <motion.button
            type="submit"
            className="lantern-submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Release Wish ✨
          </motion.button>
        </form>
        <AnimatePresence>
          {sentNote && (
            <motion.p
              className="lantern-confirmation"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {sentNote}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
