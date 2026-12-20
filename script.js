// --- 1. DADOS DE TRADUÇÃO MULTILINGUE ---
const translations = {
  en: {
    nav_home: "Home", nav_about: "About", nav_skills: "Skills", nav_services: "Services",
    nav_projects: "Projects", nav_contact: "Contact",
    badge_available: "Available for work", btn_hire: "Get in touch",
    stat_year: "Year of Study", stat_projects: "Projects Created", stat_grad: "Graduation Year", about_card_text: "Focus on solving complex problems through clean architecture, data optimization, and high-scale APIs.", tab_web: "Web Developer", tab_prog: "Programming Languages", tab_tools: "Tools & Management", link_learn: "Learn More", tag_portfolio: "PORTFOLIO", filter_all: "All", filter_web: "Web", filter_backend: "Backend", filter_systems: "Systems",
    btn_projects: "View Projects", tech_stack_title: "Main Technologies", about_subtitle: "Computer Science · Software development",         about_desc: `I'm a Computer Science student at Jiangxi University of Engineering (graduating in 2028) and a full-stack developer who likes building complete systems, not just demos. Originally from Angola and studying in China, I work in Portuguese, English and Spanish.

I built Termil Comercial, a point-of-sale system for small shops in Angola, with FastAPI, React, JWT authentication and 31 automated tests. I also built a real-time chat where separate Node.js servers stay in sync through Redis Pub/Sub. Right now I'm building a multi-tenant SaaS for restaurants with NestJS, Next.js, Prisma and PostgreSQL.

I care about clean architecture, security basics and testing, and I use AI tools to learn faster while checking everything I ship. I'm looking for a software engineering internship or junior role where I can learn from a strong team and contribute to real products.`,
    hero_subtitle: "Computer Science Student & Developer",
    hero_desc: "I build practical software that helps real businesses — from point-of-sale systems to restaurant platforms and real-time tools.",
    btn_explore: "Explore my work", btn_download_cv: "Download CV",
    tag_about: "ABOUT ME", title_about: "A little about me",
    about_p1: "I'm Breneslávio, a computer science student and developer who enjoys turning real problems into simple, reliable software.",
    about_p2: "I work with modern web and backend technologies — React, TypeScript, Node.js, Python, FastAPI, PostgreSQL — and I care about clean code, good user experience, and continuous learning.",
    about_stat1: "Years of practice", about_stat2: "Projects built", about_stat3: "Technologies",
    tag_skills: "SKILLS", title_skills: "What I work with",
    skills_web: "Web", skills_prog: "Programming", skills_tools: "Tools",
    tag_services: "SERVICES", title_services: "How I can help",
    service1_title: "Web Development", service1_desc: "Responsive, accessible websites and web apps that look great on every device.",
    service2_title: "Backend & APIs", service2_desc: "REST APIs, databases, authentication and business logic built to scale.",
    service3_title: "Business Systems", service3_desc: "POS, restaurant and management systems designed around real workflows.",
    tag_projects: "PROJECTS", title_projects: "Selected work",
    project1_title: "Termil Comercial — Point of Sale (POS)", project1_cat: "Store management · Sales, Stock, Cash register", project1_thumb: "Sales / POS",
    project2_title: "Sales Management SaaS for Restaurants", project2_cat: "Restaurant management · Orders, Kitchen, Delivery", project2_thumb: "Restaurant",
    project3_title: "Real-Time Chat", project3_cat: "Instant messaging · Node.js, WebSocket", project3_thumb: "Real time",
    btn_view_project: "View details",
    proj_kicker: "Project", proj_about: "About the app", proj_features: "What you can do", proj_demo: "How it works (example)", proj_code: "View code on GitHub", proj_more: "See more projects",
    allproj_btn: "See all projects on GitHub", allproj_kicker: "GitHub", allproj_title: "All my projects", allproj_subtitle: "A complete list of my public GitHub projects. Click any one to see the code and details.", allproj_profile: "Open GitHub profile",
    tag_contact: "CONTACT", title_contact: "Get in touch",
    contact_title: "Let's work together", contact_desc: "Looking for opportunities in innovative projects, software engineering and technical partnerships.",
    form_name: "Your Name", form_email: "Your Email", form_subject: "Subject", form_message: "Your message...", btn_send: "Send Message",
    form_success: "Your email app is opening with the message ready to send.", form_error: "Please fill in your name, email and message.", form_open_error: "Could not open your email app. Please email breneslavio1@gmail.com directly.",
    footer_rights: "All rights reserved."
  },
  pt: {
    nav_home: "Início", nav_about: "Sobre", nav_skills: "Habilidades", nav_services: "Serviços",
    nav_projects: "Projetos", nav_contact: "Contato",
    badge_available: "Disponível para trabalho", btn_hire: "Contato",
    stat_year: "Ano da Licenciatura", stat_projects: "Projetos Criados", stat_grad: "Ano de Conclusão", about_card_text: "Foco na resolução de problemas complexos através de arquitetura de código limpo, otimização de dados e APIs de alta escala.", tab_web: "Desenvolvedor Web", tab_prog: "Linguagens de Programação", tab_tools: "Ferramentas & Gestão", link_learn: "Saber Mais", tag_portfolio: "PORTFÓLIO", filter_all: "Todos", filter_web: "Web", filter_backend: "Backend", filter_systems: "Sistemas",
    btn_projects: "Ver Projetos", tech_stack_title: "Tecnologias Principais", about_subtitle: "Ciência da Computação · Desenvolvimento de software",         about_desc: `I'm a Computer Science student at Jiangxi University of Engineering (graduating in 2028) and a full-stack developer who likes building complete systems, not just demos. Originally from Angola and studying in China, I work in Portuguese, English and Spanish.

I built Termil Comercial, a point-of-sale system for small shops in Angola, with FastAPI, React, JWT authentication and 31 automated tests. I also built a real-time chat where separate Node.js servers stay in sync through Redis Pub/Sub. Right now I'm building a multi-tenant SaaS for restaurants with NestJS, Next.js, Prisma and PostgreSQL.

I care about clean architecture, security basics and testing, and I use AI tools to learn faster while checking everything I ship. I'm looking for a software engineering internship or junior role where I can learn from a strong team and contribute to real products.`,
    hero_subtitle: "Estudante de Ciência da Computação & Desenvolvedor",
    hero_desc: "Construo software prático que ajuda negócios reais — de sistemas de ponto de venda a plataformas para restaurantes e ferramentas em tempo real.",
    btn_explore: "Ver meus projetos", btn_download_cv: "Baixar CV",
    tag_about: "SOBRE MIM", title_about: "Um pouco sobre mim",
    about_p1: "Sou o Breneslávio, estudante de ciência da computação e desenvolvedor. Gosto de transformar problemas reais em software simples e confiável.",
    about_p2: "Trabalho com tecnologias modernas de web e backend — React, TypeScript, Node.js, Python, FastAPI, PostgreSQL — e valorizo código limpo, boa experiência de usuário e aprendizado contínuo.",
    about_stat1: "Anos de prática", about_stat2: "Projetos criados", about_stat3: "Tecnologias",
    tag_skills: "HABILIDADES", title_skills: "Com o que eu trabalho",
    skills_web: "Web", skills_prog: "Programação", skills_tools: "Ferramentas",
    tag_services: "SERVIÇOS", title_services: "Como posso ajudar",
    service1_title: "Desenvolvimento Web", service1_desc: "Sites e aplicações web responsivos, acessíveis e com ótima aparência em qualquer dispositivo.",
    service2_title: "Backend & APIs", service2_desc: "APIs REST, bancos de dados, autenticação e lógica de negócio preparados para crescer.",
    service3_title: "Sistemas para Negócios", service3_desc: "Sistemas de PDV, restaurantes e gestão pensados para fluxos de trabalho reais.",
    tag_projects: "PROJETOS", title_projects: "Trabalhos selecionados",
    project1_title: "Termil Comercial — Ponto de Venda (POS)", project1_cat: "Gestão de loja · Vendas, Estoque, Caixa", project1_thumb: "Vendas / POS",
    project2_title: "SaaS de Gestão de Vendas para Restaurantes", project2_cat: "Gestão de restaurante · Pedidos, Cozinha, Delivery", project2_thumb: "Restaurante",
    project3_title: "Chat em Tempo Real", project3_cat: "Mensagens instantâneas · Node.js, WebSocket", project3_thumb: "Tempo real",
    btn_view_project: "Ver Detalhes",
    proj_kicker: "Projeto", proj_about: "Sobre o app", proj_features: "O que você pode fazer", proj_demo: "Como funciona (exemplo)", proj_code: "Ver código no GitHub", proj_more: "Ver mais projetos",
    allproj_btn: "Ver todos os projetos no GitHub", allproj_kicker: "GitHub", allproj_title: "Todos os meus projetos", allproj_subtitle: "Uma lista completa dos projetos públicos no meu GitHub. Clique em qualquer um para ver o código e os detalhes.", allproj_profile: "Abrir perfil no GitHub",
    tag_contact: "CONTATO", title_contact: "Entre em Contato",
    contact_title: "Vamos Trabalhar Juntos", contact_desc: "Em busca de oportunidades para projetos inovadores, engenharia de software e parcerias técnicas.",
    form_name: "Seu Nome", form_email: "Seu E-mail", form_subject: "Assunto", form_message: "Sua mensagem...", btn_send: "Enviar Mensagem",
    form_success: "Seu aplicativo de e-mail está abrindo com a mensagem pronta para envio.", form_error: "Preencha seu nome, e-mail e mensagem.", form_open_error: "Não foi possível abrir seu aplicativo de e-mail. Envie diretamente para breneslavio1@gmail.com.",
    footer_rights: "Todos os direitos reservados."
  },
  fr: {
    nav_home: "Accueil", nav_about: "À propos", nav_skills: "Compétences", nav_services: "Services",
    nav_projects: "Projets", nav_contact: "Contact",
    badge_available: "Disponible pour travailler", btn_hire: "Me contacter",
    stat_year: "Année d'étude", stat_projects: "Projets créés", stat_grad: "Année de diplôme", about_card_text: "Accent sur la résolution de problèmes complexes via une architecture propre, l'optimisation des données et des API haute échelle.", tab_web: "Développeur Web", tab_prog: "Langages de programmation", tab_tools: "Outils & Gestion", link_learn: "En savoir plus", tag_portfolio: "PORTFOLIO", filter_all: "Tous", filter_web: "Web", filter_backend: "Backend", filter_systems: "Systèmes",
    btn_projects: "Voir les projets", tech_stack_title: "Technologies principales", about_subtitle: "Informatique · Développement logiciel",         about_desc: `I'm a Computer Science student at Jiangxi University of Engineering (graduating in 2028) and a full-stack developer who likes building complete systems, not just demos. Originally from Angola and studying in China, I work in Portuguese, English and Spanish.

I built Termil Comercial, a point-of-sale system for small shops in Angola, with FastAPI, React, JWT authentication and 31 automated tests. I also built a real-time chat where separate Node.js servers stay in sync through Redis Pub/Sub. Right now I'm building a multi-tenant SaaS for restaurants with NestJS, Next.js, Prisma and PostgreSQL.

I care about clean architecture, security basics and testing, and I use AI tools to learn faster while checking everything I ship. I'm looking for a software engineering internship or junior role where I can learn from a strong team and contribute to real products.`,
    hero_subtitle: "Étudiant en informatique & Développeur",
    hero_desc: "Je crée des logiciels pratiques qui aident les entreprises — des systèmes de point de vente aux plateformes de restaurants et outils temps réel.",
    btn_explore: "Voir mes projets", btn_download_cv: "Télécharger le CV",
    tag_about: "À PROPOS", title_about: "Un peu sur moi",
    about_p1: "Je suis Breneslávio, étudiant en informatique et développeur. J'aime transformer les problèmes réels en logiciels simples et fiables.",
    about_p2: "Je travaille avec les technologies web et backend modernes — React, TypeScript, Node.js, Python, FastAPI, PostgreSQL — et je valorise le code propre, la qualité de l'expérience utilisateur et l'apprentissage continu.",
    about_stat1: "Années de pratique", about_stat2: "Projets réalisés", about_stat3: "Technologies",
    tag_skills: "COMPÉTENCES", title_skills: "Ce que j'utilise",
    skills_web: "Web", skills_prog: "Programmation", skills_tools: "Outils",
    tag_services: "SERVICES", title_services: "Comment je peux aider",
    service1_title: "Développement Web", service1_desc: "Sites et applications web responsives, accessibles et beaux sur tous les appareils.",
    service2_title: "Backend & API", service2_desc: "API REST, bases de données, authentification et logique métier conçues pour évoluer.",
    service3_title: "Systèmes métier", service3_desc: "Systèmes POS, restaurant et gestion conçus autour de vrais flux de travail.",
    tag_projects: "PROJETS", title_projects: "Projets choisis",
    project1_title: "Termil Comercial — Point de Vente (POS)", project1_cat: "Gestion de boutique · Ventes, Stock, Caisse", project1_thumb: "Ventes / POS",
    project2_title: "SaaS de Gestion des Ventes pour Restaurants", project2_cat: "Gestion de restaurant · Commandes, Cuisine, Livraison", project2_thumb: "Restaurant",
    project3_title: "Chat en Temps Réel", project3_cat: "Messagerie instantanée · Node.js, WebSocket", project3_thumb: "Temps réel",
    btn_view_project: "Voir les détails",
    proj_kicker: "Projet", proj_about: "À propos de l'app", proj_features: "Ce que vous pouvez faire", proj_demo: "Comment ça marche (exemple)", proj_code: "Voir le code sur GitHub", proj_more: "Voir plus de projets",
    allproj_btn: "Voir tous les projets sur GitHub", allproj_kicker: "GitHub", allproj_title: "Tous mes projets", allproj_subtitle: "La liste complète de mes projets publics sur GitHub. Cliquez pour voir le code et les détails.", allproj_profile: "Ouvrir le profil GitHub",
    tag_contact: "CONTACT", title_contact: "Me contacter",
    contact_title: "Travaillons ensemble", contact_desc: "À la recherche d'opportunités dans des projets innovants, le génie logiciel et les partenariats techniques.",
    form_name: "Votre nom", form_email: "Votre e-mail", form_subject: "Sujet", form_message: "Votre message...", btn_send: "Envoyer le message",
    form_success: "Votre application e-mail s'ouvre avec le message prêt à être envoyé.", form_error: "Renseignez votre nom, e-mail et message.", form_open_error: "Impossible d'ouvrir votre application e-mail. Écrivez directement à breneslavio1@gmail.com.",
    footer_rights: "Tous droits réservés."
  },
  zh: {
    nav_home: "首页", nav_about: "关于", nav_skills: "技能", nav_services: "服务",
    nav_projects: "项目", nav_contact: "联系",
    badge_available: "可接受工作", btn_hire: "联系我",
    stat_year: "学习年份", stat_projects: "已创建项目", stat_grad: "毕业年份", about_card_text: "专注于通过简洁架构、数据优化和高规模 API 解决复杂问题。", tab_web: "Web 开发者", tab_prog: "编程语言", tab_tools: "工具与管理", link_learn: "了解更多", tag_portfolio: "作品集", filter_all: "全部", filter_web: "Web", filter_backend: "后端", filter_systems: "系统",
    btn_projects: "查看项目", tech_stack_title: "主要技术", about_subtitle: "计算机科学 · 软件开发",         about_desc: `I'm a Computer Science student at Jiangxi University of Engineering (graduating in 2028) and a full-stack developer who likes building complete systems, not just demos. Originally from Angola and studying in China, I work in Portuguese, English and Spanish.

I built Termil Comercial, a point-of-sale system for small shops in Angola, with FastAPI, React, JWT authentication and 31 automated tests. I also built a real-time chat where separate Node.js servers stay in sync through Redis Pub/Sub. Right now I'm building a multi-tenant SaaS for restaurants with NestJS, Next.js, Prisma and PostgreSQL.

I care about clean architecture, security basics and testing, and I use AI tools to learn faster while checking everything I ship. I'm looking for a software engineering internship or junior role where I can learn from a strong team and contribute to real products.`,
    hero_subtitle: "计算机科学专业学生 & 开发者",
    hero_desc: "我构建实用的软件，帮助真实的企业——从销售终端系统到餐厅平台和实时工具。",
    btn_explore: "查看我的作品", btn_download_cv: "下载简历",
    tag_about: "关于我", title_about: "简单介绍一下",
    about_p1: "我是 Breneslávio，一名计算机科学专业的学生和开发者。我喜欢把真实问题变成简单可靠的软件。",
    about_p2: "我使用现代 Web 和后端技术——React、TypeScript、Node.js、Python、FastAPI、PostgreSQL——并注重整洁的代码、良好的用户体验和持续学习。",
    about_stat1: "实践年限", about_stat2: "完成项目", about_stat3: "技术数量",
    tag_skills: "技能", title_skills: "我使用的技术",
    skills_web: "Web", skills_prog: "编程", skills_tools: "工具",
    tag_services: "服务", title_services: "我能提供的帮助",
    service1_title: "Web 开发", service1_desc: "响应式、易访问且在所有设备上都美观的网站和 Web 应用。",
    service2_title: "后端与 API", service2_desc: "可扩展的 REST API、数据库、身份验证和业务逻辑。",
    service3_title: "业务系统", service3_desc: "围绕真实工作流设计的 POS、餐厅和管理系统。",
    tag_projects: "项目", title_projects: "精选作品",
    project1_title: "Termil Comercial — 销售终端 (POS)", project1_cat: "门店管理 · 销售、库存、收银", project1_thumb: "销售 / POS",
    project2_title: "餐厅销售管理 SaaS", project2_cat: "餐厅管理 · 订单、厨房、外卖", project2_thumb: "餐厅",
    project3_title: "实时聊天", project3_cat: "即时消息 · Node.js、WebSocket", project3_thumb: "实时",
    btn_view_project: "查看详情",
    proj_kicker: "项目", proj_about: "关于这个应用", proj_features: "你可以做什么", proj_demo: "如何使用（示例）", proj_code: "在 GitHub 查看代码", proj_more: "查看更多项目",
    allproj_btn: "查看 GitHub 上的所有项目", allproj_kicker: "GitHub", allproj_title: "我的所有项目", allproj_subtitle: "我在 GitHub 上的公开项目完整列表。点击任意项目可查看代码和详情。", allproj_profile: "打开 GitHub 主页",
    tag_contact: "联系", title_contact: "与我联系",
    contact_title: "一起合作", contact_desc: "寻找创新项目、软件工程和技术合作的机会。",
    form_name: "您的姓名", form_email: "您的邮箱", form_subject: "主题", form_message: "您的留言...", btn_send: "发送消息",
    form_success: "您的邮件应用正在打开，消息已准备好发送。", form_error: "请填写姓名、邮箱和留言。", form_open_error: "无法打开邮件应用，请直接发送至 breneslavio1@gmail.com。",
    footer_rights: "保留所有权利。"
  }
};

