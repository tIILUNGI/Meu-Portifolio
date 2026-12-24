import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Port do bloco "// Navbar + scrollspy" do main.js:
// - classe navbar-scrolled / backTop.active ao rolar
// - scroll-spy dos links #navList a.scroll com href "#..."
// - toggle do menu mobile (#navToggle) e fecho em links/Escape
// - links internos "#..." fazem scroll suave; restantes navegam normalmente
// - backTop faz scroll suave para o topo
export default function NavbarManager() {
  const location = useLocation();

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const navbar = document.querySelector('#navbar') as HTMLElement | null;
    const backTop = document.querySelector('#backTop') as HTMLElement | null;
    const navToggle = document.querySelector('#navToggle') as HTMLElement | null;
    const links = Array.from(document.querySelectorAll('#navList a')) as HTMLAnchorElement[];
    const scrollLinks = (Array.from(document.querySelectorAll('#navList a.scroll')) as HTMLAnchorElement[])
      .map((link) => {
        const hash = link.getAttribute('href');
        if (hash && hash.charAt(0) === '#') {
          return { link, section: document.querySelector(hash) as HTMLElement | null };
        }
        return null;
      })
      .filter(Boolean) as Array<{ link: HTMLAnchorElement; section: HTMLElement | null }>;

    function onScroll() {
      const st = window.pageYOffset || document.documentElement.scrollTop;
      if (navbar) navbar.classList.toggle('navbar-scrolled', st > 100);
      if (backTop) backTop.classList.toggle('active', st > 100);
      if (!scrollLinks.length) return;
      const pos = st + 200;
      scrollLinks.forEach((item) => {
        if (!item.section) return;
        const top = item.section.offsetTop;
        const h = item.section.offsetHeight;
        item.link.classList.toggle('active', pos >= top && pos < top + h);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', onScroll));
    window.addEventListener('load', onScroll);
    cleanups.push(() => window.removeEventListener('load', onScroll));
    onScroll();

    // Scrolling para o hash ao carregar (ex.: formacao.html#stack)
    if (location.hash) {
      const hash = location.hash;
      requestAnimationFrame(() => {
        try {
          const target = document.querySelector(hash) as HTMLElement | null;
          if (target) window.scrollTo({ top: target.offsetTop - 70 });
        } catch {
          /* selector invalido: ignora */
        }
      });
    }

    function closeNav() {
      document.body.classList.remove('nav-open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    }

    if (navToggle) {
      const onToggle = () => {
        const open = document.body.classList.toggle('nav-open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      navToggle.addEventListener('click', onToggle);
      cleanups.push(() => navToggle.removeEventListener('click', onToggle));
    }

    links.forEach((link) => {
      const onClick = (e: MouseEvent) => {
        const hash = link.getAttribute('href');
        if (hash && hash.charAt(0) === '#') {
          const target = document.querySelector(hash) as HTMLElement | null;
          if (target) {
            e.preventDefault();
            closeNav();
            window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
            history.pushState(null, '', hash);
          }
        } else {
          closeNav();
        }
      };
      link.addEventListener('click', onClick);
      cleanups.push(() => link.removeEventListener('click', onClick));
    });

    if (backTop) {
      const onBackTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
      backTop.addEventListener('click', onBackTop);
      cleanups.push(() => backTop.removeEventListener('click', onBackTop));
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') closeNav();
    }
    document.addEventListener('keydown', onKeyDown);
    cleanups.push(() => document.removeEventListener('keydown', onKeyDown));

    // Ano no footer
    const yearEl = document.querySelector('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [location]);

  return null;
}
