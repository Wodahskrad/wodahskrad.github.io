/* Theme toggle, mobile menu, and language toggle. */
{
  const root = document.documentElement;

  const translations = {
    en: {
      'page-title':          'Mouad Akli, fullstack engineer in Toulouse',
      'nav-label':           'Main navigation',
      'portrait-alt':        'Portrait of Mouad Akli, wearing glasses and a black jacket, on a white background',
      'skip-link':           'Skip to content',
      'theme-dark':          'Dark mode',
      'theme-light':         'Light mode',
      'nav-about':           'About',
      'nav-experience':      'Experience',
      'nav-skills':          'Skills',
      'nav-education':       'Education',
      'nav-hobbies':         'Hobbies',
      'nav-contact':         'Contact',
      'hero-job':            'Fullstack Engineer, Toulouse',
      'hero-tagline':        'ENSEEIHT graduate, I build complete web applications, currently in e-health.',
      'cv-btn':              'Download my CV',
      'contact-cta':         'Contact me',
      'about-h':             'About',
      'about-1':             'I am a software engineer, graduate of INP ENSEEIHT. At MHCOMM, in Toulouse, I work on MHCARE, a software platform for home hospitalisation services. I develop in Python and Django on the server side, and in AngularJS and React on the front end.',
      'about-2':             'My journey took me from Casablanca, where I completed my baccalaureate, to Caen for the preparatory classes, then to Toulouse for engineering school. Along the way, I trained a model that detects damage on cars, built an administration panel for a youth-focused application, and worked on software traceability at Ampere, part of the Renault group.',
      'about-3':             'I enjoy turning ideas into concrete solutions, solving problems, and building things that make a real impact.',
      'exp-h':               'Experience',
      'exp1-date':           '2025 – present, Toulouse',
      'exp1-title':          'MHCOMM, permanent position',
      'exp1-desc':           'MHCARE, software for home hospitalisation services.',
      'exp1-b1':             'Design and development of the document management architecture, in preparation for the Ségur Numérique / CNDA certification.',
      'exp1-b2':             'Development of document management interfaces.',
      'exp1-b3':             'Improvements, bug fixes and code reviews, back end and front end.',
      'exp2-date':           '2024, Toulouse',
      'exp2-title':          'Ampere Software Technology (Renault), apprenticeship',
      'exp2-desc':           'Vehicle software updates (SUMS, UN-R156 regulation).',
      'exp2-b1':             'Analysis of teams, projects and existing tools.',
      'exp2-b2':             'Proposal of a solution to link system and software requirements to the codebase.',
      'exp2-b3':             'Method chosen with the teams, then coordination of the deployment.',
      'exp3-date':           '2023, Paris',
      'exp3-title':          'BUDDY, 3-month internship',
      'exp3-desc':           'Application helping young people with administrative tasks and tax filing.',
      'exp3-b1':             'Development of an internal administration panel to manage app content.',
      'exp3-b2':             'Testing, documentation and continuous integration, then deployment on Google Cloud.',
      'exp3-b3':             'Creation of a landing page with traffic tracking.',
      'exp4-date':           '2022, Casablanca',
      'exp4-title':          'NEOXIA, 3-month internship',
      'exp4-desc':           'Image recognition applied to damaged vehicles.',
      'exp4-b1':             'Building the training image dataset.',
      'exp4-b2':             'Development of a ResNet model that detects and classifies damage.',
      'exp4-b3':             'Performance comparison of several models.',
      'skills-h':            'Skills',
      'skills-data-ai':      'Data & AI',
      'skills-tools':        'Tools & Deployment',
      'edu-h':               'Education & Languages',
      'edu-h3':              'Education',
      'edu-enseeiht':        'INP ENSEEIHT, Toulouse',
      'edu-enseeiht-field':  'Software Engineering',
      'edu-malherbe':        'Lycée Malherbe, Caen',
      'edu-malherbe-field':  'Preparatory classes (CPGE)',
      'lang-h3':             'Languages',
      'lang-fr':             'French',
      'lang-en':             'English',
      'lang-es':             'Spanish',
      'lang-de':             'German',
      'lang-ar':             'Arabic',
      'lang-ar-level':       'Native',
      'assoc-h3':            'Associations',
      'assoc-photo':         'Photo7, photography club of ENSEEIHT',
      'assoc-photo-role':    'Vice-president',
      'assoc-tvn':           'TVN7, video club of ENSEEIHT',
      'assoc-tvn-role':      'Active member',
      'hobbies-h':           'Hobbies',
      'hobby-travel':        'Travel',
      'hobby-photo':         'Photography',
      'hobby-guitar':        'Guitar',
      'hobby-gym':           'Weightlifting',
      'hobby-triathlon':     'Triathlon',
      'contact-h':           'Contact',
      'contact-tagline':     'A question, a project, want to chat? Write to me.',
      'legal-h':             'Legal notice',
      'legal-p1':            'Site published by Mouad Akli. Hosting: GitHub Pages, GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.',
      'legal-p2':            'This site uses no cookies or trackers. Only your light/dark mode choice is stored in your browser. The host may log visitor IP addresses for security purposes.',
      'tags-tools':          'Tools',
    },
    fr: {
      'page-title':          'Mouad Akli, ingénieur fullstack à Toulouse',
      'nav-label':           'Navigation principale',
      'portrait-alt':        'Portrait de Mouad Akli, avec des lunettes et une veste noire, sur fond blanc',
      'skip-link':           'Aller au contenu',
      'theme-dark':          'Mode sombre',
      'theme-light':         'Mode clair',
      'nav-about':           'À propos',
      'nav-experience':      'Expériences',
      'nav-skills':          'Compétences',
      'nav-education':       'Formation',
      'nav-hobbies':         'Loisirs',
      'nav-contact':         'Contact',
      'hero-job':            'Ingénieur Fullstack, Toulouse',
      'hero-tagline':        "Ingénieur de l'ENSEEIHT, je développe des applications web complètes, aujourd'hui dans l'e-santé.",
      'cv-btn':              'Télécharger mon CV',
      'contact-cta':         'Me contacter',
      'about-h':             'À propos',
      'about-1':             "Je suis ingénieur logiciel, diplômé de l'INP ENSEEIHT. Chez MHCOMM, à Toulouse, je travaille sur MHCARE, un logiciel destiné aux établissements d'hospitalisation à domicile. J'y développe en Python et Django côté serveur, en AngularJS et React côté interface.",
      'about-2':             "Mon parcours m'a mené de Casablanca, où j'ai passé mon baccalauréat, à Caen pour la classe préparatoire, puis à Toulouse pour l'école d'ingénieurs. En chemin, j'ai entraîné un modèle qui repère les dommages sur des voitures, créé un panneau d'administration pour une application destinée aux jeunes et travaillé sur la traçabilité logicielle chez Ampere, du groupe Renault.",
      'about-3':             "J'aime transformer des idées en solutions concrètes, résoudre des problèmes et construire des choses qui ont un réel impact.",
      'exp-h':               'Expériences',
      'exp1-date':           "2025 – aujourd'hui, Toulouse",
      'exp1-title':          'MHCOMM, CDI',
      'exp1-desc':           "MHCARE, logiciel pour les établissements d'hospitalisation à domicile (HAD).",
      'exp1-b1':             "Conception et développement de l'architecture de gestion documentaire, en vue du certificat Ségur Numérique / CNDA.",
      'exp1-b2':             'Développement des interfaces de gestion de documents.',
      'exp1-b3':             'Évolutions, corrections et revues de code, backend et frontend.',
      'exp2-date':           '2024, Toulouse',
      'exp2-title':          'Ampere Software Technology (Renault), alternance',
      'exp2-desc':           'Mise à jour logicielle des véhicules (SUMS, règlement UN-R156).',
      'exp2-b1':             'Analyse des équipes, des projets et des outils en place.',
      'exp2-b2':             "Proposition d'une solution pour relier les exigences système et logicielles au code.",
      'exp2-b3':             'Choix de la méthode avec les équipes, puis coordination du déploiement.',
      'exp3-date':           '2023, Paris',
      'exp3-title':          'BUDDY, stage de 3 mois',
      'exp3-desc':           "Application qui aide les jeunes dans leur vie administrative et leur déclaration d'impôts.",
      'exp3-b1':             "Développement d'un panneau d'administration interne pour gérer le contenu de l'application.",
      'exp3-b2':             'Tests, documentation et intégration continue, puis déploiement sur Google Cloud.',
      'exp3-b3':             "Création d'une page de présentation, avec suivi du trafic.",
      'exp4-date':           '2022, Casablanca',
      'exp4-title':          'NEOXIA, stage de 3 mois',
      'exp4-desc':           "Reconnaissance d'images appliquée aux voitures endommagées.",
      'exp4-b1':             "Constitution de la base d'images d'entraînement.",
      'exp4-b2':             'Développement d'un modèle ResNet qui détecte et classe les dommages.',
      'exp4-b3':             'Comparaison des performances de plusieurs modèles.',
      'skills-h':            'Compétences',
      'skills-data-ai':      'Données et IA',
      'skills-tools':        'Outils et déploiement',
      'edu-h':               'Formation et langues',
      'edu-h3':              'Formation',
      'edu-enseeiht':        'INP ENSEEIHT, Toulouse',
      'edu-enseeiht-field':  'Sciences et ingénierie du logiciel',
      'edu-malherbe':        'Lycée Malherbe, Caen',
      'edu-malherbe-field':  'Classes préparatoires aux grandes écoles',
      'lang-h3':             'Langues',
      'lang-fr':             'Français',
      'lang-en':             'Anglais',
      'lang-es':             'Espagnol',
      'lang-de':             'Allemand',
      'lang-ar':             'Arabe',
      'lang-ar-level':       'Langue maternelle',
      'assoc-h3':            'Vie associative',
      'assoc-photo':         "Photo7, club photo de l'ENSEEIHT",
      'assoc-photo-role':    'Vice-président',
      'assoc-tvn':           "TVN7, club vidéo de l'ENSEEIHT",
      'assoc-tvn-role':      'Membre actif',
      'hobbies-h':           'Loisirs',
      'hobby-travel':        'Voyage',
      'hobby-photo':         'Photographie',
      'hobby-guitar':        'Guitare',
      'hobby-gym':           'Musculation',
      'hobby-triathlon':     'Triathlon',
      'contact-h':           'Contact',
      'contact-tagline':     "Une question, un projet, une envie d'échanger ? Écrivez-moi.",
      'legal-h':             'Mentions légales',
      'legal-p1':            'Site édité par Mouad Akli. Hébergement : GitHub Pages, GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.',
      'legal-p2':            "Ce site n'utilise ni cookie ni traceur. Seul votre choix de mode clair ou sombre est gardé dans votre navigateur. L'hébergeur peut enregistrer l'adresse IP des visiteurs pour des raisons de sécurité.",
      'tags-tools':          'Outils',
    }
  };

  let currentLang = 'en';
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'fr' || saved === 'en') currentLang = saved;
  } catch (e) {}

  const themeBtn = document.getElementById('theme-btn');
  const system = matchMedia('(prefers-color-scheme: dark)');

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    themeBtn.textContent = translations[currentLang][theme === 'dark' ? 'theme-light' : 'theme-dark'];
  };

  const savedTheme = () => {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  };

  applyTheme(root.dataset.theme);

  themeBtn.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('theme', theme); } catch (e) {}
  });

  system.addEventListener('change', (e) => {
    if (!savedTheme()) applyTheme(e.matches ? 'dark' : 'light');
  });

  const menuBtn = document.getElementById('menu-btn');
  const menu = document.getElementById('menu');

  const toggleMenu = (open) => {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };

  menuBtn.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) toggleMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      toggleMenu(false);
      menuBtn.focus();
    }
  });

  const langBtn = document.getElementById('lang-btn');

  const applyLang = (lang) => {
    currentLang = lang;
    root.lang = lang;
    document.title = translations[lang]['page-title'];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (translations[lang][key] !== undefined) el.textContent = translations[lang][key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.dataset.i18nAria;
      if (translations[lang][key] !== undefined) el.setAttribute('aria-label', translations[lang][key]);
    });

    const portrait = document.querySelector('.portrait img');
    if (portrait) portrait.alt = translations[lang]['portrait-alt'];

    menu.setAttribute('aria-label', translations[lang]['nav-label']);

    applyTheme(root.dataset.theme);

    langBtn.textContent = lang === 'en' ? 'FR' : 'EN';
    langBtn.setAttribute('aria-label', lang === 'en' ? 'Passer en français' : 'Switch to English');

    try { localStorage.setItem('lang', lang); } catch (e) {}
  };

  langBtn.addEventListener('click', () => applyLang(currentLang === 'en' ? 'fr' : 'en'));
  applyLang(currentLang);
}
