import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Replicates the modal behaviour from the original js/main.js:
// - buttons with [data-modal-target] open the modal with the given id
// - clicking [data-modal-close] or pressing Escape closes all open modals
// - Tab/Shift+Tab cycles focus inside the open modal (focus trap)
// - returns focus to the previously focused element

export default function ModalManager() {
  const location = useLocation();

  useEffect(() => {
    let openModal: HTMLElement | null = null;
    let lastFocus: HTMLElement | null = null;
    const cleanups: Array<() => void> = [];

    function getFocusable(container: HTMLElement): HTMLElement[] {
      return Array.from(
        container.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'),
      ) as HTMLElement[];
    }

    function showModal(id: string) {
      let m: HTMLElement | null = null;
      try {
        m = document.querySelector(id) as HTMLElement | null;
      } catch {
        m = null;
      }
      if (!m) return;
      closeModals();
      lastFocus = document.activeElement as HTMLElement | null;
      m.classList.add('open');
      m.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      openModal = m;
      const focusables = getFocusable(m);
      if (focusables.length) focusables[0].focus();
    }

    function closeModals() {
      document.querySelectorAll('.modal.open').forEach((m) => {
        m.classList.remove('open');
        m.setAttribute('aria-hidden', 'true');
      });
      document.body.style.overflow = '';
      openModal = null;
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    document.querySelectorAll('[data-modal-target]').forEach((btn) => {
      const onClick = () => showModal(btn.getAttribute('data-modal-target') || '');
      btn.addEventListener('click', onClick);
      cleanups.push(() => btn.removeEventListener('click', onClick));
    });

    document.querySelectorAll('[data-modal-close]').forEach((el) => {
      el.addEventListener('click', closeModals);
      cleanups.push(() => el.removeEventListener('click', closeModals));
    });

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        closeModals();
      }
      if (e.key === 'Tab' && openModal) {
        const focusables = getFocusable(openModal);
        if (!focusables.length) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', onKeyDown);

    return () => {
      cleanups.forEach((fn) => fn());
      document.removeEventListener('keydown', onKeyDown);
      if (openModal) {
        openModal.classList.remove('open');
        openModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    };
  }, [location]);

  return null;
}
