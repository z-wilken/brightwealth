
"use client";

import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <video className="hero-video" autoPlay muted loop id="heroVideo">
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay"></div>
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        <h1>BrightWealth</h1>
        <p className="hero-subtitle">Carpe Diem Credula Postero</p>
        <div className="hashtags">
          <motion.span
            className="hashtag"
            whileHover={{ scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            #SeizeToday
          </motion.span>
          <motion.span
            className="hashtag"
            whileHover={{ scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            #GrowTomorrow
          </motion.span>
          <motion.span
            className="hashtag"
            whileHover={{ scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            #CarpeDiemCP
          </motion.span>
        </div>
        <motion.a
          href="#"
          className="hero-cta"
          onClick={() => openModal('join')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          Join the Journey
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Hero;

declare function openModal(type: string): void;