let currentLang = 'pt';

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = translations[lang][el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const v = translations[lang][el.dataset.i18nPlaceholder];
    if (v !== undefined) el.placeholder = v;
  });
  try { localStorage.setItem('portfolio-lang', lang); } catch (e) {}
  const select = document.getElementById('langSelect');
  if (select) select.value = lang;

  const modal = document.getElementById('projectModal');
  if (modal && modal.classList.contains('show') && modal.dataset.projectId) {
    openProjectModal(Number(modal.dataset.projectId));
  }
  const allModal = document.getElementById('allProjectsModal');
  if (allModal && allModal.classList.contains('show')) {
    renderAllProjects();
  }
}

function initLanguage() {
  let lang = 'pt';
  try { lang = localStorage.getItem('portfolio-lang') || 'pt'; } catch (e) {}
  if (lang !== 'pt' && lang !== 'en' && lang !== 'fr' && lang !== 'zh') lang = 'pt';
  setLanguage(lang);
}

window.changeLanguage = setLanguage;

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

const DEFAULT_SKILL_CATEGORY = 'web';

function filterSkills(category, btn) {
  const container = document.getElementById('skillsContainer');
  if (!container) return;
  const tabs = document.querySelectorAll('.skills-tabs .tab-btn');
  tabs.forEach(t => t.classList.toggle('active', t === btn));
  const items = skillsData[category] || skillsData[DEFAULT_SKILL_CATEGORY];
  container.innerHTML = items.map(s => `
    <div class="skill-item skill-card-item">
      <div class="skill-info"><span class="skill-name">${s.name}</span><span class="skill-percent">${s.percent}</span></div>
      <div class="skill-progress-bg"><div class="skill-progress-fill" style="width: ${s.percent}"></div></div>
    </div>
  `).join('');
}

