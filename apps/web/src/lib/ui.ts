"use client";

// Navigation scroll effect
export function handleScroll() {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
}

// Mobile menu toggle
export function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  mobileMenu?.classList.toggle('active');
}

// Video controls
export function togglePlay() {
  const video = document.getElementById('heroVideo') as HTMLVideoElement;
  const btn = document.getElementById('playBtn');
  if (video?.paused) {
    video.play();
    if (btn) btn.textContent = '⏸️';
  } else {
    video?.pause();
    if (btn) btn.textContent = '▶️';
  }
}

export function toggleMute() {
  const video = document.getElementById('heroVideo') as HTMLVideoElement;
  const btn = document.getElementById('muteBtn');
  if (video) video.muted = !video.muted;
  if (btn) btn.textContent = video.muted ? '' : '';
}

// Smooth scrolling for navigation links
export function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId && targetId !== '#' && targetId !== '') {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Initialize page
export function initializePage() {
    // Set initial video state
    const video = document.getElementById('heroVideo') as HTMLVideoElement;
    if (video) {
        video.volume = 0.3;
    }

    // Add loading states and error handling
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.style.background = 'linear-gradient(45deg, var(--navy), var(--soft-green))';
            this.style.display = 'flex';
            this.style.alignItems = 'center';
            this.style.justifyContent = 'center';
            this.style.color = 'white';
            (this as HTMLElement).innerHTML = 'Image Loading...';
        });
    });
}