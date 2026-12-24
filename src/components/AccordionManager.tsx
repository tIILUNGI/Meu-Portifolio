import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Port do bloco "// Accordion (buttons)" do main.js original:
// - clicar num .toggle dentro de [data-group] fecha os outros e abre/fecha o clicado
// - usa maxHeight (transicao CSS) em vez de display
// - sincroniza aria-expanded dos toggles

export default function AccordionManager() {
  const location = useLocation();

  useEffect(() => {
    const cleanups: Array<() => void> = [];

    document.querySelectorAll('[data-group]').forEach((group) => {
      group.querySelectorAll('button.toggle, a.toggle').forEach((t) => {
        function onClick(e: Event) {
          e.preventDefault();
          const body = t.parentElement ? (t.parentElement.querySelector('.acc-body') as HTMLElement | null) : null;
          const wasOpen = t.classList.contains('open');

          group.querySelectorAll('button.toggle, a.toggle').forEach((other) => {
            other.classList.remove('open');
            other.classList.add('collapsed');
            other.setAttribute('aria-expanded', 'false');
            const ob = other.parentElement
              ? (other.parentElement.querySelector('.acc-body') as HTMLElement | null)
              : null;
            if (ob) ob.style.maxHeight = '';
          });

          if (!wasOpen && body) {
            t.classList.add('open');
            t.classList.remove('collapsed');
            t.setAttribute('aria-expanded', 'true');
            body.style.maxHeight = body.scrollHeight + 'px';
          }
        }

        t.addEventListener('click', onClick);
        cleanups.push(() => t.removeEventListener('click', onClick));
      });
    });

    // Estado inicial: toggles abertos ganham maxHeight; colapsados ficam aria-expanded=false
    document.querySelectorAll('.faq-list .toggle.open').forEach((t) => {
      const body = t.parentElement
        ? (t.parentElement.querySelector('.acc-body') as HTMLElement | null)
        : null;
      if (body) body.style.maxHeight = body.scrollHeight + 'px';
      t.setAttribute('aria-expanded', 'true');
    });
    document.querySelectorAll('.faq-list .toggle.collapsed').forEach((t) => {
      t.setAttribute('aria-expanded', 'false');
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [location]);

  return null;
}