// --- 3. MODAL DE PROJETOS COM DETALHES ---
const projectsDetails = {
  1: {
    repo: "https://github.com/Salamandra2/TERMIL-COMERCIAL",
    pt: { title: "Termil Comercial — Ponto de Venda (POS)", subtitle: "Um caixa simples para mercadinhos e lojas de bairro", tags: ["Vendas","Estoque","Caixa","Recibos"], about: "O Termil Comercial ajuda o dono do negócio a registrar vendas, controlar produtos e acompanhar o caixa do dia, tudo em um só lugar. Foi pensado para ser fácil de usar no dia a dia.", features: ["Registrar vendas rapidamente (dinheiro, TPA, Multicaixa Express ou fiado)","Cadastrar produtos com preço, estoque e código de barras","Abrir e fechar o caixa, com controle de quem vendeu","Guardar a caderneta de clientes que compram fiado","Ver relatórios do dia e os produtos mais vendidos","Imprimir recibo térmico para o cliente"], demo: ["O atendente entra com seu usuário e abre o caixa.","Passa os produtos, escolhe a forma de pagamento e confirma a venda.","O sistema atualiza o estoque e pode imprimir o recibo na hora.","No fim do dia, o responsável fecha o caixa e vê o resumo das vendas."] },
    en: { title: "Termil Comercial — Point of Sale (POS)", subtitle: "A simple checkout for neighborhood stores", tags: ["Sales","Stock","Cash register","Receipts"], about: "Termil Comercial helps store owners record sales, manage products, and track the daily cash register in one place. It's built to be easy for everyday use.", features: ["Record sales quickly (cash, card/TPA, Multicaixa Express, or store credit)","Register products with price, stock, and barcode","Open and close the cash register with cashier tracking","Keep a credit notebook for customers who buy on credit","See daily reports and best-selling products","Print a thermal receipt for the customer"], demo: ["The cashier signs in and opens the register.","They add products, choose a payment method, and confirm the sale.","Stock updates automatically and a receipt can be printed right away.","At the end of the day, the manager closes the register and reviews the sales summary."] },
    fr: { title: "Termil Comercial — Point de Vente (POS)", subtitle: "Une caisse simple pour les petites boutiques", tags: ["Ventes","Stock","Caisse","Reçus"], about: "Termil Comercial aide les commerçants à enregistrer les ventes, gérer les produits et suivre la caisse du jour, au même endroit. Conçu pour être simple au quotidien.", features: ["Enregistrer les ventes rapidement (espèces, carte/TPA, Multicaixa Express ou crédit)","Ajouter des produits avec prix, stock et code-barres","Ouvrir et fermer la caisse avec suivi du caissier","Garder le carnet de crédit des clients","Voir les rapports du jour et les produits les plus vendus","Imprimer un reçu thermique pour le client"], demo: ["Le caissier se connecte et ouvre la caisse.","Il ajoute les produits, choisit le paiement et confirme la vente.","Le stock se met à jour et le reçu peut être imprimé immédiatement.","En fin de journée, le responsable ferme la caisse et consulte le résumé."] },
    zh: { title: "Termil Comercial — 销售终端 (POS)", subtitle: "面向社区小店的简易收银系统", tags: ["销售","库存","收银","小票"], about: "Termil Comercial 帮助店主在一个地方记录销售、管理商品并跟踪每日收银。它为日常使用而设计，简单易用。", features: ["快速登记销售（现金、刷卡/TPA、Multicaixa Express 或赊账）","登记商品的价格、库存和条码","开班/关班收银并记录收银员","保存赊账客户的账本","查看日报表和热销商品","为顾客打印热敏小票"], demo: ["收银员登录并开班。","添加商品、选择支付方式并确认销售。","库存自动更新，并可立即打印小票。","一天结束时负责人关班并查看销售汇总。"] }
  },
  2: {
    repo: "https://github.com/Salamandra2/SAAS-GESTAO-DE-VENDAS",
    pt: { title: "SaaS de Gestão de Vendas para Restaurantes", subtitle: "Tudo o que o restaurante precisa, do pedido à conta", tags: ["Restaurante","Pedidos","Cozinha","Delivery"], about: "Uma plataforma para restaurantes organizarem o atendimento: do balcão às mesas, da cozinha à entrega. Cada restaurante tem seu próprio espaço seguro dentro do sistema.", features: ["Fazer pedidos no balcão (PDV) e controlar o caixa","Gerenciar mesas e comandas","Enviar pedidos para a cozinha em tempo real (tela da cozinha)","Ter cardápio digital e receber pedidos de delivery","Controlar estoque e ingredientes (ficha técnica)","Acompanhar financeiro e relatórios do negócio"], demo: ["O garçom abre uma comanda para a mesa e lança os pedidos.","A cozinha recebe o pedido na hora na sua tela.","O caixa fecha a conta e registra o pagamento.","O gestor acompanha vendas, estoque e resultados pelos relatórios."] },
    en: { title: "Sales Management SaaS for Restaurants", subtitle: "Everything a restaurant needs, from order to checkout", tags: ["Restaurant","Orders","Kitchen","Delivery"], about: "A platform that helps restaurants run service: from counter to tables, from kitchen to delivery. Each restaurant gets its own secure space in the system.", features: ["Take counter orders (POS) and manage the cash register","Manage tables and tabs","Send orders to the kitchen in real time (kitchen screen)","Offer a digital menu and receive delivery orders","Control stock and ingredients (recipes)","Track finances and business reports"], demo: ["The waiter opens a tab for the table and adds orders.","The kitchen sees the order instantly on its screen.","The cashier closes the bill and records the payment.","The manager follows sales, stock, and results in reports."] },
    fr: { title: "SaaS de Gestion des Ventes pour Restaurants", subtitle: "Tout ce dont un restaurant a besoin, de la commande à l'addition", tags: ["Restaurant","Commandes","Cuisine","Livraison"], about: "Une plateforme pour organiser le service du restaurant : du comptoir aux tables, de la cuisine à la livraison. Chaque restaurant dispose de son propre espace sécurisé.", features: ["Prendre les commandes au comptoir (POS) et gérer la caisse","Gérer les tables et les notes","Envoyer les commandes en cuisine en temps réel (écran cuisine)","Proposer un menu digital et recevoir des livraisons","Contrôler le stock et les ingrédients (fiches techniques)","Suivre les finances et les rapports"], demo: ["Le serveur ouvre une note pour la table et ajoute les commandes.","La cuisine reçoit la commande instantanément sur son écran.","La caisse encaisse et enregistre le paiement.","Le gérant suit les ventes, le stock et les résultats."] },
    zh: { title: "餐厅销售管理 SaaS", subtitle: "餐厅从点单到结账所需的一切", tags: ["餐厅","订单","厨房","外卖"], about: "一个帮助餐厅组织服务的平台：从前台到餐桌，从厨房到配送。每家餐厅在系统中都有自己安全的空间。", features: ["前台点单（POS）并管理收银","管理餐桌和账单","将订单实时发送到厨房（厨房屏幕）","提供数字菜单并接收外卖订单","控制库存和食材（配方）","跟踪财务和经营报表"], demo: ["服务员为餐桌开单并录入订单。","厨房屏幕立即收到订单。","收银台结账并记录付款。","管理者通过报表查看销售、库存和经营结果。"] }
  },
  3: {
    repo: "https://github.com/Salamandra2/Real-Time-Chat",
    pt: { title: "Chat em Tempo Real", subtitle: "Conversa instantânea, mesmo com pessoas em servidores diferentes", tags: ["Mensagens","Tempo real","Chat"], about: "Um aplicativo de conversa onde as mensagens aparecem na hora para os dois lados. Mesmo quando cada pessoa está conectada a um servidor diferente, a conversa continua sincronizada.", features: ["Enviar e receber mensagens instantaneamente","Ver quando a outra pessoa está digitando","Usar emojis nas mensagens","Reconexão automática se a internet oscilar","Funciona com dois servidores sincronizados (demonstração distribuída)"], demo: ["Dois usuários abrem o chat (cada um em um servidor).","Um envia a mensagem e o outro recebe na hora.","O indicador \"digitando...\" aparece em tempo real.","Se a conexão cair, o chat tenta reconectar sozinho."] },
    en: { title: "Real-Time Chat", subtitle: "Instant conversation, even across different servers", tags: ["Messages","Real-time","Chat"], about: "A chat app where messages appear instantly for both sides. Even when people are connected to different servers, the conversation stays in sync.", features: ["Send and receive messages instantly","See when the other person is typing","Use emojis in messages","Automatic reconnection if the internet drops","Works with two synchronized servers (distributed demo)"], demo: ["Two users open the chat (each on a different server).","One sends a message and the other receives it right away.","The \"typing...\" indicator appears in real time.","If the connection drops, the chat reconnects by itself."] },
    fr: { title: "Chat en Temps Réel", subtitle: "Conversation instantanée, même sur des serveurs différents", tags: ["Messages","Temps réel","Chat"], about: "Une application de chat où les messages apparaissent instantanément des deux côtés. Même connectés à des serveurs différents, les utilisateurs restent synchronisés.", features: ["Envoyer et recevoir des messages instantanément","Voir quand l'autre personne écrit","Utiliser des emojis","Reconnexion automatique en cas de coupure","Fonctionne avec deux serveurs synchronisés (démo distribuée)"], demo: ["Deux utilisateurs ouvrent le chat (chacun sur un serveur).","L'un envoie un message et l'autre le reçoit aussitôt.","L'indicateur \"en train d'écrire...\" s'affiche en temps réel.","Si la connexion tombe, le chat se reconnecte tout seul."] },
    zh: { title: "实时聊天", subtitle: "即时对话，即使连接到不同服务器也能同步", tags: ["消息","实时","聊天"], about: "一个消息即时显示在双方的聊天应用。即使两人连接到不同服务器，对话也能保持同步。", features: ["即时发送和接收消息","查看对方正在输入","在消息中使用表情","网络波动时自动重连","支持两台同步服务器（分布式演示）"], demo: ["两名用户打开聊天（分别连接不同服务器）。","一方发送消息，另一方立即收到。","“正在输入...”提示实时显示。","如果连接中断，聊天会自动重连。"] }
  }
};

