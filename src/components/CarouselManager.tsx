import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Port do "Projects carousel (arrows + drag + infinite loop)" do main.js:
// - constroi o track com clones nas pontas para loop infinito
// - botoes prev/next avancam/recuam um "passo" (largura do item + gap)
// - drag no viewport move o track; ao largar, snap ou avanca/recua conforme o threshold
// - normaliza o indice no fim da transicao para manter o loop

export default function CarouselManager() {
  const location = useLocation();

  useEffect(() => {
    const allCleanups: Array<() => void> = [];
    const carousels = Array.from(document.querySelectorAll('[data-carousel]')) as HTMLElement[];

    carousels.forEach((root) => {
      const viewport = root.querySelector('.carousel-viewport') as HTMLElement | null;
      const track = root.querySelector('.carousel-track') as HTMLElement | null;
      if (!viewport || !track) return;

      const prev = root.querySelector('[data-carousel-prev]');
      const next = root.querySelector('[data-carousel-next]');
      const trackEl: HTMLElement = track;
      const vpEl: HTMLElement = viewport;

      // Ao re-executar (StrictMode / mudanca de rota), ignora clones ja existentes
      const children = Array.from(trackEl.children) as HTMLElement[];
      const originals = children.filter((el) => el.dataset.clone !== '1');
      if (originals.length < 2) return;

      const cleanups: Array<() => void> = [];
      const on = (target: any, type: string, fn: any, opts?: any) => {
        target.addEventListener(type, fn, opts);
        cleanups.push(() => target.removeEventListener(type, fn, opts));
      };

      const total = originals.length;
      let perView = 4;
      let index = 0;
      let cloneCount = 0;
      let startX = 0;
      let startY = 0;
      let startTransform = 0;
      let dragX = 0;
      let dragging = false;
      let moved = false;
      let jumping = false;

      function getPerView(): number {
        const w = window.innerWidth;
        if (w <= 720) return 1;
        if (w <= 991) return 2;
        return 4;
      }

      function gapPx(): number {
        const s = window.getComputedStyle(trackEl);
        return parseFloat(s.columnGap || s.gap) || 0;
      }

      function step(): number {
        const all = trackEl.querySelectorAll('.carousel-item');
        if (!all.length) return 0;
        // offsetWidth ignora transforms (scale/rotate) aplicados pelas classes
        // is-center/is-edge/is-outside; o rect variava e tornava o passo instavel.
        return (all[0] as HTMLElement).offsetWidth + gapPx();
      }

      function build(): void {
        perView = getPerView();
        cloneCount = Math.min(perView + 1, total);
        trackEl.innerHTML = '';
        const frag = document.createDocumentFragment();

        for (let i = total - cloneCount; i < total; i++) {
          const c = originals[i].cloneNode(true) as HTMLElement;
          c.setAttribute('aria-hidden', 'true');
          c.dataset.clone = '1';
          frag.appendChild(c);
        }
        originals.forEach((item) => {
          item.removeAttribute('aria-hidden');
          frag.appendChild(item);
        });
        for (let j = 0; j < cloneCount; j++) {
          const c2 = originals[j].cloneNode(true) as HTMLElement;
          c2.setAttribute('aria-hidden', 'true');
          c2.dataset.clone = '1';
          frag.appendChild(c2);
        }

        trackEl.appendChild(frag);
        index = cloneCount;
        apply(false);
      }

      function allItems(): HTMLElement[] {
        return Array.from(trackEl.querySelectorAll('.carousel-item')) as HTMLElement[];
      }

      function syncPositions(): void {
        const items = allItems();
        const vpRect = vpEl.getBoundingClientRect();
        const center = vpRect.left + vpRect.width / 2;
        items.forEach((item) => {
          item.classList.remove('is-center', 'is-edge-left', 'is-edge-right', 'is-outside');
          const r = item.getBoundingClientRect();
          const mid = r.left + r.width / 2;
          const dist = mid - center;
          const half = vpRect.width / 2;
          const norm = dist / (half || 1);
          if (r.right < vpRect.left - 10 || r.left > vpRect.right + 10) {
            item.classList.add('is-outside');
            return;
          }
          const visibleCount = getPerView();
          if (visibleCount <= 2) {
            item.classList.add('is-center');
            return;
          }
          if (Math.abs(norm) < 0.28) item.classList.add('is-center');
          else if (norm < 0) item.classList.add('is-edge-left');
          else item.classList.add('is-edge-right');
        });
      }

      function apply(animate: boolean): void {
        const s = step();
        trackEl.style.transition = animate === false ? 'none' : 'transform .6s cubic-bezier(.22,.61,.36,1)';
        trackEl.style.transform = 'translate3d(' + (-index * s) + 'px,0,0)';
        if (prev) (prev as HTMLButtonElement).disabled = false;
        if (next) (next as HTMLButtonElement).disabled = false;
        syncPositions();
        if (animate === false) requestAnimationFrame(syncPositions);
      }

      function normalize(): void {
        if (index >= cloneCount + total) {
          jumping = true;
          index = cloneCount + (index - (cloneCount + total));
          apply(false);
          jumping = false;
        } else if (index < cloneCount) {
          jumping = true;
          index = cloneCount + total - (cloneCount - index);
          apply(false);
          jumping = false;
        }
        syncPositions();
      }

      on(trackEl, 'transitionend', function (e: TransitionEvent) {
        // So a transicao do proprio track interessa: os cards tambem tem
        // transicoes de transform cujos eventos sobem em bolha ate aqui e,
        // se fossem tratados, causariam um ciclo infinito de
        // normalize() -> syncPositions() -> novas transicoes.
        if (e.target !== trackEl) return;
        if (e.propertyName !== 'transform' || jumping) return;
        normalize();
      });

      function go(dir: number): void {
        index += dir;
        apply(true);
      }

      if (prev) on(prev, 'click', function () { go(-1); });
      if (next) on(next, 'click', function () { go(1); });

      function down(e: any): void {
        if (e.type === 'mousedown' && e.button !== 0) return;
        dragging = true;
        moved = false;
        dragX = 0;
        startX = e.clientX;
        startY = e.clientY;
        startTransform = -index * step();
        root.classList.add('is-dragging');
        vpEl.classList.add('is-dragging');
      }

      let rafMove = 0;
      function move(e: any): void {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) return;
        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) moved = true;
        dragX = dx;
        if (rafMove) return;
        rafMove = requestAnimationFrame(function () {
          rafMove = 0;
          if (!dragging) return;
          trackEl.style.transform = 'translate3d(' + (startTransform + dragX) + 'px,0,0)';
        });
      }

      function up(): void {
        if (!dragging) return;
        dragging = false;
        if (rafMove) {
          cancelAnimationFrame(rafMove);
          rafMove = 0;
        }
        root.classList.remove('is-dragging');
        vpEl.classList.remove('is-dragging');
        const threshold = Math.min(90, step() * 0.16);
        if (dragX < -threshold) index += 1;
        else if (dragX > threshold) index -= 1;
        dragX = 0;
        apply(true);
      }

      on(vpEl, 'pointerdown', down);
      on(window, 'pointermove', move);
      on(window, 'pointerup', up);
      on(window, 'pointercancel', up);
      on(vpEl, 'dragstart', function (e: any) { e.preventDefault(); });
      on(vpEl, 'click', function (e: any) {
        if (!moved) return;
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }, true);

      let resizeTimer: ReturnType<typeof setTimeout> | undefined;
      on(window, 'resize', function () {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () { build(); }, 80);
      });

      build();

      allCleanups.push(() => {
        cleanups.forEach((fn) => fn());
        if (resizeTimer) clearTimeout(resizeTimer);
        if (rafMove) cancelAnimationFrame(rafMove);
      });
    });

    return () => {
      allCleanups.forEach((fn) => fn());
    };
  }, [location]);

  return null;
}
