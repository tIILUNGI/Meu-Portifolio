# Portfólio Profissional — Ebenezer Vilola

Portfólio web estático, responsivo e bilíngue (PT/EN) de **Ebenezer Constantino Vilola Cangando** — Software Developer, AI & Systems, baseado em Luanda, Angola.

O projeto apresenta o perfil profissional, experiência, serviços, formação, certificações e uma seleção de projetos publicados em produção, com foco em clareza, credibilidade e boa experiência de utilizador.

## Visão Geral

Este repositório contém o código-fonte do portfólio pessoal, desenvolvido com **HTML, CSS e JavaScript puro**, sem dependência de frameworks de frontend. A estrutura foi pensada para ser leve, fácil de manter, rápida de carregar e simples de publicar em plataformas como Netlify, Vercel ou GitHub Pages.

## Destaques do Projeto

- **Design responsivo**: adaptação para desktop, tablet e mobile.
- **Bilíngue (PT/EN)**: alternância de idioma no cliente com dicionário i18n em JavaScript.
- **Navegação multi-página**: páginas dedicadas para Sobre, Experiência, Serviços, Projetos, Formação e Contacto.
- **Carrossel de projetos publicados**: exibição interativa com setas, arrasto/drag, loop infinito e destaque visual dos cards centrais.
- **Projetos em produção**: cards com screenshot, descrição, tags e link direto para a versão live.
- **Modais informativos**: detalhes de formação, experiência, certificações e casos de estudo.
- **SEO e metadados sociais**: meta tags Open Graph/Twitter e estrutura semântica.
- **Acessibilidade base**: navegação por teclado, atributos ARIA, skip link e foco visível.
- **Performance simples e eficaz**: site estático, imagens otimizadas e carregamento sem build step.

## Páginas

| Página | Ficheiro | Descrição |
|---|---|---|
| Início | `index.html` | Apresentação principal, destaques, sobre, experiência, serviços, projetos publicados, formação, stack, FAQ e contacto. |
| Sobre | `sobre.html` | Perfil, percurso, educação, foco atual e áreas de interesse. |
| Experiência | `experiencia.html` | Experiência profissional, colaboração, freelance e empreendedorismo. |
| Serviços | `servicos.html` | Áreas de contribuição e serviços oferecidos. |
| Projetos | `projetos.html` | Carrossel com projetos publicados e secção de casos de estudo/iniciativas complementares. |
| Formação | `formacao.html` | Educação académica, certificações, formação contínua e stack. |
| Contacto | `contacto.html` | Canais de contacto e formulário. |

## Projetos Publicados

O portfólio apresenta projetos live com screenshot da tela principal e link direto:

| Projeto | Link | Categoria |
|---|---|---|
| MEDPULSE AI | https://ai-medpulse.vercel.app/ | HealthTech / IA |
| NEXUS | https://ianexus.vercel.app/ | AI Agents / Research |
| MOVE | https://move-angola.vercel.app/ | Mobilidade / PWA |
| KwanzaPay | https://kwanza-pay.vercel.app/ | Fintech / Produto Digital |
| SENTINELA AI | https://sentinelaia.vercel.app/ | IA / Inteligência Operacional |
| ELMASICO CONNECT | https://elmasico.netlify.app/ | Serviços Digitais |
| ETICACALC | https://eticalc.vercel.app/ | Compliance / Ética |
| Vacina Já | https://vacina-j.vercel.app/ | Saúde Pública |
| IPEL | https://ipel-ao.netlify.app/ | Institucional / Web |
| Arreiou | https://arreiou.vercel.app/ | AI / FoodTech |
| Logicando | https://logicando.netlify.app/ | EdTech / Plataforma |
| CuliAngente | https://culiagente.netlify.app/ | IA / Cultura |
| Vessence | https://vessence.vercel.app/ | Website / Branding |
| Smart Saúde | https://saude-smart.netlify.app/ | HealthTech / Web |

## Tecnologias Utilizadas

- **HTML5** — estrutura semântica e conteúdo.
- **CSS3** — layout responsivo, componentes visuais, animações e carrossel.
- **JavaScript (Vanilla)** — interações, i18n PT/EN, modais, carrossel, filtros e comportamentos de UI.
- **SVG** — ícones corporativos e ilustrações leves.
- **Imagens otimizadas** — screenshots dos projetos publicados.

## Estrutura do Repositório

```text
.
├── assets/                  # CVs e ficheiros de apoio
├── css/
│   └── style.css            # Estilos globais, componentes e responsividade
├── img/
│   ├── brand/               # Logos e ícones de marca
│   └── projetos/            # Screenshots dos projetos publicados
├── js/
│   └── main.js              # Lógica de UI, i18n, carrossel, modais e interações
├── index.html               # Página inicial
├── sobre.html               # Página Sobre
├── experiencia.html         # Página Experiência
├── servicos.html            # Página Serviços
├── projetos.html            # Página Projetos
├── formacao.html            # Página Formação
├── contacto.html            # Página Contacto
└── README.md                # Documentação do projeto
```

## Como Executar Localmente

Como se trata de um site estático, não é necessário processo de build.

### Opção 1 — Abrir diretamente
1. Clona ou descarrega o repositório.
2. Abre o ficheiro `index.html` no navegador.

### Opção 2 — Servidor local (recomendado)
Usar um servidor local evita problemas de caminhos e facilita testes.

**Com Python:**
```bash
python -m http.server 8000
```

**Com Node.js (npx):**
```bash
npx serve .
```

Depois, abre no navegador:
```text
http://localhost:8000
```

## Personalização

Para adaptar o portfólio:

- **Conteúdo textual**: editar os ficheiros `.html`.
- **Traduções EN**: atualizar o objeto `translations.en` em `js/main.js`.
- **Estilos e layout**: ajustar `css/style.css`.
- **Comportamentos/interações**: ajustar `js/main.js`.
- **Imagens de projetos**: substituir/Adicionar ficheiros em `img/projetos/` e atualizar os cards correspondentes.
- **CVs e documentos**: atualizar ficheiros em `assets/`.

## Deploy

O projeto pode ser publicado facilmente em qualquer serviço de hosting estático:

- **Netlify**: arrastar a pasta/repositório ou ligar via Git.
- **Vercel**: importar o repositório como projeto estático.
- **GitHub Pages**: publicar a branch principal com os ficheiros estáticos.

Como não há build, a raiz do projeto pode ser usada diretamente como diretório de publicação.

## Boas Práticas Adotadas

- Conteúdo organizado por secções e páginas com objetivo claro.
- Separação básica de responsabilidades: estrutura (HTML), estilo (CSS) e comportamento (JS).
- Uso de links externos com `target="_blank"` e `rel="noopener noreferrer"`.
- Imagens com `loading="lazy"` nos cards de projetos.
- Textos e CTAs orientados à apresentação profissional.

## Autor

**Ebenezer Constantino Vilola Cangando**  
Software Developer | AI & Systems  
Luanda, Angola

- **GitHub**: [@ebenezer412](https://github.com/ebenezer412)
- **GitHub**: [@tIILUNGI](https://github.com/tIILUNGI)
- **LinkedIn**: [ebenezer-vilola](https://linkedin.com/in/ebenezer-vilola-0b1377287)
- **Email**: [ebenezervilola@gmail.com](mailto:ebenezervilola@gmail.com)
- **Portfólio**: [ebenezervc.netlify.app](https://ebenezervc.netlify.app/)

## Licença

Este projeto é de uso pessoal/profissional do autor. Caso pretendas reutilizar o layout ou código, adapta os conteúdos, marcas, imagens e informações pessoais antes de publicar.