function openProjectModal(id) {
  const proj = projectsDetails[id];
  if (!proj) return;
  const lang = (proj[currentLang]) ? currentLang : 'pt';
  const data = proj[lang] || proj.pt;

  document.getElementById('modalTitle').innerText = data.title;
  const sub = document.getElementById('modalSubtitle');
  if (sub) sub.innerText = data.subtitle || '';
  document.getElementById('modalTags').innerHTML = (data.tags || []).map(tag => `<span class="modal-tag">${tag}</span>`).join('');
  const about = document.getElementById('modalAbout');
  if (about) about.innerText = data.about || '';
  const featEl = document.getElementById('modalFeatures');
  if (featEl) featEl.innerHTML = (data.features || []).map(f => `<li>${f}</li>`).join('');
  const demoEl = document.getElementById('modalDemo');
  if (demoEl) demoEl.innerHTML = (data.demo || []).map((d, i) => `<li><span class="demo-step">${i + 1}</span><span>${d}</span></li>`).join('');

  const repoEl = document.getElementById('modalRepo');
  if (repoEl) {
    if (proj.repo) { repoEl.href = proj.repo; repoEl.style.display = 'inline-flex'; }
    else { repoEl.style.display = 'none'; }
  }

  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.dataset.projectId = String(id);
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    if (window.lucide) lucide.createIcons();
  }
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (modal) { modal.classList.remove('show'); delete modal.dataset.projectId; }
  const other = document.getElementById('allProjectsModal');
  if (!other || !other.classList.contains('show')) document.body.style.overflow = '';
}

