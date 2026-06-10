import { useEffect, useRef } from 'react';

// Attach scroll reveal to any element
export function useScrollReveal(selector = '.reveal') {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll(selector);
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [selector]);
}

export default function ScrollRevealInit() {
  useScrollReveal();
  return null;
}
