import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Port do bloco "// Project filters" do main.js: botoes .filter-btn alternam
// a categoria ativa e mostram/ocultam .project-card conforme data-category.
export default function ProjectFiltersManager() {
  const location = useLocation();

  useEffect(() => {
    const filterBtns = Array.from(document.querySelectorAll('.filter-btn')) as HTMLElement[];
    const projectCards = Array.from(document.querySelectorAll('.project-card')) as HTMLElement[];
    if (!filterBtns.length) return;

    const cleanups: Array<() => void> = [];
    filterBtns.forEach((btn) => {
      const onClick = () => {
        const filter = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        projectCards.forEach((card) => {
          const cats = (card.getAttribute('data-category') || '').split(/\s+/);
          const show = filter === 'all' || (filter !== null && cats.indexOf(filter) !== -1);
          card.classList.toggle('hidden', !show);
        });
      };
      btn.addEventListener('click', onClick);
      cleanups.push(() => btn.removeEventListener('click', onClick));
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [location]);

  return null;
}