// --- 3b. TODOS OS PROJETOS (GITHUB) ---
const githubProjects = [
  { name: "TERMIL-COMERCIAL", language: "JavaScript", url: "https://github.com/Salamandra2/TERMIL-COMERCIAL", desc: { pt: "Sistema de ponto de venda (PDV) para mercadinhos: vendas, estoque, caixa, fiado e recibos.", en: "Point-of-sale system for small stores: sales, stock, cash register, credit and receipts.", fr: "Système de point de vente pour petites boutiques : ventes, stock, caisse, crédit et reçus.", zh: "面向小店的收银系统：销售、库存、收银、赊账和小票。" } },
  { name: "SAAS-GESTAO-DE-VENDAS", language: "TypeScript", url: "https://github.com/Salamandra2/SAAS-GESTAO-DE-VENDAS", desc: { pt: "Gestão para restaurantes: pedidos, mesas, cozinha em tempo real, delivery, estoque e relatórios.", en: "Restaurant management: orders, tables, real-time kitchen, delivery, stock and reports.", fr: "Gestion pour restaurants : commandes, tables, cuisine en temps réel, livraison, stock et rapports.", zh: "餐厅管理：订单、餐桌、实时厨房、外卖、库存和报表。" } },
  { name: "Real-Time-Chat", language: "JavaScript", url: "https://github.com/Salamandra2/Real-Time-Chat", desc: { pt: "Chat em tempo real entre dois servidores sincronizados, com mensagens instantâneas.", en: "Real-time chat across two synchronized servers with instant messages.", fr: "Chat en temps réel entre deux serveurs synchronisés, avec messages instantanés.", zh: "两个同步服务器之间的实时聊天，消息即时送达。" } },
  { name: "Customer-Service-Platform", language: "JavaScript", url: "https://github.com/Salamandra2/Customer-Service-Platform", desc: { pt: "Plataforma de atendimento ao cliente: conversas, mensagens e status/prioridade dos tickets em tempo real.", en: "Customer support platform: conversations, messages and real-time ticket status/priority.", fr: "Plateforme de support client : conversations, messages et statut/priorité des tickets en temps réel.", zh: "客户支持平台：会话、消息以及工单状态/优先级实时更新。" } },
  { name: "VECTOR-SCOPE", language: "JavaScript", url: "https://github.com/Salamandra2/VECTOR-SCOPE", desc: { pt: "Reconhecimento visual em tempo real: captura uma imagem, analisa e devolve a classificação.", en: "Real-time visual recognition: captures an image, analyzes it and returns a classification.", fr: "Reconnaissance visuelle en temps réel : capture une image, l'analyse et renvoie une classification.", zh: "实时视觉识别：捕获图像、分析并返回分类结果。" } },
  { name: "Wheather-Bren", language: "JavaScript", url: "https://github.com/Salamandra2/Wheather-Bren", desc: { pt: "App de previsão do tempo: busca cidades, usa sua localização, °C/°F e salva favoritos.", en: "Weather app: search cities, use your location, °C/°F and save favorites.", fr: "App météo : recherche de villes, géolocalisation, °C/°F et favoris.", zh: "天气应用：搜索城市、使用定位、°C/°F 切换并保存收藏。" } },
  { name: "my-night-shift", language: "TypeScript", url: "https://github.com/Salamandra2/my-night-shift", desc: { pt: "Projeto em TypeScript (em evolução) no meu GitHub.", en: "A TypeScript project (in progress) on my GitHub.", fr: "Un projet TypeScript (en cours) sur mon GitHub.", zh: "我 GitHub 上的一个 TypeScript 项目（持续完善中）。" } },
  { name: "My-Portifolio", language: "JavaScript", url: "https://github.com/Salamandra2/My-Portifolio", desc: { pt: "Este portfólio pessoal: site estático, leve e multilíngue.", en: "This personal portfolio: a lightweight, multilingual static site.", fr: "Ce portfolio personnel : un site statique léger et multilingue.", zh: "这个个人作品集：轻量、多语言的静态网站。" } }
];

