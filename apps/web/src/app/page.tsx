"use client";

import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Stories from '@/components/Stories';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import Modal from '@/components/Modal';
import { initializeObserver } from '@/lib/animations';
import { openModal, closeModal, initializeModalEventListeners } from '@/lib/modals';
import { joinCommunity, submitStory, subscribeNewsletter } from '@/lib/forms';
import { handleScroll, toggleMobileMenu, togglePlay, toggleMute, initializeSmoothScroll, initializePage } from '@/lib/ui';
import { useStore } from '@/store';

export default function Home() {
  const { login } = useStore();

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    initializeObserver();
    initializeModalEventListeners();
    initializeSmoothScroll();
    initializePage();

    // Make functions available globally
    (window as any).toggleMobileMenu = toggleMobileMenu;
    (window as any).togglePlay = togglePlay;
    (window as any).toggleMute = toggleMute;
    (window as any).joinCommunity = joinCommunity;
    (window as any).submitStory = submitStory;
    (window as any).subscribeNewsletter = subscribeNewsletter;
    (window as any).login = login;

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [login]);

  return (
    <>
      <Navigation openModal={openModal} />
      <main>
        <Hero />
        <Stats />
        <About openModal={openModal} />
        <Stories openModal={openModal} />
        <Newsletter />
      </main>
      <Footer />
      <Modal />
    </>
  );
}