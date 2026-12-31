import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CelebrationModal({ isOpen, onClose, onCelebrateAgain }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="celebration-modal-title"
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, scale: 0.65, y: 40, rotateX: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.82, y: 24 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-glow-ring" aria-hidden="true" />
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close celebration message"
            >
              ✕
            </button>

            <motion.div
              className="modal-icon"
              animate={{ rotate: [-8, 8, -8], scale: [1, 1.15, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              🥂✨🎊
            </motion.div>

            <h2 id="celebration-modal-title" className="modal-title">
              Cheers to 2027!
            </h2>

            <p className="modal-wish">
              &ldquo;Wishing You 365 Days of Happiness, 52 Weeks of Success and
              12 Months of Love!&rdquo;
            </p>

            <div className="modal-signature">
              — With Love, Sakshi ❤️
            </div>

            <div className="modal-stats">
              <div className="modal-stat">
                <strong>365</strong>
                <span>Days of Joy</span>
              </div>
              <div className="modal-stat">
                <strong>52</strong>
                <span>Weeks of Wins</span>
              </div>
              <div className="modal-stat">
                <strong>12</strong>
                <span>Months of Love</span>
              </div>
            </div>

            <div className="modal-actions">
              <motion.button
                type="button"
                className="celebrate-btn celebrate-btn--compact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={onCelebrateAgain}
              >
                <span className="celebrate-btn-shine" aria-hidden="true" />
                <span className="celebrate-btn-label">More Fireworks 🎆</span>
              </motion.button>
              <button type="button" className="modal-secondary-btn" onClick={onClose}>
                Back to Magic
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
