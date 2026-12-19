// --- 1. DADOS DE TRADUÇÃO MULTILINGUE ---
const translations = {
  en: {
    nav_home: "Home", nav_about: "About", nav_skills: "Skills", nav_services: "Services",
    nav_projects: "Projects", nav_contact: "Contact",
    badge_available: "Available for work", btn_hire: "Contact Me",
    hero_subtitle: "Computer Science Student & Developer",
    hero_desc: "Currently in my 3rd year of Computer Science (Graduation in 2028). Focused on software architecture, resilient backend solutions, and modern web development.",
    btn_projects: "View Projects", tech_stack_title: "Main Tech Stack",
    tag_about: "ABOUT ME", title_about: "My Journey",
    about_subtitle: "Computer Science & Software Engineering",
    about_desc: "Currently in the 3rd year of Computer Science (2024-2028). Combining solid theoretical knowledge in algorithms with hands-on practice building high-performance systems.",
    stat_year: "Year of Degree", stat_projects: "Projects Built", stat_grad: "Graduation Year",
    btn_cv: "Download CV", about_card_text: "Focused on solving complex problems using clean code architecture, data optimization, and scalable APIs.",
    tag_skills: "SKILLS", title_skills: "Technical Expertise",
    tab_web: "Web Developer", tab_prog: "Programming Languages", tab_tools: "Tools & Management",
    tag_services: "SERVICES", title_services: "What I Do",
    service1_title: "Modern Web Development", service1_desc: "Responsive, accessible, and fast web applications built with HTML, CSS, JavaScript, and TypeScript.",
    service2_title: "Backend Development & APIs", service2_desc: "High-performance microservices and REST APIs using Python (FastAPI) and Node.js with AWS.",
    service3_title: "Systems & Optimization", service3_desc: "System modeling, efficient C++ algorithms, and complex business workflow automation.",
    link_learn: "Learn More", tag_portfolio: "PORTFOLIO", title_projects: "Recent Projects",
    filter_all: "All", btn_view_project: "View Details",
    modal_problem_title: "Problem / What it is:", modal_solution_title: "Technical Solution:",
    tag_contact: "CONTACT", title_contact: "Get In Touch",
    btn_send: "Send Message", contact_title: "Let's Work Together",
    contact_desc: "Open for opportunities in innovative projects, software engineering, and technical partnerships.",
    filter_web: "Web", filter_backend: "Backend", filter_systems: "Systems",
    project1_title: "Commercial Management & CBM System",
    project1_cat: "Backend & Web",
    project1_thumb: "Logistics & Management",
    project2_title: "AWS Microservices REST API",
    project2_cat: "Cloud & Backend",
    project2_thumb: "FastAPI & AWS",
    project3_title: "C++ Algorithm Engine",
    project3_cat: "Systems & Computing",
    project3_thumb: "C++ Structures",
    p1_title: "Commercial Management System",
    p1_problem: "Complex manual management of inventory, pricing, and transport for large-scale commercial volumes.",
    p1_solution: "Development of an automation platform that performs exact CBM (Cubic Meter) calculations, pricing with included fees, and centralized goods control.",
    p2_title: "Customer Service Platform (FastAPI)",
    p2_problem: "Need for asynchronous processing and automatic scaling for real-time, data-intensive workflows.",
    p2_solution: "Serverless architecture built with FastAPI and deployed on AWS, reducing operational costs and ensuring latency below 50ms.",
    p3_title: "C++ Algorithm Engine",
    p3_problem: "Processing bottlenecks in mathematical operations and sorting large volumes of information.",
    p3_solution: "C++ implementation focused on optimized memory allocation, efficient pointer usage, and advanced dynamic data structures.",
    form_name: "Your Name", form_email: "Your Email", form_subject: "Subject", form_message: "Your message...",
    contact_degree: "Computer Science (2024 - 2028)",
    footer_rights: "All rights reserved."
  },
  pt: {
    nav_home: "Início", nav_about: "Sobre", nav_skills: "Habilidades", nav_services: "Serviços",
    nav_projects: "Projetos", nav_contact: "Contato",
    badge_available: "Disponível para trabalho", btn_hire: "Contato",
    hero_subtitle: "Estudante de Ciência da Computação & Desenvolvedor",
    hero_desc: "Atualmente no 3º ano de Ciência da Computação (Conclusão em 2028). Focado em arquitetura de software, soluções backend resilentes e desenvolvimento web moderno.",
    btn_projects: "Ver Projetos", tech_stack_title: "Tecnologias Principais",
    tag_about: "SOBRE MIM", title_about: "Conheça Minha Trajetória",
    about_subtitle: "Ciência da Computação",
    about_desc: "Cursando o 3º ano da graduação em Ciência da Computação na Universidade Politecnica de Jiangxi, na China(2024-2028). Alinho teoria sólida em algoritmos e sistemas distribuídos à prática no desenvolvimento de soluções de alta performance e automação de processos comerciais.",
    stat_year: "Ano da Licenciatura", stat_projects: "Projetos Criados", stat_grad: "Ano de Conclusão",
    btn_cv: "Baixar CV", about_card_text: "Foco na resolução de problemas complexos através de arquitetura de código limpo, otimização de dados e APIs de alta escala.",
    tag_skills: "HABILIDADES", title_skills: "Especialidades Técnicas",
    tab_web: "Desenvolvedor Web", tab_prog: "Linguagens de Programação", tab_tools: "Ferramentas & Gestão",
    tag_services: "SERVIÇOS", title_services: "O Que Eu Faço",
    service1_title: "Desenvolvimento Web Moderno", service1_desc: "Aplicações frontend responsivas, acessíveis e otimizadas com HTML, CSS, JavaScript e TypeScript.",
    service2_title: "Desenvolvimento Backend & APIs", service2_desc: "Criação de microsserviços e APIs de alta performance com Python (FastAPI) e Node.js integrados à AWS.",
    service3_title: "Sistemas & Otimização", service3_desc: "Modelagem de sistemas, algoritmos eficientes em C++ e automação de fluxos comerciais complexos.",
    link_learn: "Saber Mais", tag_portfolio: "PORTFÓLIO", title_projects: "Projetos Recentes",
    filter_all: "Todos", btn_view_project: "Ver Detalhes",
    modal_problem_title: "Problema / O que é:", modal_solution_title: "Solução Técnica:",
    tag_contact: "CONTATO", title_contact: "Entre em Contato",
    btn_send: "Enviar Mensagem", contact_title: "Vamos Trabalhar Juntos",
    contact_desc: "Em busca de oportunidades para projetos inovadores, engenharia de software e parcerias técnicas.",
    filter_web: "Web", filter_backend: "Backend", filter_systems: "Sistemas",
    project1_title: "Sistema de Gestão Comercial e CBM",
    project1_cat: "Backend & Web",
    project1_thumb: "Logística & Gestão",
    project2_title: "API REST Microsserviços AWS",
    project2_cat: "Cloud & Backend",
    project2_thumb: "FastAPI & AWS",
    project3_title: "Motor de Algoritmos C++",
    project3_cat: "Sistemas & Computação",
    project3_thumb: "C++ Estruturas",
    p1_title: "Sistema de Gestão Comercial",
    p1_problem: "Gerenciamento manual complexo de estoques, precificação e transporte de volumes comerciais de grande escala.",
    p1_solution: "Desenvolvimento de uma plataforma de automação que realiza o cálculo exato de CBM (Volume Métrico), precificação com taxas inclusas e controle centralizado de mercadorias.",
    p2_title: "Customer Service Platform (FastAPI)",
    p2_problem: "Necessidade de processamento assíncrono e dimensionamento automático para fluxos intensivos de dados em tempo real.",
    p2_solution: "Arquitetura serverless utilizando FastAPI implantada em ambiente AWS, reduzindo os custos operacionais e garantindo latência abaixo de 50ms.",
    p3_title: "Motor de Algoritmos C++",
    p3_problem: "Gargalos de processamento em operações matemáticas e ordenação de grandes volumes de informação.",
    p3_solution: "Implementação em C++ focada na alocação otimizada de memória, uso eficiente de ponteiros e estruturas de dados dinâmicas avançadas.",
    form_name: "Seu Nome", form_email: "Seu E-mail", form_subject: "Assunto", form_message: "Sua mensagem...",
    contact_degree: "Ciência da Computação (2024 - 2028)",
    footer_rights: "Todos os direitos reservados."
  },
  fr: {
    nav_home: "Accueil", nav_about: "À propos", nav_skills: "Compétences", nav_services: "Services",
    nav_projects: "Projets", nav_contact: "Contact",
    badge_available: "Disponible pour travailler", btn_hire: "Me Contacter",
    hero_subtitle: "Étudiant en Informatique & Développeur",
    hero_desc: "Actuellement en 3ème année d'Informatique (Diplôme en 2028). Centré sur l'architecture logicielle, les solutions backend et le développement web.",
    btn_projects: "Voir les Projets", tech_stack_title: "Technologies Principales",
    tag_about: "À PROPOS", title_about: "Mon Parcours",
    about_subtitle: "Informatique & Ingénierie Logicielle",
    about_desc: "En 3ème année de licence en Informatique (2024-2028). Alliant des bases solides en algorithmes à la pratique des systèmes haute performance.",
    stat_year: "Année de Licence", stat_projects: "Projets Créés", stat_grad: "Année de Diplôme",
    btn_cv: "Télécharger CV", about_card_text: "Résolution de problèmes complexes via un code propre, l'optimisation des données e des API scalables.",
    tag_skills: "COMPÉTENCES", title_skills: "Expertise Technique",
    tab_web: "Développeur Web", tab_prog: "Langages de Programmation", tab_tools: "Outils & Gestion",
    tag_services: "SERVICES", title_services: "Ce Que Je Fais",
    service1_title: "Développement Web Moderne", service1_desc: "Applications web réactives, accessibles et rapides créées avec HTML, CSS, JavaScript et TypeScript.",
    service2_title: "Développement Backend & API", service2_desc: "Microservices et API haute performance avec Python (FastAPI) et Node.js intégrés à AWS.",
    service3_title: "Systèmes & Optimisation", service3_desc: "Modélisation de systèmes, algorithmes efficaces en C++ et automatisation des processus.",
    link_learn: "En savoir plus", tag_portfolio: "PORTFOLIO", title_projects: "Projets Récents",
    filter_all: "Tous", btn_view_project: "Voir Détails",
    modal_problem_title: "Problème / Description:", modal_solution_title: "Solution Technique:",
    tag_contact: "CONTACT", title_contact: "Contactez-moi",
    btn_send: "Envoyer le message", contact_title: "Travaillons Ensemble",
    contact_desc: "Ouvert aux opportunités pour des projets innovants e l'ingénierie logicielle.",
    filter_web: "Web", filter_backend: "Backend", filter_systems: "Systèmes",
    project1_title: "Système de Gestion Commerciale et CBM",
    project1_cat: "Backend & Web",
    project1_thumb: "Logistique & Gestion",
    project2_title: "API REST Microservices AWS",
    project2_cat: "Cloud & Backend",
    project2_thumb: "FastAPI & AWS",
    project3_title: "Moteur d'Algorithmes C++",
    project3_cat: "Systèmes & Calcul",
    project3_thumb: "Structures C++",
    p1_title: "Système de Gestion Commerciale",
    p1_problem: "Gestion manuelle complexe des stocks, de la tarification et du transport de volumes commerciaux à grande échelle.",
    p1_solution: "Développement d'une plateforme d'automatisation qui calcule avec précision le CBM (volume métrique), la tarification avec taxes incluses et le contrôle centralisé des marchandises.",
    p2_title: "Plateforme de Service Client (FastAPI)",
    p2_problem: "Besoin de traitement asynchrone et de mise à l'échelle automatique pour des flux de données intensifs en temps réel.",
    p2_solution: "Architecture serverless utilisant FastAPI déployée sur AWS, réduisant les coûts d'exploitation et garantissant une latence inférieure à 50 ms.",
    p3_title: "Moteur d'Algorithmes C++",
    p3_problem: "Goulots d'étranglement de traitement dans les opérations mathématiques et le tri de grands volumes d'informations.",
    p3_solution: "Implémentation en C++ axée sur l'allocation mémoire optimisée, l'utilisation efficace des pointeurs et des structures de données dynamiques avancées.",
    form_name: "Votre Nom", form_email: "Votre E-mail", form_subject: "Sujet", form_message: "Votre message...",
    contact_degree: "Informatique (2024 - 2028)",
    footer_rights: "Tous droits réservés."
  },
  zh: {
    nav_home: "首页", nav_about: "关于", nav_skills: "技能", nav_services: "服务",
    nav_projects: "项目", nav_contact: "联系",
    badge_available: "可承接项目 / 随时入职", btn_hire: "联系我",
    hero_subtitle: "计算机科学专业学生 & 软件开发者",
    hero_desc: "目前就读于计算机科学专业大三（2028年毕业）。专注于软件架构、高效后端解决方案和现代Web开发。",
    btn_projects: "查看项目", tech_stack_title: "核心技术栈",
    tag_about: "关于我", title_about: "我的履历",
    about_subtitle: "计算机科学与软件工程",
    about_desc: "计算机科学本科大三在读（2024-2028）。将扎实的算法与分布式系统理论结合于高性能系统的实践开发中。",
    stat_year: "当前年级", stat_projects: "已完成项目", stat_grad: "毕业年份",
    btn_cv: "下载简历", about_card_text: "专注于通过清晰的代码架构、数据优化和高扩展性API解决复杂问题。",
    tag_skills: "专业技能", title_skills: "技术专长",
    tab_web: "Web 开发", tab_prog: "编程语言", tab_tools: "工具与管理",
    tag_services: "专业服务", title_services: "服务内容",
    service1_title: "现代 Web 开发", service1_desc: "使用 HTML, CSS, JavaScript 和 TypeScript 构建响应式、高性能的 Web 应用。",
    service2_title: "后端开发与 API", service2_desc: "结合 Python (FastAPI)、Node.js e AWS 构建高性能微服务与 RESTful API。",
    service3_title: "系统与算法优化", service3_desc: "系统建模、高效 C++ 算法设计以及复杂业务流程自动化。",
    link_learn: "了解更多", tag_portfolio: "项目集", title_projects: "近期项目",
    filter_all: "全部", btn_view_project: "查看详情",
    modal_problem_title: "项目背景 / 解决的问题:", modal_solution_title: "技术解决方案:",
    tag_contact: "联系方式", title_contact: "保持联系",
    btn_send: "发送消息", contact_title: "合作共赢",
    contact_desc: "寻求创新项目、软件工程与技术合作的机会。",
    filter_web: "Web", filter_backend: "后端", filter_systems: "系统",
    project1_title: "商业管理与 CBM 系统",
    project1_cat: "后端与 Web",
    project1_thumb: "物流与管理",
    project2_title: "AWS 微服务 REST API",
    project2_cat: "云与后端",
    project2_thumb: "FastAPI & AWS",
    project3_title: "C++ 算法引擎",
    project3_cat: "系统与计算",
    project3_thumb: "C++ 数据结构",
    p1_title: "商业管理系统",
    p1_problem: "大规模商业场景下库存、定价与物流运输的人工管理复杂繁琐。",
    p1_solution: "开发自动化平台，实现 CBM（体积）精确计算、含税定价以及商品集中管控。",
    p2_title: "客户服务平台 (FastAPI)",
    p2_problem: "需要为实时、数据密集型流程提供异步处理和自动伸缩能力。",
    p2_solution: "基于 FastAPI 构建并部署在 AWS 上的无服务器架构，降低运营成本并将延迟控制在 50 毫秒以内。",
    p3_title: "C++ 算法引擎",
    p3_problem: "数学运算和大规模数据排序中存在处理瓶颈。",
    p3_solution: "以优化内存分配、高效指针使用和高级动态数据结构为核心的 C++ 实现。",
    form_name: "您的姓名", form_email: "您的邮箱", form_subject: "主题", form_message: "您的留言...",
    contact_degree: "计算机科学 (2024 - 2028)",
    footer_rights: "保留所有权利。"
  }
};

