(function () {
    'use strict';
    document.documentElement.classList.remove('no-js');

    var $ = function (sel, all) { return all ? Array.prototype.slice.call(document.querySelectorAll(sel)) : document.querySelector(sel); };

    var i18n = {
        en: {
            skip: 'Skip to content',
            backTop: 'Back to top',
            navLabel: 'Main navigation',
            'nav.home': 'Home', 'nav.about': 'About', 'nav.experience': 'Experience', 'nav.services': 'Services', 'nav.projects': 'Projects', 'nav.education': 'Education', 'nav.stack': 'Stack', 'nav.contact': 'Contact',
            'hero.eyebrow': 'Software Developer | AI & Systems',
            'hero.headline': 'Transforming ideas and real-world problems into functional digital solutions.',
            'hero.sub': 'I develop software, digital platforms and intelligent solutions, combining software engineering, web technologies, APIs, databases and artificial intelligence to build products that solve practical problems.',
            'hero.typedFixed': 'Nice to meet you, I am:', 'hero.ctaProjects': 'View projects', 'hero.ctaContact': 'Contact me', 'hero.ctaCV': 'Download CV',
            'stats.repos': 'Public GitHub repositories', 'stats.projects': 'Selected projects and initiatives', 'stats.certs': 'Relevant certifications and training', 'stats.start': 'Start of my tech journey',
            'about.eyebrow': 'About me', 'about.title': 'A growing software developer focused on real products.',
            'about.lead': 'I am Ebenezer Constantino Vilola Cangando, a software developer based in Luanda, Angola. I build digital solutions that combine web, APIs, databases and artificial intelligence, with a strong interest in software engineering, enterprise systems and technology entrepreneurship.',
            'about.journeyTitle': 'Journey', 'about.journeyText': 'My journey started with curiosity for technology and evolved into hands-on development of web projects, internal systems, automation and digital initiatives. I have participated in individual, collaborative, academic and entrepreneurial projects, always focused on learning, building and solving real problems.',
            'about.educationTitle': 'Education', 'about.educationText': 'Secondary education completed and technical training in IT Management at IMEL. I am currently in the 1st year of a Bachelor\'s degree in Computer Engineering and Information Systems.',
            'about.focusTitle': 'Current focus', 'about.focusText': 'Full-stack development, API integration, data modeling, web applications, enterprise systems and AI-enabled solutions. I aim to grow as a software developer and engineer by building reliable, useful and well-crafted products.',
            'about.cardEducation': 'Education', 'about.cardEducationDesc': 'IMEL, ongoing degree and continuous learning.',
            'about.cardExperience': 'Experience', 'about.cardExperienceDesc': 'Collaborative projects, freelance work and entrepreneurial initiatives.',
            'about.cardCerts': 'Certifications', 'about.cardCertsDesc': 'Microsoft, Rocketseat, Alura, XPSec and technical training.',
            'about.cardStartup': 'Pense Lógico', 'about.cardStartupDesc': 'Entrepreneurial initiative in technology and digital solutions.',
            'exp.eyebrow': 'Experience', 'exp.title': 'Practical experience and collaboration', 'exp.lead': 'Experiences presented based on available portfolio information and provided professional context. Items without full validation are marked for confirmation.',
            'exp.type.collab': 'Collaboration', 'exp.type.freelance': 'Freelance', 'exp.type.entrepreneur': 'Entrepreneurship', 'exp.type.design': 'Design', 'exp.more': 'View details →',
            'exp.ilungi.date': 'Current', 'exp.ilungi.role': 'Collaborator / Software Developer — ILUNGI', 'exp.ilungi.short': 'Ongoing collaboration in software initiatives, digital systems and technology products.', 'exp.ilungi.desc': 'Currently collaborating at ILUNGI, participating in software and digital system initiatives. The work involves development, technical collaboration and support in building solutions oriented to real problems.',
            'exp.ilungi.b1': 'Contribution to software projects focused on business needs.', 'exp.ilungi.b2': 'Exposure to application architecture, API integration and data organization.', 'exp.ilungi.b3': 'Continuous collaboration in a product-oriented, improvement-driven environment.',
            'exp.markingon.date': 'Previous period', 'exp.markingon.role': 'Designer — MarkingOn', 'exp.markingon.short': 'Design work supporting visual communication and digital materials.', 'exp.markingon.desc': 'I worked as a Designer at MarkingOn, contributing to visual materials and digital communication support. Period, scope and specific deliverables should be confirmed for detailed external publication.', 'exp.markingon.b1': 'Support in visual design and brand communication.', 'exp.markingon.b2': 'Creation/adaptation of digital materials according to project needs.', 'exp.markingon.b3': 'Collaboration with team for visual and message alignment.', 'exp.verify': 'Additional details available upon request.',
            'exp.freelance.date': '2023 — Present', 'exp.freelance.role': 'Web Development & Digital Solutions', 'exp.freelance.short': 'Independent projects in websites, interfaces and digital solutions.', 'exp.freelance.desc': 'Development of websites, interfaces, prototypes and digital solutions for real needs, with focus on clarity, usability and functional delivery.',
            'exp.freelance.b1': 'Building responsive interfaces with HTML, CSS, JavaScript and React.', 'exp.freelance.b2': 'Supporting digital product structuring and online presence.', 'exp.freelance.b3': 'Communicating with stakeholders and adapting to practical requirements.',
            'exp.pense.date': '2022 — Present', 'exp.pense.role': 'Founder — Pense Lógico', 'exp.pense.short': 'Technology initiative in software, design, AI and training.', 'exp.pense.desc': 'Technology initiative focused on digital solutions, training and technology products. Founded after a six-month PLP exchange final project, with a vision to serve Angola and international markets.',
            'exp.pense.b1': 'Defining vision, services and product direction.', 'exp.pense.b2': 'Developing digital projects and technical/educational content.', 'exp.pense.b3': 'Exploring opportunities in software, AI, design and training.',
            'services.eyebrow': 'What I do', 'services.title': 'Services and areas of contribution', 'services.lead': 'Areas where I can contribute with development, technical design and practical implementation of digital solutions.',
            'services.web.title': 'Web Development', 'services.web.desc': 'Responsive websites and web applications focused on performance, clarity and user experience.',
            'services.api.title': 'APIs & Backend', 'services.api.desc': 'API integration, business logic and backend support for digital products.',
            'services.ui.title': 'UI/UX Implementation', 'services.ui.desc': 'Implementing consistent, accessible interfaces aligned with product goals.',
            'services.db.title': 'Databases', 'services.db.desc': 'Relational modeling, SQL and data organization for applications and management systems.',
            'services.ai.title': 'AI & Automation', 'services.ai.desc': 'Practical exploration and integration of AI in digital workflows, assistants and task automation.',
            'services.delivery.title': 'Delivery & Improvement', 'services.delivery.desc': 'Maintenance, product refinement, deployment and continuous improvement of existing solutions.',
            'projects.eyebrow': 'Selected projects', 'projects.title': 'Work, projects and initiatives', 'projects.lead': 'A curated selection focused on relevance. Enterprise/collaborative projects are presented carefully, without exposing sensitive data or claiming unverified authorship.',
            'live.eyebrow': 'Live projects', 'live.title': 'Products and platforms in production', 'live.lead': 'Explore the digital products I have built and shipped. Use the arrows or drag to browse them all; click any card to open the live version.', 'live.open': 'Open site', 'live.all': 'View all projects',
            'carousel.hint': 'Drag or use the arrows to explore all projects', 'carousel.prev': 'Previous projects', 'carousel.next': 'Next projects',
            'projects.more.eyebrow': 'Other projects', 'projects.more.title': 'Case studies and complementary initiatives', 'projects.more.lead': 'Enterprise and collaborative projects presented as case studies.',
            'live.medpulse.desc': 'Healthcare intelligence platform with traceable indicators, forecasts and decision support for capacity, workforce and patient flow.',
            'live.nexus.desc': 'Autonomous research system combining AI agents, evidence gathering and human oversight in a single investigation workflow.',
            'live.move.desc': 'Taxi ride comparison platform for Luanda: fleet, operators, fares in kwanzas and booking in one place.',
            'live.kwanza.desc': 'Payables management, recurring payments and financial dashboards designed for the Angolan context.',
            'live.sentinela.desc': 'Enterprise operational intelligence with traceable conclusions, evidence and AI-assisted decision-making.',
            'live.elmasico.desc': 'Document services portal: preparation and checking of processes for DNVT, SME, AGT, GUE and registry offices, without queues.',
            'live.etica.desc': 'Ethics and whistleblowing channel with optional anonymity and tracking through a unique protocol.',
            'live.vacina.desc': 'Vaccination system for Angola\'s Ministry of Health, with secure access and patient follow-up.',
            'live.ipel.desc': 'Institutional website for the Polytechnic Institute of Economics of Luanda: courses, gallery, blog and 2026/2027 admissions.',
            'live.arreiou.desc': 'Food e-commerce in Luanda with catalogue, categories and fast delivery at the best price.',
            'live.logicando.desc': 'Educational platform for logical reasoning and programming with learning tracks, challenges and eight languages.',
            'live.culiagente.desc': 'Digital assistant for a gourmet restaurant and supermarket, with menu, reservations, recipes and AI customer service.',
            'live.vessence.desc': 'Website for an aesthetics, massage therapy and wellness studio, with services, gallery and treatment booking.',
            'live.saudesmart.desc': 'Digital healthcare platform in Angola: appointment booking, exams, specialties and integrated clinical follow-up.',
            'live.pluswork.desc': 'Project, task and team management platform. Plan, assign, track deadlines and collaborate with clarity.',
            'projects.filter.all': 'All', 'projects.filter.featured': 'Featured', 'projects.filter.enterprise': 'Enterprise', 'projects.filter.web': 'Web', 'projects.filter.ai': 'AI & Data',
            'projects.caseStudy': 'Case study', 'projects.viewRepos': 'View repositories', 'projects.tag.needsVerification': 'Needs verification', 'projects.tag.inProgress': 'In progress', 'projects.tag.learning': 'Learning',
            'projects.salya.cat': 'Enterprise System / Fintech', 'projects.salya.desc': 'Payroll receipt and processing management platform. Investigated from provided context and related public repository; individual contribution requires confirmation.',
            'projects.toknow.cat': 'Compliance / Due Diligence', 'projects.toknow.desc': 'Enterprise platform for supplier/client evaluation, organizational risk and approval workflows. Technical details and authorship must be validated.',
            'projects.gestora.cat': 'Human Resources Management', 'projects.gestora.desc': 'Management system with organizational modules. Public gestorav2 repository indicates React/TypeScript and Java/API artifacts; further technical validation needed.',
            'projects.kwanzapay.cat': 'Digital Product / Finance', 'projects.kwanzapay.desc': 'Product in development focused on simplifying financial management and payment control. Presented as an own project/product, not a closed commercial client.',
            'projects.intra.cat': 'Internal System / Web App', 'projects.intra.desc': 'Intranet and internal system initiatives (IMEL/SIG/Intranet) visible in public repositories, focused on information organization and internal workflows.',
            'projects.ai.cat': 'AI / Learning', 'projects.ai.desc': 'Academic projects and labs on AI workflow, responsible AI, sustainability and Python experimentation — useful as evidence of practical learning.',
            'projects.atlas.cat': 'AI / Education', 'projects.atlas.desc': 'Initiative mentioned on the public tIILUNGI profile, focused on AI agents for education. Details, maturity and contribution should be confirmed before detailed external presentation.', 'projects.viewOrg': 'View tIILUNGI profile',
            'edu.eyebrow': 'Education', 'edu.title': 'Education, certifications and continuous learning', 'edu.lead': 'My foundation combines technical training, ongoing university studies and practical learning on recognized platforms. I only include certifications and training I can support with evidence or verifiable context.',
            'edu.academicTitle': 'Academic education', 'edu.academic1': '<strong>Bachelor\'s Degree in Computer Engineering and Information Systems</strong> — 1st year (ongoing).', 'edu.academic2': '<strong>Secondary education completed</strong> / technical training in IT Management — IMEL. ',
            'edu.certsTitle': 'Certifications and training', 'edu.cert1': '<strong>AI-102: Azure AI Engineer</strong> — Microsoft (Jan 2026, as per previous portfolio).', 'edu.cert2': '<strong>NLW Pocket Fullstack</strong> — Rocketseat (Oct 2025).', 'edu.cert3': '<strong>Cloud DevOps Immersion / Discover / Python / NLW Agents</strong> — Alura & Rocketseat.', 'edu.cert4': '<strong>Cybersecurity</strong> — XPSec Security (Dark Web and Privacy; Buffer Overflow for Pentesters).', 'edu.verify': 'Summarized list. You can find all certifications and full details on my <a href="https://linkedin.com/in/ebenezer-vilola-0b1377287" target="_blank" rel="noopener noreferrer" style="color:#fff;text-decoration:underline">LinkedIn</a>.', 'edu.linkedin': 'View LinkedIn', 'edu.github': 'View GitHub', 'edu.githubTiilungi': 'View GitHub (tIILUNGI)', 'edu.cv': 'Download CV (PDF)',
            'stack.eyebrow': 'Technical skills', 'stack.title': 'Stack & tools', 'stack.lead': 'Technologies I use and learn, presented in a carousel with their logos.', 'stack.note': 'Representative list of technologies I use/learn most. Full details and context on LinkedIn/CV.',
            'stack.lang': 'Languages', 'stack.frontend': 'Frontend', 'stack.backend': 'Backend & Data', 'stack.ai': 'AI, DevOps & Tools',
            'level.practical': 'Practical experience', 'level.working': 'Working knowledge', 'level.familiar': 'Familiarity / to validate', 'level.learning': 'Currently learning',
            'faq.eyebrow': 'FAQ', 'faq.title': 'Frequently asked questions',
            'faq.q1': 'What is your current professional focus?', 'faq.a1': 'I work as a Software Developer focused on full-stack development, digital systems and practical AI integration. My goal is to build useful, reliable solutions aligned with real business and social problems.',
            'faq.q2': 'What kind of projects and teams are you looking for?', 'faq.a2': 'I look for projects where I can contribute with web development, APIs, databases, enterprise systems and AI-enabled solutions. I value teams with clear communication, good engineering and product focus.',
            'faq.q3': 'How do you work on a project?', 'faq.a3': 'I start by understanding the problem and context, then organize requirements, propose a solution, implement with continuous validation and document what is needed. I prioritize clarity, quality and incremental delivery.',
            'faq.q4': 'Are you available for remote, freelance or international collaboration?', 'faq.a4': 'Yes. I am open to remote opportunities, freelance work, international collaborations, hackathons and technology partnerships, as long as scope and expectations are well defined.', 'faq.q5': 'How can I verify your certifications and experience?', 'faq.a5': 'You can check my <a href="https://linkedin.com/in/ebenezer-vilola-0b1377287" target="_blank" rel="noopener noreferrer">LinkedIn</a>, GitHub profiles (<a href="https://github.com/ebenezer412" target="_blank" rel="noopener noreferrer">@ebenezer412</a> and <a href="https://github.com/tIILUNGI" target="_blank" rel="noopener noreferrer">@tIILUNGI</a>), and request my CV or additional evidence through direct contact.',
            'contact.eyebrow': 'Contact', 'contact.title': "Let's build something useful", 'contact.lead': 'Open to software development opportunities, professional collaboration, freelance, hackathons and technology partnerships.',
            'contact.name': 'Name', 'contact.email': 'Email', 'contact.message': 'Message', 'contact.send': 'Send message', 'contact.whatsapp': 'WhatsApp',
            'contact.direct': 'Direct contact', 'contact.locationLabel': 'Location:', 'contact.locationValue': 'Maianga, Luanda — Angola', 'contact.emailLabel': 'Email:', 'contact.phoneLabel': 'Phone/WhatsApp:', 'contact.cvNote': 'CV available in PT and EN. The button automatically switches based on the selected language.',
            'footer.tagline': 'Ebenezer Constantino Vilola Cangando — Software Developer | AI & Systems', 'footer.links': 'Links', 'footer.cv': 'Download CV', 'footer.availability': 'Availability', 'footer.availabilityText': 'Open to software development opportunities, collaboration, freelance and technology initiatives.', 'footer.rights': 'All rights reserved.',
            'modal.edu.title': 'Education', 'modal.edu.p1': 'Technical training in IT Management at IMEL, with foundations in programming logic, systems analysis and databases.', 'modal.edu.p2': 'I am currently in the 1st year of a Bachelor\'s degree in Computer Engineering and Information Systems.',
            'modal.exp.title': 'Experience', 'modal.exp.p1': 'Practical experience in web projects, collaboration in software initiatives and freelance activities. Part of the mentioned enterprise experience requires validation of dates, scope and responsibilities.', 'modal.exp.p2': 'The focus has been learning fast, delivering real value and improving in development, product and collaboration practices.',
            'modal.certs.title': 'Certifications',
            'modal.startup.p1': 'Pense Lógico is a technology initiative founded by Ebenezer Vilola, originating from a six-month PLP exchange final project (2022). It operates in software development, websites/platforms, AI, design and technology training.', 'modal.startup.p2': 'The vision is to serve Angola and international markets with practical digital solutions. This section describes the entrepreneurial initiative and should not be confused with the personal portfolio.', 'modal.startup.cta': 'Discuss a project',
            'chip.ongoing': 'Ongoing degree', 'close': 'Close',
            'case.overview': 'Overview:', 'case.problem': 'Problem:', 'case.solution': 'Solution:', 'case.tech': 'Technologies (verified in public repo):', 'case.role': 'My role:', 'case.status': 'Status:', 'case.needsVerification': 'Contribution details available upon request.', 'case.sensitive': 'No sensitive data, credentials, private production URLs or employee information should be exposed.',
            'case.salya.overview': 'Payroll receipt/processing management system for the Angolan context. Public tIILUNGI/SALYA repository indicates a React + TypeScript + Tailwind app with employee, processing, leave, reports and compliance modules.', 'case.salya.problem': 'Manual or fragmented payroll management increases errors, operational time and inconsistency risk.', 'case.salya.solution': 'Centralized platform for employee management, payroll processing, reports and administrative artifacts.', 'case.salya.status': 'Public repository exists; product/deployment status evolving.',
            'case.toknow.overview': 'Compliance and due diligence platform for supplier/client evaluation, organizational risk and approval workflows.', 'case.toknow.problem': 'Evaluation and compliance processes can be scattered, slow and hard to audit.', 'case.toknow.solution': 'System with structured evaluation workflows, entity management, reports and decision support.', 'case.toknow.status': 'Information provided in brief; implementation and stack must be verified in source code/authorized private repos.',
            'case.gestora.overview': 'System oriented to organizational/human resources management. Public tIILUNGI/gestorav2 repository includes React+TypeScript frontend and Java/API backend artifacts.', 'case.gestora.problem': 'People, department and internal workflow management requires centralization, permissions and traceability.', 'case.gestora.solution': 'Application with management modules, authentication and organizational workflows, supported by API and database.', 'case.gestora.status': 'Public repository with documentation; production maturity evolving.',
            'case.kwanza.overview': 'Digital product in development to simplify financial management and payment control, focused on visual clarity and practical usefulness.', 'case.kwanza.problem': 'Small businesses and users need simple, accessible financial control adapted to the local context.', 'case.kwanza.solution': 'Application with registration, tracking and visualization flows for payments/finances.', 'case.kwanza.role': 'Own project/product in evolution; define responsibilities and milestones before detailed external presentation.', 'case.kwanza.status': 'In evolution / product validation.'
        }
    };

    var currentLang = localStorage.getItem('evc-lang') || 'pt';

    function applyLang(lang) {
        currentLang = lang;
        localStorage.setItem('evc-lang', lang);
        document.documentElement.lang = lang === 'en' ? 'en' : 'pt';
        var dict = i18n.en;
        $('[data-i18n]', true).forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (lang === 'en' && dict[key]) el.innerHTML = dict[key];
            else if (el.dataset.pt) el.innerHTML = el.dataset.pt;
        });
        $('[data-i18n-aria]', true).forEach(function (el) {
            var key = el.getAttribute('data-i18n-aria');
            var val = lang === 'en' ? (dict[key] || el.getAttribute('aria-label')) : (el.dataset.ptAria || el.getAttribute('aria-label'));
            if (val) el.setAttribute('aria-label', val);
        });
        $('.lang-btn', true).forEach(function (btn) {
            var active = btn.getAttribute('data-lang') === lang;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        // meta
        if (lang === 'en') {
            document.title = 'Ebenezer Vilola | Software Developer, AI & Systems';
            setMeta('description', 'Ebenezer Vilola — Software Developer based in Luanda, Angola. I build software, digital platforms and intelligent solutions with web technologies, APIs, databases and AI.');
            setMetaProp('og:locale', 'en_US');
            setMetaProp('og:title', 'Ebenezer Vilola | Software Developer, AI & Systems');
            setMetaProp('og:description', 'Building software, digital systems and intelligent solutions to solve real-world problems.');
            setMeta('twitter:title', 'Ebenezer Vilola | Software Developer, AI & Systems', true);
            setMeta('twitter:description', 'Building software, digital systems and intelligent solutions to solve real-world problems.', true);
        } else {
            document.title = 'Ebenezer Vilola | Software Developer, AI & Systems';
            setMeta('description', 'Ebenezer Vilola — Software Developer em Luanda, Angola. Desenvolvo software, plataformas digitais e soluções inteligentes com tecnologias web, APIs, bases de dados e IA.');
            setMetaProp('og:locale', 'pt_AO');
            setMetaProp('og:title', 'Ebenezer Vilola | Software Developer, AI & Systems');
            setMetaProp('og:description', 'Construindo software, sistemas digitais e soluções inteligentes para resolver problemas reais.');
            setMeta('twitter:title', 'Ebenezer Vilola | Software Developer, AI & Systems', true);
            setMeta('twitter:description', 'Construindo software, sistemas digitais e soluções inteligentes para resolver problemas reais.', true);
        }
        var cvHref = lang === 'en' ? 'assets/CV_Ebenezer_Vilola_EN.pdf' : 'assets/CV_Ebenezer_Vilola_PT.pdf';
        document.querySelectorAll('.js-cv-link').forEach(function(a){ a.setAttribute('href', cvHref); });
        var typed = document.querySelector('.typed');
        if (typed) {
            var items = lang === 'en'
                ? ['Ebenezer Vilola','Software Developer','Full-Stack Developer','AI & Systems Builder','Digital Solutions Creator']
                : ['Ebenezer Vilola','Software Developer','Full-Stack Developer','AI & Systems Builder','Criador de Soluções Digitais'];
            typed.setAttribute('data-typed-items', items.join(','));
            if (window.__restartTyped) window.__restartTyped(items);
        }
        document.querySelectorAll('[data-i18n-page-title]').forEach(function(el){ el.textContent = lang==='en' ? el.getAttribute('data-i18n-page-title') : (el.dataset.ptTitle || el.textContent); });
        document.querySelectorAll('[data-i18n-page-sub]').forEach(function(el){ el.textContent = lang==='en' ? el.getAttribute('data-i18n-page-sub') : (el.dataset.ptSub || el.textContent); });
    }
    function setMeta(name, content, attrName) {
        var m = document.querySelector('meta[' + (attrName ? 'name' : 'name') + '="' + name + '"]');
        if (m) m.setAttribute('content', content);
    }
    function setMetaProp(prop, content) {
        var m = document.querySelector('meta[property="' + prop + '"]');
        if (m) m.setAttribute('content', content);
    }

    // store original PT text
    $('[data-i18n]', true).forEach(function (el) { el.dataset.pt = el.innerHTML; });
    $('[data-i18n-aria]', true).forEach(function (el) { el.dataset.ptAria = el.getAttribute('aria-label') || ''; });
    $('[data-i18n-page-title]', true).forEach(function(el){ el.dataset.ptTitle = el.textContent; });
    $('[data-i18n-page-sub]', true).forEach(function(el){ el.dataset.ptSub = el.textContent; });

    $('.lang-btn', true).forEach(function (btn) {
        btn.addEventListener('click', function () { applyLang(btn.getAttribute('data-lang')); });
    });
    applyLang(currentLang);


    // Scroll animations
    var animEls = $('[data-anim]', true);
    if ('IntersectionObserver' in window && animEls.length) {
        var animObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var el = entry.target;
                el.style.transitionDelay = (parseInt(el.getAttribute('data-delay') || '0', 10)) + 'ms';
                el.classList.add('aos-animate');
                animObs.unobserve(el);
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
        animEls.forEach(function (el) { animObs.observe(el); });
    } else { animEls.forEach(function (el) { el.classList.add('aos-animate'); }); }

    // Navbar + scrollspy
    var navbar = $('#navbar'), backTop = $('#backTop');
    var scrollLinks = $('#navList a.scroll', true).map(function (link) {
        var hash = link.getAttribute('href');
        return (hash && hash.charAt(0) === '#') ? { link: link, section: $(hash) } : null;
    }).filter(Boolean);
    function onScroll() {
        var st = window.pageYOffset || document.documentElement.scrollTop;
        if (navbar) navbar.classList.toggle('navbar-scrolled', st > 100);
        if (backTop) backTop.classList.toggle('active', st > 100);
        if (!scrollLinks.length) return;
        var pos = st + 200;
        scrollLinks.forEach(function (item) {
            if (!item.section) return;
            var top = item.section.offsetTop, h = item.section.offsetHeight;
            item.link.classList.toggle('active', pos >= top && pos < top + h);
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('load', onScroll); onScroll();

    var navToggle = $('#navToggle');
    function closeNav() { document.body.classList.remove('nav-open'); if (navToggle) navToggle.setAttribute('aria-expanded', 'false'); }
    if (navToggle) navToggle.addEventListener('click', function () {
        var open = document.body.classList.toggle('nav-open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $('#navList a', true).forEach(function (link) {
        link.addEventListener('click', function (e) {
            var hash = link.getAttribute('href');
            if (hash && hash.charAt(0) === '#') {
                var target = $(hash);
                if (target) { e.preventDefault(); closeNav(); window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' }); history.pushState(null, '', hash); }
            } else { closeNav(); }
        });
    });
    if (backTop) backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    // Hero slideshow (lazy-load slide backgrounds to keep first paint fast)
    var heroSlides = $('.hero-slide', true);
    if (heroSlides.length > 1) {
        var si = 0;
        function ensureSlideBg(slide) {
            var bg = slide && slide.getAttribute('data-bg');
            if (bg) { slide.style.backgroundImage = "url('" + bg + "')"; slide.removeAttribute('data-bg'); }
        }
        // Load the next slide image ahead of time; others load when needed.
        ensureSlideBg(heroSlides[1]);
        var heroTimer = null;
        function startHero() {
            if (heroTimer) return;
            heroTimer = setInterval(function () {
                heroSlides[si].classList.remove('active');
                si = (si + 1) % heroSlides.length;
                ensureSlideBg(heroSlides[si]);
                ensureSlideBg(heroSlides[(si + 1) % heroSlides.length]);
                heroSlides[si].classList.add('active');
            }, 5000);
        }
        function stopHero() { if (heroTimer) { clearInterval(heroTimer); heroTimer = null; } }
        document.addEventListener('visibilitychange', function () { document.hidden ? stopHero() : startHero(); });
        startHero();
    }

    // Counters
    var counters = $('.counter', true);
    if ('IntersectionObserver' in window && counters.length) {
        var cObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                cObs.unobserve(entry.target);
                var el = entry.target, target = parseInt(el.getAttribute('data-target'), 10), start = null;
                function step(ts) { if (!start) start = ts; var p = Math.min((ts - start) / 1600, 1); el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target); if (p < 1) requestAnimationFrame(step); }
                requestAnimationFrame(step);
            });
        }, { threshold: 0.6 });
        counters.forEach(function (el) { cObs.observe(el); });
    } else { counters.forEach(function (el) { el.textContent = el.getAttribute('data-target'); }); }

    // Modals with focus trap
    var openModal = null, lastFocus = null;
    function getFocusable(container) { return container.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'); }
    function showModal(id) {
        var m = $(id); if (!m) return;
        closeModals();
        lastFocus = document.activeElement;
        m.classList.add('open'); m.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; openModal = m;
        var focusables = getFocusable(m); if (focusables.length) focusables[0].focus();
    }
    function closeModals() {
        $('.modal.open', true).forEach(function (m) { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); });
        document.body.style.overflow = ''; openModal = null;
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    $('[data-modal-target]', true).forEach(function (btn) { btn.addEventListener('click', function () { showModal(btn.getAttribute('data-modal-target')); }); });
    $('[data-modal-close]', true).forEach(function (el) { el.addEventListener('click', closeModals); });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { closeModals(); closeNav(); }
        if (e.key === 'Tab' && openModal) {
            var focusables = Array.prototype.slice.call(getFocusable(openModal));
            if (!focusables.length) { e.preventDefault(); return; }
            var first = focusables[0], last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });

    // Accordion (buttons)
    document.querySelectorAll('[data-group]').forEach(function (group) {
        group.querySelectorAll('button.toggle, a.toggle').forEach(function (t) {
            t.addEventListener('click', function (e) {
                e.preventDefault();
                var body = t.parentElement.querySelector('.acc-body');
                var wasOpen = t.classList.contains('open');
                group.querySelectorAll('button.toggle, a.toggle').forEach(function (other) {
                    other.classList.remove('open'); other.classList.add('collapsed'); other.setAttribute('aria-expanded', 'false');
                    var ob = other.parentElement.querySelector('.acc-body'); if (ob) ob.style.maxHeight = null;
                });
                if (!wasOpen && body) { t.classList.add('open'); t.classList.remove('collapsed'); t.setAttribute('aria-expanded', 'true'); body.style.maxHeight = body.scrollHeight + 'px'; }
            });
        });
    });
    document.querySelectorAll('.faq-list .toggle.open').forEach(function (t) { var body = t.parentElement.querySelector('.acc-body'); if (body) body.style.maxHeight = body.scrollHeight + 'px'; t.setAttribute('aria-expanded', 'true'); });
    document.querySelectorAll('.faq-list .toggle.collapsed').forEach(function (t) { t.setAttribute('aria-expanded', 'false'); });


    // Typed effect
    (function(){
        var typedEl = document.querySelector('.typed');
        if (!typedEl) return;
        var items = (typedEl.getAttribute('data-typed-items') || '').split(',').map(function(s){return s.trim();}).filter(Boolean);
        var ti=0, ci=0, deleting=false, timer=null;
        function tick(){
            var word = items[ti] || '';
            typedEl.textContent = word.substring(0, ci);
            if (!deleting) {
                if (ci < word.length) { ci++; timer=setTimeout(tick, 90); }
                else { deleting=true; timer=setTimeout(tick, 1800); }
            } else {
                if (ci > 0) { ci--; timer=setTimeout(tick, 45); }
                else { deleting=false; ti=(ti+1)%items.length; timer=setTimeout(tick, 350); }
            }
        }
        window.__restartTyped = function(newItems){
            items = newItems && newItems.length ? newItems : items;
            ti=0; ci=0; deleting=false;
            clearTimeout(timer); tick();
        };
        tick();
    })();

    // Projects carousel (arrows + drag + infinite loop)
    (function () {
        var carousels = $('[data-carousel]', true);
        if (!carousels.length) return;
        carousels.forEach(function (root) {
            var viewport = root.querySelector('.carousel-viewport');
            var track = root.querySelector('.carousel-track');
            var originals = track ? Array.prototype.slice.call(track.children) : [];
            var prev = root.querySelector('[data-carousel-prev]');
            var next = root.querySelector('[data-carousel-next]');
            if (!viewport || !track || originals.length < 2) return;

            var total = originals.length;
            var perView = 4, index = 0, cloneCount = 0;
            var startX = 0, startY = 0, startTransform = 0, dragX = 0;
            var dragging = false, moved = false, jumping = false;

            function getPerView() {
                var w = window.innerWidth;
                if (w <= 720) return 1;
                if (w <= 991) return 2;
                return 4;
            }
            function gapPx() {
                return parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
            }
            function step() {
                var all = track.querySelectorAll('.carousel-item');
                if (!all.length) return 0;
                return all[0].getBoundingClientRect().width + gapPx();
            }
            function build() {
                perView = getPerView();
                cloneCount = Math.min(perView + 1, total);
                track.innerHTML = '';
                var frag = document.createDocumentFragment();
                for (var i = total - cloneCount; i < total; i++) {
                    var c = originals[i].cloneNode(true);
                    c.setAttribute('aria-hidden', 'true');
                    c.dataset.clone = '1';
                    frag.appendChild(c);
                }
                originals.forEach(function (item) {
                    item.removeAttribute('aria-hidden');
                    delete item.dataset.clone;
                    frag.appendChild(item);
                });
                for (var j = 0; j < cloneCount; j++) {
                    var c2 = originals[j].cloneNode(true);
                    c2.setAttribute('aria-hidden', 'true');
                    c2.dataset.clone = '1';
                    frag.appendChild(c2);
                }
                track.appendChild(frag);
                index = cloneCount;
                apply(false);
            }
            function allItems() { return Array.prototype.slice.call(track.querySelectorAll('.carousel-item')); }
            function syncPositions() {
                var items = allItems();
                var vpRect = viewport.getBoundingClientRect();
                var center = vpRect.left + vpRect.width / 2;
                items.forEach(function (item) {
                    item.classList.remove('is-center', 'is-edge-left', 'is-edge-right', 'is-outside');
                    var r = item.getBoundingClientRect();
                    var mid = r.left + r.width / 2;
                    var dist = mid - center;
                    var half = vpRect.width / 2;
                    var norm = dist / (half || 1);
                    if (r.right < vpRect.left - 10 || r.left > vpRect.right + 10) {
                        item.classList.add('is-outside');
                        return;
                    }
                    var visibleCount = getPerView();
                    if (visibleCount <= 2) { item.classList.add('is-center'); return; }
                    if (Math.abs(norm) < 0.28) item.classList.add('is-center');
                    else if (norm < 0) item.classList.add('is-edge-left');
                    else item.classList.add('is-edge-right');
                });
            }
            function apply(animate) {
                var s = step();
                track.style.transition = animate === false ? 'none' : 'transform .6s cubic-bezier(.22,.61,.36,1)';
                track.style.transform = 'translate3d(' + (-index * s) + 'px,0,0)';
                if (prev) prev.disabled = false;
                if (next) next.disabled = false;
                syncPositions();
                if (animate === false) requestAnimationFrame(syncPositions);
            }
            function normalize() {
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
            track.addEventListener('transitionend', function (e) {
                if (e.propertyName !== 'transform' || jumping) return;
                normalize();
            });
            function go(dir) { index += dir; apply(); }
            if (prev) prev.addEventListener('click', function () { go(-1); });
            if (next) next.addEventListener('click', function () { go(1); });

            function down(e) {
                if (e.type === 'mousedown' && e.button !== 0) return;
                dragging = true; moved = false; dragX = 0;
                startX = e.clientX; startY = e.clientY;
                startTransform = -index * step();
                root.classList.add('is-dragging');
                viewport.classList.add('is-dragging');
            }
            var rafMove = 0;
            function move(e) {
                if (!dragging) return;
                var dx = e.clientX - startX, dy = e.clientY - startY;
                if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) return;
                if (Math.abs(dx) > 8 || Math.abs(dy) > 8) moved = true;
                dragX = dx;
                if (rafMove) return;
                rafMove = requestAnimationFrame(function () {
                    rafMove = 0;
                    if (!dragging) return;
                    track.style.transform = 'translate3d(' + (startTransform + dragX) + 'px,0,0)';
                });
            }
            function up() {
                if (!dragging) return;
                dragging = false;
                if (rafMove) { cancelAnimationFrame(rafMove); rafMove = 0; }
                root.classList.remove('is-dragging');
                viewport.classList.remove('is-dragging');
                var threshold = Math.min(90, step() * 0.16);
                if (dragX < -threshold) index += 1;
                else if (dragX > threshold) index -= 1;
                dragX = 0;
                apply();
            }
            viewport.addEventListener('pointerdown', down);
            window.addEventListener('pointermove', move);
            window.addEventListener('pointerup', up);
            window.addEventListener('pointercancel', up);
            viewport.addEventListener('dragstart', function (e) { e.preventDefault(); });
            viewport.addEventListener('click', function (e) {
                if (!moved) return;
                e.preventDefault(); e.stopPropagation(); moved = false;
            }, true);

            var resizeTimer;
            window.addEventListener('resize', function () {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(function () { build(); }, 80);
            });
            build();
        });
    })();

    // Project filters
    var filterBtns = $('.filter-btn', true);
    var projectCards = $('.project-card', true);
    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var filter = btn.getAttribute('data-filter');
            filterBtns.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            projectCards.forEach(function (card) {
                var cats = (card.getAttribute('data-category') || '').split(/\s+/);
                var show = filter === 'all' || cats.indexOf(filter) !== -1;
                card.classList.toggle('hidden', !show);
            });
        });
    });

    // Contact form
    var form = $('#contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var msgBox = $('#formMsg');
            var name = $('#name').value.trim();
            var email = $('#email').value.trim();
            var msg = $('#msg').value.trim();
            var validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            if (!name || !email || !msg || !validEmail) {
                msgBox.className = 'form-feedback err';
                msgBox.textContent = currentLang === 'en' ? 'Please fill in all fields correctly.' : 'Por favor preenche todos os campos corretamente.';
                return;
            }
            var subject = encodeURIComponent((currentLang === 'en' ? 'Portfolio contact — ' : 'Contacto do Portfólio — ') + name);
            var body = encodeURIComponent(msg + '\n\n— ' + name + '\nEmail: ' + email);
            msgBox.className = 'form-feedback ok';
            msgBox.textContent = currentLang === 'en' ? 'Opening your email client... Thank you for reaching out!' : 'A abrir o teu cliente de email... Obrigado pelo contacto!';
            window.location.href = 'mailto:ebenezervilola@gmail.com?subject=' + subject + '&body=' + body;
        });
    }

    var yearEl = $('#year'); if (yearEl) yearEl.textContent = new Date().getFullYear();
})();