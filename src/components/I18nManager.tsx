import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { applyLang, getStoredLang, storeOriginalPtText, type Lang } from '../i18n';

// Gere o i18n PT/EN: guarda o texto PT original, aplica o idioma atual em cada
// rota e reage aos cliques nos botoes .lang-btn.
export default function I18nManager() {
  const location = useLocation();
  const [lang, setLang] = useState<Lang>(() => getStoredLang());

  // Em cada mudanca de rota: o DOM novo vem em PT, guardar originais e aplicar idioma.
  useEffect(() => {
    storeOriginalPtText();
    applyLang(lang);
    window.dispatchEvent(new CustomEvent('evc-lang-change', { detail: { lang } }));
    // deps propositadas: so a rota (o lang e lido no momento)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  // Quando o idioma muda, reaplicar sobre os originais ja guardados.
  useEffect(() => {
    applyLang(lang);
    window.dispatchEvent(new CustomEvent('evc-lang-change', { detail: { lang } }));
  }, [lang]);

  // Delegacao de clique nos botoes de idioma
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const t = e.target as Element | null;
      const btn = t ? t.closest('.lang-btn') : null;
      if (!btn) return;
      const l = btn.getAttribute('data-lang');
      if (l === 'en' || l === 'pt') setLang(l);
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