// --- 1.1 MOTOR DE TRADUÇÃO ---
const LANG_STORAGE_KEY = 'portfolio-lang';
let currentLang = 'pt';

// --- CONFIGURAÇÃO DE CONTATO ---
// E-mail que recebe as mensagens (usado também nos ícones sociais).
const CONTACT_EMAIL = 'breneslavio1@gmail.com';

// Para o formulário enviar de verdade, crie um endpoint gratuito em
// https://formspree.io e cole a URL abaixo, ex.: 'https://formspree.io/f/abcdwxyz'.
// Se ficar vazio, o botão abre o aplicativo de e-mail do visitante (mailto).
const FORM_ENDPOINT = '';

function getCurrentDict() {
  return translations[currentLang] || translations.pt;
}

// Substitui apenas os nós de texto, preservando ícones e outros elementos filhos
function applyText(el, value) {
  const textNodes = Array.from(el.childNodes).filter(node => node.nodeType === Node.TEXT_NODE);
  const meaningful = textNodes.filter(node => node.textContent.trim() !== '');

  if (meaningful.length > 0) {
    const original = meaningful[0].textContent;
    const leading = original.match(/^\s*/)[0];
    const trailing = original.match(/\s*$/)[0];
    meaningful[0].textContent = leading + value + trailing;
    meaningful.slice(1).forEach(node => { node.textContent = ''; });
    return;
  }

  if (el.children.length > 0) {
    // Elemento só com ícones: cria um span próprio para o texto traduzido
    let textEl = el.querySelector(':scope > .i18n-text');
    if (!textEl) {
      textEl = document.createElement('span');
      textEl.className = 'i18n-text';
      el.appendChild(document.createTextNode(' '));
      el.appendChild(textEl);
    }
    textEl.textContent = value;
    return;
  }

  el.textContent = value;
}

