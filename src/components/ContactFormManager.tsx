import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Port do bloco "// Contact form" do main.js: valida nome/email/mensagem,
// mostra feedback em #formMsg e abre o cliente de email (mailto).
export default function ContactFormManager() {
  const location = useLocation();

  useEffect(() => {
    const form = document.querySelector('#contactForm') as HTMLFormElement | null;
    if (!form) return;

    function onSubmit(e: Event) {
      e.preventDefault();
      const lang = localStorage.getItem('evc-lang') === 'en' ? 'en' : 'pt';
      const msgBox = document.querySelector('#formMsg') as HTMLElement | null;
      const nameEl = document.querySelector('#name') as HTMLInputElement | null;
      const emailEl = document.querySelector('#email') as HTMLInputElement | null;
      const msgEl = document.querySelector('#msg') as HTMLTextAreaElement | null;
      const name = nameEl ? nameEl.value.trim() : '';
      const email = emailEl ? emailEl.value.trim() : '';
      const msg = msgEl ? msgEl.value.trim() : '';
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !email || !msg || !validEmail) {
        if (msgBox) {
          msgBox.className = 'form-feedback err';
          msgBox.textContent =
            lang === 'en'
              ? 'Please fill in all fields correctly.'
              : 'Por favor preenche todos os campos corretamente.';
        }
        return;
      }

      const subject = encodeURIComponent(
        (lang === 'en' ? 'Portfolio contact — ' : 'Contacto do Portfólio — ') + name,
      );
      const body = encodeURIComponent(msg + '\n\n— ' + name + '\nEmail: ' + email);
      if (msgBox) {
        msgBox.className = 'form-feedback ok';
        msgBox.textContent =
          lang === 'en'
            ? 'Opening your email client... Thank you for reaching out!'
            : 'A abrir o teu cliente de email... Obrigado pelo contacto!';
      }
      window.location.href = 'mailto:ebenezervilola@gmail.com?subject=' + subject + '&body=' + body;
    }

    form.addEventListener('submit', onSubmit);
    return () => form.removeEventListener('submit', onSubmit);
  }, [location]);

  return null;
}
