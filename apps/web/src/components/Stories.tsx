"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

interface StoriesProps {
  openModal: (type: string) => void;
}

const Stories = ({ openModal }: StoriesProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section className="stories" id="stories">
      <div className="container">
        <motion.div
          className="section-header fade-in"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <h2>Stories That Inspire</h2>
          <p>Real experiences from our community members who are seizing today and building tomorrow</p>
        </motion.div>
        <motion.div
          className="stories-grid fade-in"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.div className="story-card" variants={itemVariants} onClick={() => openStory('story1')}>
            <div className="story-image">Financial Growth Story</div>
            <div className="story-content">
              <span className="story-category">Finance</span>
              <h3 className="story-title">From R500 to R50,000: A Student's Savings Journey</h3>
              <p className="story-excerpt">How Sarah, a 20-year-old UCT student, transformed her financial habits and built an emergency fund while studying...</p>
              <div className="story-meta">
                <span>By Sarah M.</span>
                <span>5 min read</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="story-card" variants={itemVariants} onClick={() => openStory('story2')}>
            <div className="story-image">Career Pivot Story</div>
            <div className="story-content">
              <span className="story-category">Growth</span>
              <h3 className="story-title">Corporate to Creative: My Mid-Career Switch</h3>
              <p className="story-excerpt">Chris shares how he left his banking job in Johannesburg to pursue graphic design, and the financial planning that made it possible...</p>
              <div className="story-meta">
                <span>By Chris K.</span>
                <span>7 min read</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="story-card" variants={itemVariants} onClick={() => openStory('story3')}>
            <div className="story-image">Mindfulness & Money</div>
            <div className="story-content">
              <span className="story-category">Mindset</span>
              <h3 className="story-title">Meditation and Money: Finding Balance</h3>
              <p className="story-excerpt">Raj's journey from financial stress to peaceful prosperity through mindfulness practices and intentional spending...</p>
              <div className="story-meta">
                <span>By Raj P.</span>
                <span>6 min read</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
        <div className="text-center" style={{ marginTop: '60px' }}>
          <a href="#" className="cta-button" onClick={() => openModal('story')} data-cy="share-story-button">
            Share Your Story
          </a>
        </div>
      </div>
    </section>
  );
};

export default Stories;

declare function openStory(storyId: string): void;