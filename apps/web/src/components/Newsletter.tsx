
"use client";

import { useState } from 'react';
import toast from 'react-hot-toast';
import { newsletterSchema } from '@/lib/schemas';
import { z } from 'zod';
import { motion } from 'framer-motion';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  const subscribeNewsletter = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      newsletterSchema.parse({ email });
      setError(null);

      const response = await fetch('/api/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        toast.success('Welcome to the BrightWealth community! Check your email for confirmation.');
        setEmail('');
      } else {
        toast.error('Something went wrong. Please try again.');
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        setError(error.errors[0].message);
      }
    }
  };

  return (
    <section className="newsletter" id="community">
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <h2>Join Our Monthly Inspiration</h2>
        <p>Get growth tips, South African market insights, and curated content delivered to your inbox</p>
        <form className="newsletter-form" onSubmit={subscribeNewsletter}>
          <input type="email" className="newsletter-input" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <button type="submit" className="newsletter-submit">Subscribe</button>
        </form>
        {error && <p className="error-message">{error}</p>}
      </motion.div>
    </section>
  );
};

export default Newsletter;
