import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Counters: animam os `.stat-num.counter` quando entram na viewport (port do
// bloco "// Counters" do main.js original).
export default function Counters() {
  const location = useLocation();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.stat-num.counter')) as HTMLElement[];
    if (!els.length) return;

    const targets = els.map((el) => parseInt(el.getAttribute('data-target') || '0', 10));
    const rafs: number[] = [];

    function animate(el: HTMLElement, target: number) {
      const start = performance.now();
      const duration = 1600;
      function step(ts: number) {
        const p = Math.min((ts - start) / duration, 1);
        el.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * target));
        if (p < 1) rafs.push(requestAnimationFrame(step));
      }
      rafs.push(requestAnimationFrame(step));
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          obs.unobserve(el);
          const idx = els.indexOf(el);
          const target = idx >= 0 ? targets[idx] : parseInt(el.getAttribute('data-target') || '0', 10);
          animate(el, target);
        });
      }, { threshold: 0.6 });

      els.forEach((el) => obs.observe(el));

      return () => {
        obs.disconnect();
        rafs.forEach((id) => cancelAnimationFrame(id));
      };
    }

    els.forEach((el, i) => { el.textContent = String(targets[i]); });
  }, [location]);

  return null;
}