function renderAllProjects() {
  const container = document.getElementById('allProjectsList');
  if (!container) return;
  const lang = currentLang || 'pt';
  const repoLabel = ({ en:'View on GitHub →', pt:'Ver no GitHub →', fr:'Voir sur GitHub →', zh:'在 GitHub 查看 →' })[lang] || 'Ver no GitHub →';
  container.innerHTML = githubProjects.map(p => {
    const langBadge = p.language ? `<span class="repo-lang">${p.language}</span>` : '';
    const desc = (p.desc && (p.desc[lang] || p.desc.pt)) || 'Projeto no GitHub.';
    return `
      <a class="repo-card" href="${p.url}" target="_blank" rel="noopener noreferrer">
        <div class="repo-card-top">
          <span class="repo-name">${p.name}</span>
          ${langBadge}
        </div>
        <p class="repo-desc">${desc}</p>
        <span class="repo-link">${repoLabel}</span>
      </a>`;
  }).join('');
}

function openAllProjectsModal() {
  renderAllProjects();
  const backdrop = document.getElementById('allProjectsModal');
  if (!backdrop) return;
  backdrop.classList.add('show');
  document.body.style.overflow = 'hidden';
  if (window.lucide) lucide.createIcons();
}

function closeAllProjectsModal() {
  const backdrop = document.getElementById('allProjectsModal');
  if (!backdrop) return;
  backdrop.classList.remove('show');
  const other = document.getElementById('projectModal');
  if (!other || !other.classList.contains('show')) document.body.style.overflow = '';
}