function applyTranslations(lang) {
  const dict = translations[lang] ? translations[lang] : translations.pt;
  currentLang = translations[lang] ? lang : 'pt';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = dict[el.getAttribute('data-i18n')];
    if (typeof value === 'string') applyText(el, value);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const value = dict[el.getAttribute('data-i18n-placeholder')];
    if (typeof value === 'string') el.setAttribute('placeholder', value);
  });

  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : currentLang;
}

function changeLanguage(lang) {
  if (!translations[lang]) lang = 'pt';

  applyTranslations(lang);

  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (e) {
    // localStorage indisponível (modo privado, file://, etc.) — ignora
  }

  const select = document.getElementById('langSelect');
  if (select) select.value = lang;

  // Atualiza o modal de projeto se estiver aberto
  const modal = document.getElementById('projectModal');
  if (modal && modal.style.display === 'flex' && modal.dataset.projectId) {
    openProjectModal(Number(modal.dataset.projectId));
  }
}

// --- 2. SISTEMA DE FILTRAGEM DE HABILIDADES ---
const skillsData = {
  web: [
    { name: 'HTML5 / CSS3', percent: '95%' },
    { name: 'JavaScript (ES6+)', percent: '70%' },
    { name: 'TypeScript', percent: '85%' },
    { name: 'Node.js', percent: '88%' }
  ],
  prog: [
    { name: 'Python', percent: '90%' },
    { name: 'C++', percent: '88%' },
    { name: 'TypeScript', percent: '85%' },
    { name: 'JavaScript', percent: '90%' }
  ],
  tools: [
    { name: 'AWS (Amazon Web Services)', percent: '80%' },
    { name: 'FastAPI', percent: '88%' },
    { name: 'Git & GitHub', percent: '90%' },
    { name: 'Linux / Bash', percent: '82%' }
  ]
};

