import { useEffect, useState } from 'react';
import { TYPED_ITEMS, getStoredLang, type Lang } from '../i18n';

// Slides do hero (mesmos caminhos usados no HTML original)
const slides = [
  { bg: 'img/foto-1.jpg', position: undefined },
  { bg: 'img/foto-2.jpg', position: undefined },
  { bg: 'img/foto-3.jpg', position: undefined },
  { bg: 'img/foto-4.jpg', position: undefined },
  { bg: 'img/slide-5.jpg', position: 'center top' },
  { bg: 'img/slide-6.jpg', position: 'center top' },
];

// Typed effect: itens por idioma (PT/EN), como no main.js original
function Typed() {
  const [text, setText] = useState('');
  const [lang, setLang] = useState<Lang>(() => getStoredLang());

  // Ouve mudancas de idioma emitidas pelo I18nManager
  useEffect(() => {
    function onLang(e: Event) {
      const detail = (e as CustomEvent).detail as { lang?: string } | undefined;
      setLang(detail && detail.lang === 'en' ? 'en' : 'pt');
    }
    window.addEventListener('evc-lang-change', onLang);
    return () => window.removeEventListener('evc-lang-change', onLang);
  }, []);

  useEffect(() => {
    const items = TYPED_ITEMS[lang];
    let itemIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    function tick() {
      if (cancelled) return;
      const word = items[itemIndex] || '';
      setText(word.substring(0, charIndex));
      if (!deleting) {
        if (charIndex < word.length) {
          charIndex++;
          timer = setTimeout(tick, 90);
        } else {
          deleting = true;
          timer = setTimeout(tick, 1800);
        }
      } else {
        if (charIndex > 0) {
          charIndex--;
          timer = setTimeout(tick, 45);
        } else {
          deleting = false;
          itemIndex = (itemIndex + 1) % items.length;
          charIndex = 0;
          timer = setTimeout(tick, 350);
        }
      }
    }

    tick();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [lang]);

  return <span className="typed">{text}</span>;
}

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((a) => (a + 1) % slides.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero" id="inicio">
      <div className="hero-slides" aria-hidden="true">
        {slides.map((s, i) => (
          <div
            key={i}
            className={i === active ? 'hero-slide active' : 'hero-slide'}
            style={{
              backgroundImage: `url('${s.bg}')`,
              ...(s.position ? { backgroundPosition: s.position } : {}),
            }}
          />
        ))}
      </div>
      <div className="bg-overlay"></div>
      <div className="container hero-content">
        <p className="hero-eyebrow" data-i18n="hero.eyebrow">Software Developer | AI &amp; Systems</p>
        <h1 className="hero-title">
          <span data-i18n="hero.headline">Transformando ideias e problemas reais em soluções digitais funcionais.</span>
        </h1>
        <p className="hero-typed-line"><span className="hero-typed-fixed" data-i18n="hero.typedFixed">Prazer, eu sou:</span> <Typed /></p>
        <div className="hero-cta">
          <a href="#portfolio" className="btn btn-primary" data-i18n="hero.ctaProjects">Ver projetos</a>
          <a href="#contactos" className="btn btn-outline" data-i18n="hero.ctaContact">Falar comigo</a>
          <a href="assets/CV_Ebenezer_Vilola_PT.pdf" className="btn btn-ghost js-cv-link" download data-i18n="hero.ctaCV">Descarregar CV</a>
        </div>
        <div className="hero-links" aria-label="Perfis profissionais">
          <a href="https://github.com/ebenezer412" target="_blank" rel="noopener noreferrer" className="hero-link">GitHub</a>
          <a href="https://github.com/tIILUNGI" target="_blank" rel="noopener noreferrer" className="hero-link">GitHub (tIILUNGI)</a>
          <a href="https://linkedin.com/in/ebenezer-vilola-0b1377287" target="_blank" rel="noopener noreferrer" className="hero-link">LinkedIn</a>
          <a href="https://wa.me/244938229459" target="_blank" rel="noopener noreferrer" className="hero-link">WhatsApp</a>
        </div>
        <div className="hero-code" aria-hidden="true">
          <div className="hero-code-head">
            <span className="hero-code-dots"><i></i><i></i><i></i></span>
            <span className="hero-code-file">developer.ts</span>
            <span className="hero-code-lang">TS</span>
          </div>
          <pre className="hero-code-body"><code>
            <span className="hero-code-line"><span className="tok-kw">const</span> <span className="tok-var">developer</span> <span className="tok-punc">=</span> <span className="tok-punc">{'{'}</span></span>
            <span className="hero-code-line ind"><span className="tok-prop">name</span><span className="tok-punc">:</span> <span className="tok-str">"Ebenezer Vilola"</span><span className="tok-punc">,</span></span>
            <span className="hero-code-line ind"><span className="tok-prop">role</span><span className="tok-punc">:</span> <span className="tok-str">"Software Developer"</span><span className="tok-punc">,</span></span>
            <span className="hero-code-line ind"><span className="tok-prop">focus</span><span className="tok-punc">:</span> <span className="tok-punc">[</span><span className="tok-str">"AI"</span><span className="tok-punc">,</span> <span className="tok-str">"Systems"</span><span className="tok-punc">,</span> <span className="tok-str">"Web"</span><span className="tok-punc">]</span><span className="tok-punc">,</span></span>
            <span className="hero-code-line ind"><span className="tok-prop">stack</span><span className="tok-punc">:</span> <span className="tok-punc">[</span><span className="tok-str">"React"</span><span className="tok-punc">,</span> <span className="tok-str">"TypeScript"</span><span className="tok-punc">,</span> <span className="tok-str">"Node.js"</span><span className="tok-punc">]</span><span className="tok-punc">,</span></span>
            <span className="hero-code-line ind"><span className="tok-prop">openTo</span><span className="tok-punc">:</span> <span className="tok-str">"new opportunities"</span><span className="tok-punc">,</span></span>
            <span className="hero-code-line"><span className="tok-punc">{'}'}</span><span className="tok-punc">;</span><span className="hero-code-caret"></span></span>
          </code></pre>
        </div>
      </div>
    </section>
  );
}
