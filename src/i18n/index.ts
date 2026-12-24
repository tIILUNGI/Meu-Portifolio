import en from './en';

export type Lang = 'pt' | 'en';

export const TYPED_ITEMS: Record<Lang, string[]> = {
  pt: ['Ebenezer Vilola', 'Software Developer', 'Full-Stack Developer', 'AI & Systems Builder', 'Criador de Soluções Digitais'],
  en: ['Ebenezer Vilola', 'Software Developer', 'Full-Stack Developer', 'AI & Systems Builder', 'Digital Solutions Creator'],
};

export function getStoredLang(): Lang {
  try {
    return localStorage.getItem('evc-lang') === 'en' ? 'en' : 'pt';
  } catch {
    return 'pt';
  }
}

// Guarda o conteudo PT original apenas uma vez por elemento (o DOM pode ser
// recriado nas mudancas de rota; nos novos elementos o dataset ainda nao existe).
export function storeOriginalPtText(): void {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const h = el as HTMLElement;
    if (h.dataset.pt === undefined) h.dataset.pt = h.innerHTML;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const h = el as HTMLElement;
    if (h.dataset.ptAria === undefined) h.dataset.ptAria = h.getAttribute('aria-label') || '';
  });
  document.querySelectorAll('[data-i18n-page-title]').forEach((el) => {
    const h = el as HTMLElement;
    if (h.dataset.ptTitle === undefined) h.dataset.ptTitle = h.textContent || '';
  });
  document.querySelectorAll('[data-i18n-page-sub]').forEach((el) => {
    const h = el as HTMLElement;
    if (h.dataset.ptSub === undefined) h.dataset.ptSub = h.textContent || '';
  });
}

function setMeta(name: string, content: string): void {
  const m = document.querySelector('meta[name="' + name + '"]');
  if (m) m.setAttribute('content', content);
}

function setMetaProp(prop: string, content: string): void {
  const m = document.querySelector('meta[property="' + prop + '"]');
  if (m) m.setAttribute('content', content);
}

// Port do applyLang original (js/main.js)
export function applyLang(lang: Lang): void {
  localStorage.setItem('evc-lang', lang);
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt';
  const dict = en;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const h = el as HTMLElement;
    const key = el.getAttribute('data-i18n') || '';
    if (lang === 'en' && dict[key]) h.innerHTML = dict[key];
    else if (h.dataset.pt !== undefined) h.innerHTML = h.dataset.pt;
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const h = el as HTMLElement;
    const key = el.getAttribute('data-i18n-aria') || '';
    const val =
      lang === 'en'
        ? dict[key] || el.getAttribute('aria-label')
        : h.dataset.ptAria || el.getAttribute('aria-label');
    if (val) el.setAttribute('aria-label', val);
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  // meta / title
  if (lang === 'en') {
    document.title = 'Ebenezer Vilola | Software Developer, AI & Systems';
    setMeta('description', 'Ebenezer Vilola — Software Developer based in Luanda, Angola. I build software, digital platforms and intelligent solutions with web technologies, APIs, databases and AI.');
    setMetaProp('og:locale', 'en_US');
    setMetaProp('og:title', 'Ebenezer Vilola | Software Developer, AI & Systems');
    setMetaProp('og:description', 'Building software, digital systems and intelligent solutions to solve real-world problems.');
    setMeta('twitter:title', 'Ebenezer Vilola | Software Developer, AI & Systems');
    setMeta('twitter:description', 'Building software, digital systems and intelligent solutions to solve real-world problems.');
  } else {
    document.title = 'Ebenezer Vilola | Software Developer, AI & Systems';
    setMeta('description', 'Ebenezer Vilola — Software Developer em Luanda, Angola. Desenvolvo software, plataformas digitais e soluções inteligentes com tecnologias web, APIs, bases de dados e IA.');
    setMetaProp('og:locale', 'pt_AO');
    setMetaProp('og:title', 'Ebenezer Vilola | Software Developer, AI & Systems');
    setMetaProp('og:description', 'Construindo software, sistemas digitais e soluções inteligentes para resolver problemas reais.');
    setMeta('twitter:title', 'Ebenezer Vilola | Software Developer, AI & Systems');
    setMeta('twitter:description', 'Construindo software, sistemas digitais e soluções inteligentes para resolver problemas reais.');
  }

  const cvHref = lang === 'en' ? 'assets/CV_Ebenezer_Vilola_EN.pdf' : 'assets/CV_Ebenezer_Vilola_PT.pdf';
  document.querySelectorAll('.js-cv-link').forEach((a) => a.setAttribute('href', cvHref));

  const typed = document.querySelector('.typed');
  if (typed) {
    typed.setAttribute('data-typed-items', TYPED_ITEMS[lang].join(','));
  }

  document.querySelectorAll('[data-i18n-page-title]').forEach((el) => {
    const h = el as HTMLElement;
    h.textContent =
      lang === 'en' ? el.getAttribute('data-i18n-page-title') : h.dataset.ptTitle || h.textContent;
  });
  document.querySelectorAll('[data-i18n-page-sub]').forEach((el) => {
    const h = el as HTMLElement;
    h.textContent =
      lang === 'en' ? el.getAttribute('data-i18n-page-sub') : h.dataset.ptSub || h.textContent;
  });
}
