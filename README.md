<div align="center">

# Ebenezer Vilola — Portfólio

**Software Developer · AI & Systems** — Luanda, Angola

[![Portfólio](https://img.shields.io/badge/%E2%96%B6%20online-ebenezervc.vercel.app-0880e8?style=for-the-badge)](https://ebenezervc.vercel.app/)
[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=0b1f33)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.1.2-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4.5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7.18.8-CA4245?style=flat-square&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![i18n](https://img.shields.io/badge/i18n-PT%20%7C%20EN-054a85?style=flat-square)](https://ebenezervc.vercel.app/)
[![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

Portfólio pessoal responsivo e bilingue (**PT/EN**) que reúne projetos, experiência prática, serviços, formação e certificações — com uma identidade visual inspirada em código, terminal e tipografia monospace.

[**Ver online →**](https://ebenezervc.vercel.app/) · [Projetos](https://ebenezervc.vercel.app/projetos.html) · [Experiência](https://ebenezervc.vercel.app/experiencia.html) · [Contacto](https://ebenezervc.vercel.app/contacto.html)

![Página inicial do portfólio](docs/desktop-home.jpg)

</div>

---

## Sobre o projeto

Este repositório contém a versão **React + TypeScript + Vite** do meu portfólio. A aplicação preserva o conteúdo, as imagens e a organização do site original, agora com componentes reutilizáveis, estado gerido em React e uma camada de acabamento visual ("developer polish"): comentários `//` nas secções, tags JSX nos projetos, janela de código no hero, numeração de FAQ e modais com aparência de janela de editor.

**O que o site apresenta:**

- **Início** — hero com slideshow, efeito de digitação bilingue, estatísticas animadas, percurso resumido, stack em marquee, projetos em destaque (carrossel), testemunhos/FAQ e formulário de contacto.
- **Sobre** — percurso, educação, foco atual e áreas de atuação.
- **Experiência** — colaboração, design, freelance e empreendedorismo, com cartões expansíveis.
- **Serviços** — desenvolvimento web, APIs & backend, UI/UX, bases de dados, IA & automação e entrega.
- **Projetos** — portefólio filtrável com carrossel de produtos publicados e estudos de caso em modais.
- **Formação** — percurso académico, certificações agrupadas por área e stack técnico.
- **Contacto** — formulário validado (abre o cliente de email com a mensagem), contacto direto e FAQ.

### Destaques técnicos

- **Bilingue PT/EN** — troca instantânea de idioma sem recarregar, com preferência guardada em `localStorage` (`evc-lang`) e efeito de digitação sincronizado.
- **Animações ao scroll** — revelações `fade-up` com `IntersectionObserver` e contadores animados.
- **Carrossel infinito** — com clones, autoplay, arrastar, setas, teclado e cálculo por `transitionend` (sem bloqueios de navegação).
- **Projetos** — filtros por categoria e estudos de caso em modais acessíveis (focus trap, `Esc`, fecho ao clicar fora).
- **FAQ em accordion** — acessível (`aria-expanded`) e com numeração automática via CSS counters.
- **Acessibilidade** — estados `:focus-visible`, `aria-label`s, `prefers-reduced-motion` e contraste cuidado.
- **Performance** — imagens locais otimizadas, ícones devicon servidos localmente, sem dependências pesadas de UI.
- **Meta tags & SEO** — Open Graph, Twitter Card, `canonical` e dados estruturados JSON-LD (`Person`).

---

## Preview

| Projetos (carrossel) | Estudo de caso (modal) |
| --- | --- |
| ![Projetos](docs/desktop-projetos.jpg) | ![Modal de estudo de caso](docs/desktop-modal.jpg) |

| Página de experiência |
| --- |
| ![Experiência](docs/desktop-experiencia.jpg) |

<div align="center">

| Mobile · Início | Mobile · Menu | Mobile · Projetos |
| --- | --- | --- |
| <img src="docs/mobile-home.jpg" width="240" alt="Início no telemóvel" /> | <img src="docs/mobile-menu.jpg" width="240" alt="Menu mobile" /> | <img src="docs/mobile-projetos.jpg" width="240" alt="Projetos no telemóvel" /> |

</div>

---

## Stack tecnológica

| Tecnologia | Versão | Utilização |
| --- | --- | --- |
| [React](https://react.dev/) | `19.3.1` | Interface e composição de componentes |
| [TypeScript](https://www.typescriptlang.org/) | `7.1.2` | Tipagem estática (`tsc -b`) |
| [Vite](https://vite.dev/) | `8.4.5` | Servidor de desenvolvimento e build |
| [React Router](https://reactrouter.com/) | `7.18.8` | Rotas no cliente (`BrowserRouter`) |
| [html-react-parser](https://github.com/remarkablemark/html-react-parser) | `6.1.13` | Renderização das secções HTML preservadas |
| [oxlint](https://oxc.rs/docs/guide/usage/linter) | `1.98.0` | Linting rápido |
| CSS moderno | — | Design tokens, grid/flex, backdrop-filter, animações e `@media` |
| Google Fonts | — | Raleway, Open Sans, Roboto e JetBrains Mono |

---

## Estrutura do projeto

```text
ebenezer-portfolio-v2/
├─ docs/                       capturas de ecrã usadas neste README
├─ public/                     assets estáticos servidos na raiz
│  ├─ assets/                  CVs em PDF (PT/EN)
│  ├─ img/                     imagens (brand, devicon, projetos, slides)
│  └─ _redirects               fallback SPA para Netlify
├─ src/
│  ├─ main.tsx                 entrada React
│  ├─ App.tsx                  rotas (BrowserRouter) + managers de comportamento
│  ├─ style.css                design system e estilos do site
│  ├─ pages/                   index, sobre, experiencia, servicos,
│  │                           projetos, formacao, contacto
│  ├─ components/              Hero, Counters, CarouselManager, ModalManager,
│  │                           AccordionManager, I18nManager, NavbarManager,
│  │                           ScrollAnimations, ProjectFiltersManager,
│  │                           ContactFormManager
│  └─ i18n/                    dicionário EN (en.ts) e lógica PT/EN (index.ts)
├─ index.html                  documento base (meta tags, JSON-LD, fontes)
├─ vercel.json                 fallback SPA para Vercel
└─ package.json
```

---

## Rotas

| Rota | Página |
| --- | --- |
| `/` (ou `/index.html`) | Início |
| `/sobre.html` | Sobre |
| `/experiencia.html` | Experiência |
| `/servicos.html` | Serviços |
| `/projetos.html` | Projetos |
| `/formacao.html` | Formação |
| `/contacto.html` | Contacto |

O site usa `BrowserRouter`. Em alojamento estático é necessário reescrever pedidos desconhecidos para `index.html` — já configurado em `vercel.json` (Vercel) e `public/_redirects` (Netlify).

---

## Idioma (PT/EN)

- Os textos originais em **português** vivem no HTML de cada página e são marcados com `data-i18n`.
- O dicionário **inglês** está em [`src/i18n/en.ts`](src/i18n/en.ts) e a lógica em [`src/i18n/index.ts`](src/i18n/index.ts).
- A escolha é persistida em `localStorage` na chave `evc-lang` (`pt` ou `en`), mantendo-se entre páginas e visitas.
- O efeito de digitação do hero usa `TYPED_ITEMS` por idioma e reage ao evento `evc-lang-change`.

---

## Como correr localmente

Requisitos: **Node.js 20+** e npm.

```bash
# 1. instalar dependências
npm install

# 2. servidor de desenvolvimento (Vite)
npm run dev

# 3. build de produção (tsc -b + vite build → dist/)
npm run build

# 4. pré-visualizar o build
npm run preview

# 5. lint
npm run lint
```

| Script | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com HMR |
| `npm run build` | Verificação TypeScript e build otimizado em `dist/` |
| `npm run preview` | Serve localmente o conteúdo de `dist/` |
| `npm run lint` | Correr o `oxlint` |

---

## Deploy

O deploy é feito automaticamente na **[Vercel](https://ebenezervc.vercel.app/)** a cada push para `main` (build `npm run build`, output `dist/`). O ficheiro `vercel.json` garante o fallback SPA para todas as rotas.

O projeto é igualmente compatível com **Netlify** ou qualquer alojamento estático, graças a `public/_redirects` e ao build em `dist/`.

---

## Autor

**Ebenezer Constantino Vilola Cangando** — Software Developer | AI & Systems, Luanda, Angola.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/ebenezer-vilola-0b1377287)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/ebenezer412)
[![GitHub tIILUNGI](https://img.shields.io/badge/GitHub-tIILUNGI-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/tIILUNGI)
[![Email](https://img.shields.io/badge/Email-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:ebenezervilola@gmail.com)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white)](https://wa.me/244938229459)
