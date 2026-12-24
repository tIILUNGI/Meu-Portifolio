# Portfólio Profissional — Ebenezer Vilola

Portfólio web responsivo e bilingue (PT/EN) de **Ebenezer Constantino Vilola Cangando** — Software Developer, AI & Systems, baseado em Luanda, Angola.

Aplicação **React + TypeScript** construída com **Vite**, mantendo o conteúdo, imagens e organização do portfólio original e todos os comportamentos (hero com slideshow e efeito de digitação, contadores animados, modais com focus trap, accordion, carrosséis infinitos com drag, filtros de projetos, scroll-spy, animações ao scroll e i18n PT/EN).

## Scripts

```bash
npm install      # instalar dependências
npm run dev      # servidor de desenvolvimento (Vite)
npm run build    # verificação TypeScript + build de produção (dist/)
npm run preview  # pré-visualizar o build de produção
npm run lint     # oxlint
```

## Estrutura

```
public/                 assets estáticos servidos na raiz
  assets/               CVs em PDF (PT/EN)
  img/                  imagens (brand, devicon, projetos, slides)
  _redirects            fallback SPA para Netlify
src/
  main.tsx              entrada React
  App.tsx               rotas (BrowserRouter) + managers de comportamento
  style.css             estilos do site
  pages/                páginas (index, sobre, experiencia, servicos,
                        projetos, formacao, contacto)
  components/           Hero, Counters, CarouselManager, ModalManager,
                        AccordionManager, I18nManager, NavbarManager,
                        ScrollAnimations, ProjectFiltersManager,
                        ContactFormManager
  i18n/                 dicionário EN e lógica applyLang (PT/EN)
index.html              documento base (meta tags, fontes)
vercel.json             fallback SPA para Vercel
```

## Rotas

`/` (e `/index.html`), `/sobre.html`, `/experiencia.html`, `/servicos.html`, `/projetos.html`, `/formacao.html`, `/contacto.html`.

O site usa `BrowserRouter`; em alojamento estático é necessário fallback para `index.html` (já incluído em `public/_redirects` para Netlify e `vercel.json` para Vercel).

## Idioma

O idioma selecionado é guardado em `localStorage` (`evc-lang`, `pt` ou `en`). O dicionário inglês está em `src/i18n/en.ts` e a lógica em `src/i18n/index.ts`; os textos PT originais ficam no HTML das páginas.
