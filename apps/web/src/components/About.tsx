
"use client";

import { motion } from 'framer-motion';

interface AboutProps {
  openModal: (type: string) => void;
}

const About = ({ openModal }: AboutProps) => {
  return (
    <section className="about" id="about">
      <div className="container">
        <motion.div
          className="about-content fade-in"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <div className="about-text">
            <h2>Seize Today, Trust Tomorrow</h2>
            <p>BrightWealth is more than a platform—it's a movement. We empower South Africans and global citizens to take charge of their financial futures through authentic stories, practical wisdom, and a supportive community.</p>
            <p>From Cape Town's vibrant energy to the Karoo's peaceful wisdom, we celebrate the journey of growth. Whether you're a student budgeting for university, a professional pivoting careers, or planning for retirement, you belong here.</p>
            <p>Our community believes in the power of authentic connections, financial literacy, and personal development. Together, we're building a future where everyone can thrive.</p>
            <a href="#" className="cta-button" onClick={() => openModal('story')}>
              Share Your Story
            </a>
          </div>
          <div className="about-image">
            <span>South African Heritage Meets Global Vision</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
