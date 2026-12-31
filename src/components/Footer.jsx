import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="site-footer">
      <motion.div
        className="footer-inner"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="footer-divider" aria-hidden="true" />
        <p className="footer-line">
          Made with <span className="footer-heart">❤️</span> and lots of happiness
        </p>
        <p className="footer-author">— Sakshi</p>
      </motion.div>
    </footer>
  );
}
