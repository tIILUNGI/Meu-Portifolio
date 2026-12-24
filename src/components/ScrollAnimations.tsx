import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Port do bloco "// Scroll animations" do main.js: revela [data-anim] com
// IntersectionObserver (classe aos-animate + transitionDelay).
export default function ScrollAnimations() {
  const location = useLocation();

  useEffect(() => {
    const animEls = Array.from(document.querySelectorAll('[data-anim]')) as HTMLElement[];
    if ('IntersectionObserver' in window && animEls.length) {
      const animObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            el.style.transitionDelay = parseInt(el.getAttribute('data-delay') || '0', 10) + 'ms';
            el.classList.add('aos-animate');
            animObs.unobserve(el);
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
      );
      animEls.forEach((el) => animObs.observe(el));
      return () => animObs.disconnect();
    }
    animEls.forEach((el) => el.classList.add('aos-animate'));
  }, [location]);

  return null;
}