window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.openAllProjectsModal = openAllProjectsModal;
window.closeAllProjectsModal = closeAllProjectsModal;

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
  const setOpen = open => {
    if (!nav || !toggle) return;
    nav.classList.toggle('open', open);
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  if (toggle) toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  if (nav) nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  window.addEventListener('resize', () => { if (window.innerWidth > 1200) setOpen(false); });
}

// --- 6. FORMULÁRIO DE CONTATO ---
const CONTACT_EMAIL = 'breneslavio1@gmail.com';
const FORM_ENDPOINT = '';

function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form) return;
  function show(msg, ok) {
    if (!status) return;
    status.textContent = msg;
    status.style.color = ok ? 'var(--status-green)' : '#ff7a7a';
  }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) { show(translations[currentLang].form_error, false); return; }
    if (FORM_ENDPOINT) {
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, subject, message })
        });
        if (!res.ok) throw new Error('Form endpoint error');
        form.reset();
        show(translations[currentLang].form_success, true);
        return;
      } catch (err) {
        show(translations[currentLang].form_open_error, false);
        return;
      }
    }
    const mailSubject = subject ? `${subject} — ${name}` : `Portfolio contact — ${name}`;
    const mailBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
    show(translations[currentLang].form_success, true);
    try { window.location.href = href; }
    catch (err) { show(translations[currentLang].form_open_error, false); }
  });
}

