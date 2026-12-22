(() => {
  'use strict';

  const translations = {
    en: {
      pageTitle: 'Tiago Tescaro — Senior Full Stack Engineer & Adobe Commerce Specialist',
      skip: 'Skip to main content',
      'nav.about': 'Summary',
      'nav.experience': 'Experience',
      'nav.skills': 'Skills',
      'nav.credentials': 'Credentials',
      'nav.contact': 'Contact',
      'nav.print': 'PDF',
      'nav.printFull': 'Save / Print PDF',
      'nav.switchLang': 'Português',
      'hero.eyebrow': 'Senior Full Stack Engineer · Adobe Commerce Specialist',
      'hero.lead':
        'E-commerce Solutions Architect and Tech Lead with 15+ years of experience building high-performance Adobe Commerce / Magento 2 ecosystems, Node.js & React applications, and enterprise SAP ERP integrations.',
      'hero.location': 'Tatuí, SP, Brazil · Remote Worldwide',
      'hero.languages': 'English & Portuguese',
      'hero.emailCta': 'Email Me',
      'hero.availability': 'Global Remote',
      'about.index': '01 / Summary',
      'about.title': 'Executive Profile',
      'about.prose':
        'With over 15 years of software engineering experience, I specialize in designing, scaling, and optimizing enterprise e-commerce ecosystems. My track record bridges deep PHP and Adobe Commerce / Magento 2 mastery with modern full-stack architectures in Node.js, React, and Next.js—delivering resilient storefronts, cloud deployments, and mission-critical ERP and marketplace integrations.',
      'about.card1.kicker': 'International Delivery',
      'about.card1.title': 'Adobe Commerce Cloud & Magento 2',
      'about.card1.text':
        'Senior Magento Full Stack Developer at Wagento Commerce (USA), leading custom module engineering, catalog and EAV extensions, and Adobe Commerce Cloud optimizations for global merchants.',
      'about.card2.kicker': 'Systems Architecture',
      'about.card2.title': 'Enterprise ERP & Middleware Engineering',
      'about.card2.text':
        'Architecting custom Node.js, Express, and Next.js middleware for Belt Nutrition to synchronize Magento 2 operations reliably with SAP ERP, alongside CI/CD and infrastructure management.',
      'exp.index': '02 / Experience',
      'exp.title': 'Professional Journey',
      'exp.r1.role': 'Full Stack Engineer & Integration Lead',
      'exp.r1.date': 'AUG 2024 — PRESENT',
      'exp.r1.company': 'Belt Nutrition · Brazil',
      'exp.r1.b1':
        'Architecting and maintaining a custom Node.js, Express, and Next.js middleware platform bridging Magento 2 and SAP ERP.',
      'exp.r1.b2':
        'Managing cloud server infrastructure, automated CI/CD pipelines, and reliable production deployments.',
      'exp.r2.role': 'Senior Magento Full Stack Developer',
      'exp.r2.date': 'MAY 2022 — PRESENT',
      'exp.r2.company': 'Wagento Commerce · Minnesota, USA (Remote)',
      'exp.r2.b1':
        'Developing custom Magento 2 modules and optimizing Adobe Commerce Cloud deployments for international storefronts.',
      'exp.r2.b2':
        'Extending Catalog, EAV, and Attribute data models to support complex multi-storefront business rules.',
      'exp.r2.b3':
        'Building and maintaining REST and GraphQL APIs powering critical third-party integrations.',
      'exp.r3.role': 'Magento Technical Lead',
      'exp.r3.date': 'JUN 2021 — APR 2022',
      'exp.r3.company': 'DIGITAL HUB — Adobe Solution Partner',
      'exp.r3.summary':
        'Led the engineering delivery team across enterprise Adobe Commerce projects, overseeing full-stack implementation standards and AWS architectural decisions.',
      'exp.r4.role': 'Magento Developer',
      'exp.r4.date': 'SEP 2018 — MAY 2022',
      'exp.r4.company': 'B2W Digital · São Paulo, Brazil',
      'exp.r4.summary':
        'Built high-performance marketplace integrations via SkyHub and maintained large-scale Magento 1 and Magento 2 platforms.',
      'exp.r5.role': 'Senior PHP Developer',
      'exp.r5.summary':
        'Full-cycle web application development in PHP, relational database modeling, and custom business systems.',
      'exp.r6.role': 'PHP Developer',
      'exp.r6.summary':
        'Developed and maintained web platforms, backend business logic, and SQL databases.',
      'exp.showMore': 'View earlier roles (2010 — 2018)',
      'exp.showLess': 'Hide earlier roles',
      'skills.index': '03 / Capabilities',
      'skills.title': 'Technical Toolkit',
      'skills.g1': 'Frontend & Languages',
      'skills.g2': 'Backend & Commerce',
      'skills.g3': 'Infrastructure & Data',
      'skills.sap': 'SAP ERP Integrations',
      'cred.index': '04 / Credentials',
      'cred.title': 'Education & Certifications',
      'cred.eduTitle': 'Education',
      'cred.edu1.name': 'Postgraduate Degree in Database Management',
      'cred.edu2.name': 'Associate Degree in Systems Analysis and Development',
      'cred.certTitle': 'Certifications',
      'contact.index': '05 / Contact',
      'contact.title': "Let's Connect",
      'contact.lead':
        'Based in Tatuí, São Paulo, Brazil (UTC-3), collaborating remotely with teams worldwide. Reach out via email, LinkedIn, GitHub, or WhatsApp.',
      'contact.phone': 'Phone / WhatsApp',
      'contact.copyEmail': 'Copy email address',
      'contact.copied': 'Copied to clipboard',
      'footer.location': 'Tatuí, SP, Brazil',
      'footer.top': 'Back to top',
    },
    pt: {
      pageTitle: 'Tiago Tescaro — Engenheiro Full Stack Sênior & Especialista Adobe Commerce',
      skip: 'Ir para o conteúdo principal',
      'nav.about': 'Resumo',
      'nav.experience': 'Experiência',
      'nav.skills': 'Habilidades',
      'nav.credentials': 'Formação',
      'nav.contact': 'Contato',
      'nav.print': 'PDF',
      'nav.printFull': 'Salvar / Imprimir PDF',
      'nav.switchLang': 'English',
      'hero.eyebrow': 'Engenheiro Full Stack Sênior · Especialista Adobe Commerce',
      'hero.lead':
        'Arquiteto de Soluções de E-commerce e Tech Lead com mais de 15 anos de experiência construindo ecossistemas Adobe Commerce / Magento 2 de alta performance, aplicações Node.js & React e integrações corporativas com SAP ERP.',
      'hero.location': 'Tatuí, SP, Brasil · Remoto Global',
      'hero.languages': 'Inglês & Português',
      'hero.emailCta': 'Enviar E-mail',
      'hero.availability': 'Remoto Global',
      'about.index': '01 / Resumo',
      'about.title': 'Perfil Executivo',
      'about.prose':
        'Com mais de 15 anos de experiência em engenharia de software, atuo na arquitetura, evolução e otimização de ecossistemas de e-commerce de alta escala. Combino domínio profundo de PHP e Adobe Commerce / Magento 2 com stacks modernos em Node.js, React e Next.js — entregando lojas resilientes, deploys em nuvem e integrações críticas com ERPs e marketplaces.',
      'about.card1.kicker': 'Atuação Internacional',
      'about.card1.title': 'Adobe Commerce Cloud & Magento 2',
      'about.card1.text':
        'Desenvolvedor Magento Full Stack Sênior na Wagento Commerce (EUA), atuando no desenvolvimento de módulos customizados, extensões de Catálogo/EAV e otimizações em Adobe Commerce Cloud para clientes internacionais.',
      'about.card2.kicker': 'Arquitetura de Sistemas',
      'about.card2.title': 'Integrações ERP & Middleware Corporativo',
      'about.card2.text':
        'Arquitetura e desenvolvimento de middleware customizado em Node.js, Express e Next.js para a Belt Nutrition integrando Magento 2 ao SAP ERP, além da gestão de infraestrutura e pipelines de CI/CD.',
      'exp.index': '02 / Experiência',
      'exp.title': 'Trajetória Profissional',
      'exp.r1.role': 'Engenheiro Full Stack & Líder de Integrações',
      'exp.r1.date': 'AGO 2024 — ATUAL',
      'exp.r1.company': 'Belt Nutrition · Brasil',
      'exp.r1.b1':
        'Arquitetura e evolução de middleware customizado em Node.js, Express e Next.js integrando Magento 2 ao SAP ERP.',
      'exp.r1.b2':
        'Gestão de infraestrutura em nuvem, pipelines automatizados de CI/CD e deploys em produção.',
      'exp.r2.role': 'Desenvolvedor Magento Full Stack Sênior',
      'exp.r2.date': 'MAI 2022 — ATUAL',
      'exp.r2.company': 'Wagento Commerce · Minnesota, EUA (Remoto)',
      'exp.r2.b1':
        'Desenvolvimento de módulos customizados em Magento 2 e otimização de ambientes Adobe Commerce Cloud para lojas internacionais.',
      'exp.r2.b2':
        'Extensão de modelos de Catálogo, EAV e Atributos para regras de negócio complexas em múltiplas lojas.',
      'exp.r2.b3':
        'Construção e manutenção de APIs REST e GraphQL para integrações críticas com sistemas de terceiros.',
      'exp.r3.role': 'Líder Técnico Magento',
      'exp.r3.date': 'JUN 2021 — ABR 2022',
      'exp.r3.company': 'DIGITAL HUB — Adobe Solution Partner',
      'exp.r3.summary':
        'Liderança técnica do time de entrega em projetos corporativos de Adobe Commerce, conduzindo padrões full-stack e decisões arquiteturais em AWS.',
      'exp.r4.role': 'Desenvolvedor Magento',
      'exp.r4.date': 'SET 2018 — MAI 2022',
      'exp.r4.company': 'B2W Digital · São Paulo, Brasil',
      'exp.r4.summary':
        'Desenvolvimento de integrações de alta performance com marketplaces via SkyHub e manutenção de plataformas Magento 1 e Magento 2.',
      'exp.r5.role': 'Desenvolvedor PHP Sênior',
      'exp.r5.summary':
        'Desenvolvimento completo de aplicações web em PHP, modelagem de bancos de dados relacionais e sistemas corporativos sob medida.',
      'exp.r6.role': 'Desenvolvedor PHP',
      'exp.r6.summary':
        'Desenvolvimento e manutenção de plataformas web, regras de negócio backend e bancos de dados SQL.',
      'exp.showMore': 'Ver experiências anteriores (2010 — 2018)',
      'exp.showLess': 'Ocultar experiências anteriores',
      'skills.index': '03 / Competências',
      'skills.title': 'Stack Técnico',
      'skills.g1': 'Frontend & Linguagens',
      'skills.g2': 'Backend & E-commerce',
      'skills.g3': 'Infraestrutura & Dados',
      'skills.sap': 'Integrações SAP ERP',
      'cred.index': '04 / Formação',
      'cred.title': 'Educação & Certificações',
      'cred.eduTitle': 'Formação Acadêmica',
      'cred.edu1.name': 'Pós-graduação em Gestão de Banco de Dados',
      'cred.edu2.name': 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      'cred.certTitle': 'Certificações',
      'contact.index': '05 / Contato',
      'contact.title': 'Vamos Conversar',
      'contact.lead':
        'Baseado em Tatuí, São Paulo, Brasil (UTC-3), atuando remotamente com equipes no Brasil e no exterior. Entre em contato por e-mail, LinkedIn, GitHub ou WhatsApp.',
      'contact.phone': 'Telefone / WhatsApp',
      'contact.copyEmail': 'Copiar endereço de e-mail',
      'contact.copied': 'Copiado para a área de transferência',
      'footer.location': 'Tatuí, SP, Brasil',
      'footer.top': 'Voltar ao topo',
    },
  };

  let currentLang = 'en';
  let rolesExpanded = false;

  // Dynamic footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Apply language
  function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;
    currentLang = lang;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Update show-more label according to expansion state
    const showMoreLabel = document.getElementById('show-more-label');
    if (showMoreLabel) {
      showMoreLabel.textContent = rolesExpanded ? dict['exp.showLess'] : dict['exp.showMore'];
    }

    // Update language toggle button text (shows the opposite language to switch to)
    const nextCode = lang === 'en' ? 'PT' : 'EN';
    const desktopLabel = document.getElementById('lang-toggle-label');
    const mobileLabel = document.getElementById('lang-toggle-mobile-label');
    const desktopBtn = document.getElementById('lang-toggle');
    if (desktopLabel) desktopLabel.textContent = nextCode;
    if (mobileLabel) mobileLabel.textContent = nextCode;
    const printBtn = document.getElementById('print-btn');
    if (desktopBtn) {
      desktopBtn.setAttribute(
        'aria-label',
        lang === 'en' ? 'Switch language to Portuguese' : 'Mudar idioma para Inglês'
      );
    }
    if (printBtn) {
      printBtn.setAttribute(
        'aria-label',
        lang === 'en' ? 'Print or save resume as PDF' : 'Imprimir ou salvar currículo em PDF'
      );
    }
  }

  function toggleLanguage() {
    applyLanguage(currentLang === 'en' ? 'pt' : 'en');
  }

  document.getElementById('lang-toggle')?.addEventListener('click', toggleLanguage);
  document.getElementById('lang-toggle-mobile')?.addEventListener('click', () => {
    toggleLanguage();
    closeMobileMenu();
  });

  // Print / Save PDF
  function triggerPrint() {
    window.print();
  }

  document.getElementById('print-btn')?.addEventListener('click', triggerPrint);
  document.getElementById('print-btn-mobile')?.addEventListener('click', () => {
    closeMobileMenu();
    triggerPrint();
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');

  function setMobileMenu(open) {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.toggle('is-open', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    iconMenu?.toggleAttribute('hidden', open);
    iconClose?.toggleAttribute('hidden', !open);
  }

  function closeMobileMenu() {
    setMobileMenu(false);
  }

  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = mobileMenu?.classList.contains('is-open');
    setMobileMenu(!isOpen);
  });

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMobileMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });

  // Earlier Experience Toggle
  const showMoreBtn = document.getElementById('show-more-roles');
  const showMoreLabel = document.getElementById('show-more-label');
  const extraItems = document.querySelectorAll('.timeline-item--extra');

  showMoreBtn?.addEventListener('click', () => {
    rolesExpanded = !rolesExpanded;
    extraItems.forEach((item) => item.classList.toggle('is-hidden', !rolesExpanded));
    showMoreBtn.setAttribute('aria-expanded', String(rolesExpanded));
    if (showMoreLabel) {
      const dict = translations[currentLang];
      showMoreLabel.textContent = rolesExpanded ? dict['exp.showLess'] : dict['exp.showMore'];
    }
  });

  // Copy Email Button
  const copyBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');
  let feedbackTimer = null;

  copyBtn?.addEventListener('click', async () => {
    const email = 'tiago.tescaro@hotmail.com';
    try {
      await navigator.clipboard.writeText(email);
      if (copyFeedback) {
        copyFeedback.classList.add('is-visible');
        window.clearTimeout(feedbackTimer);
        feedbackTimer = window.setTimeout(() => {
          copyFeedback.classList.remove('is-visible');
        }, 2200);
      }
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  // Active Navigation Highlight via IntersectionObserver
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );

    observedSections.forEach((section) => observer.observe(section));
  }
})();
