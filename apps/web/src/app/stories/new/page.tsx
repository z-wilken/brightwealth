
"use client";

import { useState } from 'react';
import toast from 'react-hot-toast';

const NewStoryPage = () => {
  const [story, setStory] = useState({
    title: '',
    category: '',
    content: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setStory({ ...story, [name]: value });
  };

  const handleContentChange = (value: any) => {
    setStory({ ...story, content: value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real application, you would handle the story submission logic here
    console.log(story);
    toast.success('Thank you for sharing!');
  };

  return (
    <div className="container" style={{ paddingTop: '120px' }}>
      <h1 className="section-header">Share Your Story</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Story Title</label>
          <input type="text" id="title" name="title" value={story.title} onChange={handleInputChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={story.category} onChange={handleInputChange} required>
            <option value="">Select a category</option>
            <option value="finance">Finance & Money</option>
            <option value="growth">Personal Growth</option>
            <option value="career">Career & Business</option>
            <option value="mindset">Mindset & Wellness</option>
            <option value="community">Community & Connection</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="content">Your Story</label>
          <textarea id="content" name="content" value={story.content} onChange={handleContentChange} required style={{ height: '200px' }}></textarea>
        </div>
        <button type="submit" className="cta-button">
          Submit Story
        </button>
      </form>
    </div>
  );
};

export default NewStoryPage;
