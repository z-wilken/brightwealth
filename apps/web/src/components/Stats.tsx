"use client";

import { motion } from 'framer-motion';

const Stats = () => {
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
    <section className="stats">
      <div className="container">
        <h2 className="section-header">Our Growing Community</h2>
        <motion.div
          className="stats-grid fade-in"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.div className="stat-item" variants={itemVariants}>
            <span className="stat-number" id="visitorsCount">0</span>
            <span className="stat-label">Monthly Visitors</span>
          </motion.div>
          <motion.div className="stat-item" variants={itemVariants}>
            <span className="stat-number" id="storiesCount">0</span>
            <span className="stat-label">Stories Shared</span>
          </motion.div>
          <motion.div className="stat-item" variants={itemVariants}>
            <span className="stat-number" id="subscribersCount">0</span>
            <span className="stat-label">Newsletter Subscribers</span>
          </motion.div>
          <motion.div className="stat-item" variants={itemVariants}>
            <span className="stat-number" id="commentsCount">0</span>
            <span className="stat-label">Community Comments</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;