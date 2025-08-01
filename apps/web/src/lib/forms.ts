"use client";

import { animateCounter } from './animations';
import { closeModal } from './modals';
import toast from 'react-hot-toast';

// Form submissions
export function joinCommunity(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = event.target as HTMLFormElement;
  
  setTimeout(() => {
    toast.success('Welcome to the BrightWealth community!');
    
    const currentCount = parseInt(document.getElementById('subscribersCount')?.textContent?.replace(/,/g, '') || '0');
    animateCounter('subscribersCount', currentCount + 1, 500);
    
    setTimeout(() => {
      form.reset();
      closeModal('join');
    }, 2000);
  }, 1000);
}

export function submitStory(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = event.target as HTMLFormElement;
  
  setTimeout(() => {
    toast.success('Thank you for sharing! We\'ll review your story and get back to you soon.');
    
    const currentCount = parseInt(document.getElementById('storiesCount')?.textContent?.replace(/,/g, '') || '0');
    animateCounter('storiesCount', currentCount + 1, 500);
    
    setTimeout(() => {
      form.reset();
      closeModal('story');
    }, 2000);
  }, 1000);
}

export function subscribeNewsletter(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = event.target as HTMLFormElement;
  
  setTimeout(() => {
    toast.success('Welcome to the BrightWealth community! Check your email for confirmation.');
    form.reset();
    
    const currentCount = parseInt(document.getElementById('subscribersCount')?.textContent?.replace(/,/g, '') || '0');
    animateCounter('subscribersCount', currentCount + 1, 500);
  }, 1000);
}