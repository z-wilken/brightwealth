
"use client";

import { useStore } from '../store';
import { joinCommunity, submitStory } from '@/lib/forms';
import { closeModal } from '@/lib/modals';
import { joinCommunitySchema, shareStorySchema } from '@/lib/schemas';
import { z } from 'zod';
import { useState } from 'react';

const Modal = () => {
  const { login } = useStore();
  const [errors, setErrors] = useState<z.ZodError | null>(null);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    login();
    closeModal('login');
  };

  const handleJoinCommunity = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      joinCommunitySchema.parse(data);
      setErrors(null);
      joinCommunity(e);
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors(error);
      }
    }
  };

  const handleShareStory = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      shareStorySchema.parse(data);
      setErrors(null);
      submitStory(e);
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors(error);
      }
    }
  };

  return (
    <>
      {/* Login Modal */}
      <div className="modal" id="loginModal">
        <div className="modal-content">
          <button className="modal-close" onClick={() => closeModal('login')}>&times;</button>
          <h3>Login to BrightWealth</h3>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="loginEmail">Email Address</label>
              <input type="email" id="loginEmail" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="loginPassword">Password</label>
              <input type="password" id="loginPassword" name="password" required />
            </div>
            <button type="submit" className="cta-button" style={{ width: '100%', marginTop: '20px' }}>
              Login
            </button>
          </form>
        </div>
      </div>

      {/* Join Community Modal */}
      <div className="modal" id="joinModal">
        <div className="modal-content">
          <button className="modal-close" onClick={() => closeModal('join')}>&times;</button>
          <h3>Join BrightWealth Community</h3>
          <p style={{ marginBottom: '30px' }}>Start your journey of growth, connection, and financial wisdom</p>
          <form onSubmit={handleJoinCommunity}>
            <div className="form-group">
              <label htmlFor="joinName">Full Name</label>
              <input type="text" id="joinName" name="name" required />
              {errors?.errors.find((err) => err.path[0] === 'name') && (
                <p className="error-message">{errors.errors.find((err) => err.path[0] === 'name')?.message}</p>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="joinEmail">Email Address</label>
              <input type="email" id="joinEmail" name="email" required />
              {errors?.errors.find((err) => err.path[0] === 'email') && (
                <p className="error-message">{errors.errors.find((err) => err.path[0] === 'email')?.message}</p>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="joinGoals">What are you hoping to achieve? (Optional)</label>
              <textarea id="joinGoals" name="goals" placeholder="e.g., Build an emergency fund, Start investing, Career change..."></textarea>
            </div>
            <button type="submit" className="cta-button" style={{ width: '100%', marginTop: '20px' }}>
              Join the Community
            </button>
          </form>
        </div>
      </div>

      {/* Share Story Modal */}
      <div className="modal" id="storyModal">
        <div className="modal-content">
          <button className="modal-close" onClick={() => closeModal('story')}>&times;</button>
          <h3>Share Your Story</h3>
          <p style={{ marginBottom: '30px' }}>Inspire others with your journey of growth and transformation</p>
          <form onSubmit={handleShareStory}>
            <div className="form-group">
              <label htmlFor="storyName">Your Name</label>
              <input type="text" id="storyName" name="name" required />
              {errors?.errors.find((err) => err.path[0] === 'name') && (
                <p className="error-message">{errors.errors.find((err) => err.path[0] === 'name')?.message}</p>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="storyEmail">Email Address</label>
              <input type="email" id="storyEmail" name="email" required />
              {errors?.errors.find((err) => err.path[0] === 'email') && (
                <p className="error-message">{errors.errors.find((err) => err.path[0] === 'email')?.message}</p>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="storyTitle">Story Title</label>
              <input type="text" id="storyTitle" name="title" placeholder="e.g., How I Saved My First R10,000" required />
              {errors?.errors.find((err) => err.path[0] === 'title') && (
                <p className="error-message">{errors.errors.find((err) => err.path[0] === 'title')?.message}</p>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="storyCategory">Category</label>
              <select id="storyCategory" name="category" required style={{ width: '100%', padding: '15px', border: '2px solid #e0e0e0', borderRadius: '10px', fontSize: '16px' }}>
                <option value="">Select a category</option>
                <option value="finance">Finance & Money</option>
                <option value="growth">Personal Growth</option>
                <option value="career">Career & Business</option>
                <option value="mindset">Mindset & Wellness</option>
                <option value="community">Community & Connection</option>
              </select>
              {errors?.errors.find((err) => err.path[0] === 'category') && (
                <p className="error-message">{errors.errors.find((err) => err.path[0] === 'category')?.message}</p>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="storyContent">Your Story</label>
              <textarea id="storyContent" name="content" placeholder="Share your journey, challenges, breakthroughs, and lessons learned..." required style={{ height: '200px' }}></textarea>
              {errors?.errors.find((err) => err.path[0] === 'content') && (
                <p className="error-message">{errors.errors.find((err) => err.path[0] === 'content')?.message}</p>
              )}
            </div>
            <button type="submit" className="cta-button" style={{ width: '100%', marginTop: '20px' }}>
              Submit Story
            </button>
          </form>
        </div>
      </div>

      {/* Story Detail Modal */}
      <div className="modal" id="storyDetailModal">
        <div className="modal-content" style={{ maxWidth: '800px' }}>
          <button className="modal-close" onClick={() => closeModal('storyDetail')}>&times;</button>
          <div id="storyDetailContent">
            {/* Story content will be loaded here */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Modal;