// Categoria padrão sempre que a secção é carregada
const DEFAULT_SKILL_CATEGORY = 'web';

function filterSkills(category, btn) {
  const container = document.getElementById('skillsContainer');
  if (!container) return;

  const tabs = document.querySelectorAll('.skills-tabs .tab-btn');

  // Se a categoria não existir ou não tiver itens, usa a aba padrão (Desenvolvedor Web)
  const activeCategory = (category && skillsData[category] && skillsData[category].length)
    ? category
    : DEFAULT_SKILL_CATEGORY;

  // Marca a aba ativa: usa o botão clicado ou, no carregamento inicial, o índice da categoria
  if (btn) {
    tabs.forEach(tab => tab.classList.remove('active'));
    btn.classList.add('active');
  } else {
    const categoryOrder = ['web', 'prog', 'tools'];
    const activeIndex = categoryOrder.indexOf(activeCategory);
    tabs.forEach((tab, index) => {
      tab.classList.toggle('active', index === activeIndex);
    });
  }

  // Gera HTML dos itens filtrados
  const items = skillsData[activeCategory] || [];
  let html = '';

  items.forEach(skill => {
    html += `
      <div class="skill-card-item">
        <div class="skill-info"><span>${skill.name}</span><span>${skill.percent}</span></div>
        <div class="skill-progress-bg"><div class="skill-progress-fill" style="width: ${skill.percent};"></div></div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// --- 3. MODAL DE PROJETOS COM DETALHES ---
const projectsDetails = {
  1: {
    title: "Sistema de Gestão Comercial",
    tags: ["Node.js", "Python", "TypeScript", "HTML/CSS"],
    problem: "Gerenciamento manual complexo de estoques, precificação e transporte de volumes comerciais de grande escala.",
    solution: "Desenvolvimento de uma plataforma de automação que realiza o cálculo exato de CBM (Volume Métrico), precificação com taxas inclusas e controle centralizado de mercadorias."
  },
  2: {
    title: "Customer Service Platform (FastAPI)",
    tags: ["Python", "FastAPI", "TypeScript"],
    problem: "Necessidade de processamento assíncrono e dimensionamento automático para fluxos intensivos de dados em tempo real.",
    solution: "Arquitetura serverless utilizando FastAPI implantada em ambiente AWS, reduzindo os custos operacionais e garantindo latência abaixo de 50ms."
  },
  3: {
    title: "Motor de Algoritmos C++",
    tags: ["C++", "Estrutura de Dados", "Otimização"],
    problem: "Gargalos de processamento em operações matemáticas e ordenação de grandes volumes de informação.",
    solution: "Implementação em C++ focada na alocação otimizada de memória, uso eficiente de ponteiros e estruturas de dados dinâmicas avançadas."
  }
};

function openProjectModal(id) {
  const proj = projectsDetails[id];
  if (!proj) return;

  const dict = getCurrentDict();
  const modal = document.getElementById('projectModal');

  document.getElementById('modalTitle').innerText = dict[`p${id}_title`] || proj.title;
  document.getElementById('modalProblem').innerText = dict[`p${id}_problem`] || proj.problem;
  document.getElementById('modalSolution').innerText = dict[`p${id}_solution`] || proj.solution;

  let tagsHtml = '';
  proj.tags.forEach(tag => {
    tagsHtml += `<span class="modal-tag">${tag}</span>`;
  });
  document.getElementById('modalTags').innerHTML = tagsHtml;

  if (modal) {
    modal.dataset.projectId = id;
    modal.style.display = 'flex';
  }
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.style.display = 'none';
    delete modal.dataset.projectId;
  }
}

// --- 4. FILTRO DE PROJETOS ---
function initProjectFilter() {
  const buttons = document.querySelectorAll('.projects-filter .filter-btn');
  const cards = document.querySelectorAll('.projects-grid .project-card');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';

      buttons.forEach(b => b.classList.toggle('active', b === btn));

      cards.forEach(card => {
        const categories = (card.dataset.category || '').split(/\s+/);
        const show = filter === 'all' || categories.includes(filter);
        card.style.display = show ? '' : 'none';
      });
    });
  });
}

// --- 5. MENU MOBILE ---
function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('navLinks');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };

  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setOpen(false));
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1200) setOpen(false);
  });
}

// --- 6. FORMULÁRIO DE CONTATO ---
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // Mantém os links de e-mail sincronizados com CONTACT_EMAIL
  document.querySelectorAll('#contactEmailLink, #contactEmailIcon').forEach(el => {
    el.setAttribute('href', 'mailto:' + CONTACT_EMAIL);
  });
  const emailLink = document.getElementById('contactEmailLink');
  if (emailLink) emailLink.textContent = CONTACT_EMAIL;

  const status = document.getElementById('formStatus');
  const setStatus = (msg, type) => {
    if (!status) return;
    status.textContent = msg;
    status.className = 'form-status' + (type ? ' ' + type : '');
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const subject = (data.get('subject') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();

    if (!name || !email || !message) {
      setStatus('Por favor, preencha nome, e-mail e mensagem.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('Por favor, informe um e-mail válido.', 'error');
      return;
    }

    // Modo 1: envia via Formspree/endpoint configurado
    if (FORM_ENDPOINT) {
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      setStatus('Enviando...', '');

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: data
        });
        if (!response.ok) throw new Error('Falha no envio');
        form.reset();
        setStatus('Mensagem enviada com sucesso! Obrigado pelo contato.', 'success');
      } catch (err) {
        setStatus('Não foi possível enviar agora. Tente novamente ou use o e-mail direto.', 'error');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
      return;
    }

    // Modo 2 (padrão): abre o cliente de e-mail do visitante
    const mailSubject = encodeURIComponent(subject || 'Contato do site - ' + name);
    const mailBody = encodeURIComponent(message + '\n\n---\n' + name + '\n' + email);
    window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + mailSubject + '&body=' + mailBody;
    setStatus('Abrimos seu aplicativo de e-mail para concluir o envio.', 'success');
  });
}

// --- 7. FECHAR MODAL COM ESC / CLIQUE NO FUNDO ---
function initProjectModalUX() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeProjectModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeProjectModal();
  });
}

// --- 8. LOADER / SKELETON ---
function initLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;

  const hide = () => {
    document.body.classList.remove('loading');
    loader.classList.add('hidden');
    window.setTimeout(() => loader.remove(), 600);
  };

  document.body.classList.add('loading');
  window.addEventListener('load', () => window.setTimeout(hide, 450));
  window.setTimeout(hide, 1800); // fallback se o load demorar
}

// --- 9. THEME (preto/branco) + ripple ---
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  let saved = 'dark';
  try { saved = localStorage.getItem('portfolio-theme') || 'dark'; } catch (e) {}
  if (saved === 'light') root.dataset.theme = 'light';

  if (!toggle) return;

  toggle.addEventListener('click', (event) => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    const rect = toggle.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'theme-ripple';

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    ripple.style.left = (x - radius) + 'px';
    ripple.style.top = (y - radius) + 'px';
    ripple.style.width = (radius * 2) + 'px';
    ripple.style.height = (radius * 2) + 'px';
    ripple.style.background = next === 'light' ? '#ffffff' : '#0A0A0F';

    document.body.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 750);

    root.dataset.theme = next;
    try { localStorage.setItem('portfolio-theme', next); } catch (e) {}
  });
}

// --- 10. SCRAMBLE TEXT (headline) ---
function initScramble() {
  const el = document.getElementById('heroName');
  if (!el) return;

  const original = el.textContent.trim();
  const chars = '!<>-_\\/[]{}—=+*^?#________';
  let frame = 0;
  let paused = false;

  const step = () => {
    if (paused) return;
    frame++;
    const progress = Math.min(frame / 34, 1);
    const revealCount = Math.floor(original.length * progress);
    let out = '';

    for (let i = 0; i < original.length; i++) {
      if (original[i] === ' ') out += ' ';
      else if (i < revealCount) out += original[i];
      else out += chars[Math.floor(Math.random() * chars.length)];
    }

    el.textContent = out;
    if (progress < 1) window.requestAnimationFrame(step);
    else el.textContent = original;
  };

  el.title = original;
  el.addEventListener('mouseenter', () => {
    if (paused) return;
    paused = true;
    el.textContent = original;
  });
  el.addEventListener('mouseleave', () => { paused = false; });

  const cursor = document.createElement('span');
  cursor.className = 'scramble-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  el.parentElement.appendChild(cursor);

  window.setTimeout(step, 500);
}

// --- 11. SCROLL REVEAL + WORM UNDERLINE ---
function initScrollEffects() {
  const reveals = document.querySelectorAll('.reveal, .section-tag, .section-subtitle, .about-image-card, .service-card, .project-card, .stat-card');
  reveals.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  const worm = document.getElementById('navWorm');
  const nav = document.getElementById('navLinks');
  const links = Array.from(document.querySelectorAll('.nav-link'));
  if (!worm || !nav || !links.length) return;

  const sections = links
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const moveWorm = () => {
    let active = sections[0];
    const probe = window.scrollY + window.innerHeight * 0.35;

    sections.forEach(section => {
      if (section.offsetTop <= probe) active = section;
    });

    let activeLink = links.find(link => link.getAttribute('href') === '#' + active.id) || links[0];
    links.forEach(link => link.classList.toggle('active', link === activeLink));

    if (window.innerWidth <= 1200) {
      worm.style.opacity = '0';
      return;
    }

    const navRect = nav.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    worm.style.opacity = '1';
    worm.style.left = (linkRect.left - navRect.left) + 'px';
    worm.style.width = linkRect.width + 'px';
  };

  window.addEventListener('scroll', moveWorm, { passive: true });
  window.addEventListener('resize', moveWorm);
  moveWorm();
}

// Inicialização
function initApp() {
  // Idioma guardado anteriormente (ou Português por defeito)
  let savedLang = 'pt';
  try {
    savedLang = localStorage.getItem(LANG_STORAGE_KEY) || 'pt';
  } catch (e) {
    savedLang = 'pt';
  }
  if (!translations[savedLang]) savedLang = 'pt';

  const select = document.getElementById('langSelect');
  if (select) select.value = savedLang;

  applyTranslations(savedLang);

  // Garante que a aba "Desenvolvedor Web" fica sempre aberta ao carregar
  filterSkills(DEFAULT_SKILL_CATEGORY);

  initProjectFilter();
  initMobileMenu();
  initContactForm();
  initProjectModalUX();
  initLoader();
  initTheme();
  initScramble();
  initScrollEffects();

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}