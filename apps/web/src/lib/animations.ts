
"use client";

// Animate counters
export function animateCounter(elementId: string, targetValue: number, duration = 2000) {
  const element = document.getElementById(elementId);
  if (!element) return;
  const startTime = performance.now();
  const startValue = 0;

  function updateCounter(currentTime: number) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const currentValue = Math.floor(startValue + (targetValue - startValue) * progress);
    element.textContent = currentValue.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }

  requestAnimationFrame(updateCounter);
}

// Intersection Observer for animations
export function initializeObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                if (entry.target.classList.contains('stats-grid')) {
                    animateCounter('visitorsCount', 1247);
                    animateCounter('storiesCount', 23);
                    animateCounter('subscribersCount', 89);
                    animateCounter('commentsCount', 156);
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}