// --- 7. TEMA ---
function initTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  let saved = 'dark';
  try { saved = localStorage.getItem('portfolio-theme') || 'dark'; } catch (e) {}
  root.setAttribute('data-theme', saved);
  if (toggle) toggle.addEventListener('click', e => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('portfolio-theme', next); } catch (err) {}
    const rect = toggle.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'theme-ripple';
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    toggle.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 750);
  });
}

// --- 8. LOADER ---
function initLoader() {
  const loader = document.querySelector('.page-loader');
  if (!loader) return;
  const hide = () => {
    loader.classList.add('hidden');
    window.setTimeout(() => loader.remove(), 600);
  };
  window.addEventListener('load', () => window.setTimeout(hide, 450));
  window.setTimeout(hide, 1800);
}

// --- 9. ANIMAÇÕES E INTERAÇÕES EXTRA ---
function initExtra() {
  document.querySelectorAll('.section-subtitle, .service-card, .project-card, .stat-card, .about-image-card').forEach(el => el.classList.add('fade-up'));
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible', 'is-visible'); reveal.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-up, .reveal').forEach(el => reveal.observe(el));

  const header = document.querySelector('header');
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const links = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const worm = document.querySelector('.nav-worm');
  const updateWorm = () => {
    let active = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 140) active = s.id; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${active}`));
    if (worm && window.innerWidth > 1200) {
      const el = links.find(a => a.getAttribute('href') === `#${active}`);
      if (el) {
        worm.style.width = `${el.offsetWidth}px`;
        worm.style.left = `${el.offsetLeft}px`;
        worm.style.opacity = '1';
      } else {
        worm.style.opacity = '0';
      }
    } else if (worm) {
      worm.style.opacity = '0';
    }
    if (header) header.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', updateWorm, { passive: true });
  window.addEventListener('resize', updateWorm);
  updateWorm();

  document.querySelectorAll('.scramble, #heroName').forEach(el => {
    if (el.dataset.scrambled === 'true') return;
    el.dataset.scrambled = 'true';
    const original = el.textContent;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let iter = 0;
    const timer = setInterval(() => {
      el.textContent = original.split('').map((c, i) => (i < iter ? c : (c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]))).join('');
      if (iter++ > original.length) { el.textContent = original; clearInterval(timer); }
    }, 35);
  });

  document.querySelectorAll('.theme-ripple-host, .social-icon-btn, .btn, .project-card').forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // Fundo animado: blobs acompanham o movimento do mouse na página
  const blobs = document.querySelectorAll('.bg-blob');
  if (blobs.length) {
    window.addEventListener('mousemove', e => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 100;
      const ny = (e.clientY / window.innerHeight - 0.5) * 100;
      blobs.forEach((b, idx) => {
        const speed = (idx + 1) * 0.07;
        b.style.transform = `translate(${nx * speed}px, ${ny * speed}px)`;
      });
    }, { passive: true });
  }

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) {
        if (backdrop.id === 'projectModal') closeProjectModal();
        else closeAllProjectsModal();
      }
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const p = document.getElementById('projectModal');
    const a = document.getElementById('allProjectsModal');
    if (p && p.classList.contains('show')) closeProjectModal();
    else if (a && a.classList.contains('show')) closeAllProjectsModal();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initTheme();
  initLoader();
  initMobileMenu();
  initContactForm();
  initProjectFilter();
  initExtra();
  filterSkills(DEFAULT_SKILL_CATEGORY, document.querySelector('.skills-tabs .tab-btn'));
  if (window.lucide) lucide.createIcons();
});
