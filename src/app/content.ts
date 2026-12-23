// Every visible text of the portfolio, in French and English.
// Project facts that don't depend on the language (links, images, stack)
// live in PROJECTS; their texts are in content[lang].projects[id].

export type Lang = "fr" | "en";

export const CONTACT = {
  email: "dhiaeaouragh0@gmail.com",
  phone: "+213 555 23 34 92",
  phoneHref: "tel:+213555233492",
  whatsapp: "https://wa.me/213555233492",
  github: "https://github.com/dhiaeaouragh0",
  githubLabel: "github.com/dhiaeaouragh0",
};

export type Category = "ecommerce" | "gaming" | "infra" | "mobile";

export type ProjectMeta = {
  id: string;
  category: Category;
  image: string;
  website?: string;
  github?: string;
  stack: string[];
  featured?: boolean;
};

export const SHOPS = [
  { id: "riha", name: "Riha", url: "https://riha.dhiae.space", image: "/images/shop-riha.webp" },
  { id: "miska", name: "Miska", url: "https://miska.website", image: "/images/shop-miska.webp" },
  { id: "miel", name: "Miel d'Or", url: "https://miel.dhiae.space/fr", image: "/images/shop-miel.webp" },
  { id: "bella", name: "Bella Maison", url: "https://bella.dhiae.space", image: "/images/shop-bella.webp", demo: true },
];

export const PROJECTS: ProjectMeta[] = [
  {
    id: "saas",
    category: "ecommerce",
    image: "/images/saas-shops.webp",
    stack: ["Node.js", "Express", "MongoDB", "React", "Next.js", "Vite", "Tailwind CSS", "Telegram API"],
    featured: true,
  },
  {
    id: "riha",
    category: "ecommerce",
    image: "/images/shop-riha.webp",
    website: "https://riha.dhiae.space",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "MongoDB", "i18n FR/AR"],
  },
  {
    id: "outerspace",
    category: "gaming",
    image: "/images/shop-skins.webp",
    website: "https://skins.dhiae.space",
    stack: ["React", "Node.js", "discord.js", "MySQL", "CounterStrikeSharp", "Linux"],
  },
  {
    id: "outer5",
    category: "gaming",
    image: "/images/outer5.webp",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "CS2"],
  },
  {
    id: "homeserver",
    category: "infra",
    image: "/images/server-3d.webp",
    stack: ["Linux", "Docker Compose", "Nginx Proxy Manager", "PM2", "ufw", "fail2ban", "MongoDB"],
  },
  {
    id: "dashboard",
    category: "infra",
    image: "/images/server-dashboard.webp",
    stack: ["Homepage", "Prometheus", "Grafana", "Loki", "Alloy", "blackbox_exporter", "cAdvisor", "Docker"],
  },
  {
    id: "streetwear",
    category: "ecommerce",
    image: "/images/streetwear.webp",
    github: "https://github.com/dhiaeaouragh0/cap-e-com",
    stack: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
  },
  {
    id: "gaming",
    category: "ecommerce",
    image: "/images/ecom2.webp",
    stack: ["React", "Vite", "Node.js", "MongoDB", "Tailwind CSS"],
  },
  {
    id: "ecom",
    category: "ecommerce",
    image: "/images/ecom1.webp",
    stack: ["React", "Node.js", "MongoDB"],
  },
  {
    id: "cowcar",
    category: "mobile",
    image: "/images/cowcar.webp",
    stack: ["Android", "Java", "XML", "SQL Server"],
  },
];

type ProjectText = { title: string; type: string; summary: string; highlights: string[] };

const fr = {
  meta: {
    title: "Aouragh Dhiaeddine | Développeur Full-Stack (React, Node.js)",
    description:
      "Développeur Full-Stack à Alger : boutiques en ligne, applications web sur mesure, hébergement et DevOps. Créateur d'une plateforme e-commerce SaaS.",
  },
  nav: { home: "Accueil", projects: "Projets", skills: "Compétences", about: "À propos", contact: "Contact", hire: "Me contacter", menu: "Menu" },
  common: {
    viewSite: "Voir le site",
    code: "Code source",
    privateCode: "Code privé",
    offline: "Hors ligne pour le moment",
    allProjects: "Tous les projets",
    demo: "démo",
    inProgress: "en cours",
    copy: "Copier",
    copied: "Copié",
  },
  home: {
    title: ["Avant, je montais des PC.", "Maintenant, je monte des sites."],
    intro: "Développeur full-stack à Alger. Je monte tout, de la vitrine au serveur, et je suis disponible en freelance ou en emploi.",
    ctaQuote: "Composer mon devis",
    rows: {
      saas: ["Carte mère", "Plateforme e-commerce", "Une API et un tableau de bord pour plusieurs boutiques, chacune avec son domaine et son équipe."],
      riha: ["Boutique", "Riha", "Une parfumerie. Un quiz de 7 questions recommande le bon parfum."],
      miska: ["Boutique", "Miska", "Une boutique de mode femme, payée à la livraison."],
      miel: ["Boutique", "Miel d'Or", "Du miel, sur la même plateforme et dans une tout autre ambiance."],
      outerspace: ["Jeu", "OUTER.SPACE", "Un serveur Counter-Strike 2, son site et le bot Discord qui vend les abonnements VIP."],
      outer5: ["Jeu", "OUTER5", "Des matchs CS2 en 5 contre 5 sur des serveurs algériens, pour un ping local."],
      homeserver: ["Boîtier", "Mon serveur", "La machine qui héberge tout ça. Je l'ai installée et je la surveille moi-même."],
      cowcar: ["Mobile", "CowCar", "Une application Android pour l'élevage. Chaque animal a son code QR."],
    } as Record<string, string[]>,
    status: { live: "En ligne", offline: "Hors ligne", done: "Terminé" },
    details: "Voir le détail",
    openTitle: "Ouvrez une boutique, voilà ce qu'il y a dedans",
    turn: "Faites-la tourner, touchez une pièce.",
    openText: "Comme dans un PC, chaque pièce compte. Je monte les quatre.",
    layers: [
      { name: "La vitrine", text: "Ce que voit le client : catalogue, commande, paiement à la livraison. En React." },
      { name: "Le tableau de bord", text: "Produits, stocks, commandes et équipe, au même endroit. Les chiffres montrés sont inventés." },
      { name: "L'API et la base", text: "Commandes, anti-fraude et alertes Telegram. En Node.js et MongoDB." },
      { name: "Le serveur", text: "Linux, Docker, HTTPS et une sauvegarde toutes les heures." },
    ],
    quoteTitle: "Composez votre devis",
    quoteText: "Cochez ce qu'il vous faut. Je vous réponds avec un prix et un délai.",
    parts: [
      { name: "Boutique en ligne", text: "Commande sans compte, paiement à la livraison, livraison par wilaya." },
      { name: "Application sur mesure", text: "Tableau de bord, outil interne, API ou espace client." },
      { name: "Hébergement", text: "Mise en ligne, nom de domaine, HTTPS, sauvegardes et surveillance." },
      { name: "Bot ou automatisation", text: "Discord, Telegram, alertes et tâches répétitives." },
    ],
    ticket: "Votre devis",
    empty: "Rien pour l'instant. Cochez une pièce.",
    price: "Prix",
    priceValue: "On en parle",
    sendWa: "Envoyer sur WhatsApp",
    sendMail: "Plutôt par e-mail",
    waHello: "Bonjour, je voudrais un devis pour :",
    storyTitle: "Du tournevis au terminal",
    storyMore: "Mon parcours complet",
    skillsMore: "Toutes mes compétences",
    endTitle: "On monte le vôtre ?",
  },
  projectsPage: {
    title: "Projets",
    intro:
      "Du e-commerce au gaming en passant par l'infrastructure : ce que j'ai construit, mis en ligne et que je maintiens.",
    filters: { all: "Tous", ecommerce: "E-commerce", gaming: "Gaming", infra: "Infrastructure", mobile: "Mobile" },
    shopsTitle: "Boutiques construites sur la plateforme",
    highlightsTitle: "Points clés",
  },
  projects: {
    saas: {
      title: "Plateforme e-\u2060commerce SaaS",
      type: "Produit principal, SaaS",
      summary:
        "Ma propre plateforme pour lancer des boutiques en ligne en Algérie. Une seule API et un seul tableau de bord servent plusieurs boutiques, chacune avec son domaine, son design et son équipe.",
      highlights: [
        "API multi-boutiques en Node.js, Express et MongoDB : produits à variantes, stocks, catégories, commandes et frais de livraison par wilaya.",
        "Tableau de bord d'administration : rôles propriétaire, admin et confirmateur, statistiques par confirmateur, export Excel des commandes.",
        "Anti-fraude pour le paiement à la livraison : doublons, historique du client, liste noire par téléphone et par IP.",
        "Alerte Telegram à chaque commande, conversions Meta et TikTok envoyées côté serveur.",
        "Images optimisées automatiquement en WebP, le tout hébergé sur mon serveur.",
      ],
    },
    riha: {
      title: "Riha, boutique de parfums",
      type: "E-commerce, Français et arabe",
      summary:
        "Une parfumerie en ligne construite sur ma plateforme, avec un quiz qui recommande le parfum idéal en 7 questions.",
      highlights: [
        "Quiz olfactif : un score de compatibilité calculé sur la famille, les notes, le moment et le budget.",
        "100 parfums classés par famille olfactive, avec des fiches en français et en arabe (affichage RTL).",
        "Commande en paiement à la livraison dans les 69 wilayas.",
      ],
    },
    outerspace: {
      title: "OUTER.SPACE, serveur CS2",
      type: "Gaming, Communauté",
      summary:
        "Un serveur Counter-Strike 2 algérien et tout ce qui l'entoure : le site web, le système VIP et le bot Discord qui vend et gère les abonnements.",
      highlights: [
        "Site web : statut du serveur en direct, tableau des scores, joueurs, catalogue de skins et challenges.",
        "Bot Discord : tickets d'achat VIP, suivi des ventes et rappels de renouvellement automatiques lus dans MySQL.",
        "Serveur Linux et plugins CounterStrikeSharp : VIP, tags, classements et annonces.",
      ],
    },
    outer5: {
      title: "OUTER5",
      type: "Gaming, Plateforme compétitive",
      summary:
        "Une plateforme compétitive inspirée de Faceit : des matchs CS2 en 5v5 sur des serveurs algériens, pour jouer avec un ping local.",
      highlights: [
        "Matchmaking, matchs compétitifs et profils de joueurs.",
        "Back-end TypeScript et PostgreSQL relié aux serveurs de jeu.",
      ],
    },
    homeserver: {
      title: "Serveur maison et hébergement",
      type: "Infrastructure, DevOps",
      summary:
        "Le serveur Linux qui héberge tous mes projets : sites, API, bases de données, serveurs de jeu et bots, avec HTTPS, sauvegardes et supervision.",
      highlights: [
        "18 domaines derrière Nginx Proxy Manager, avec certificats HTTPS Let's Encrypt renouvelés automatiquement et DDNS.",
        "Applications en conteneurs Docker Compose (front, API, PostgreSQL, Redis), chacune sur son réseau, et apps Node.js sous PM2.",
        "Déploiements sans coupure avec retour automatique à la version précédente en cas d'erreur.",
        "Sauvegardes MongoDB toutes les heures, pare-feu ufw et fail2ban.",
      ],
    },
    dashboard: {
      title: "Tableau de bord et supervision du serveur",
      type: "Infrastructure, Monitoring",
      summary:
        "Un tableau de bord privé qui montre en un coup d'œil l'état de chaque site, conteneur et serveur de jeu, avec métriques, logs et alertes derrière.",
      highlights: [
        "Page d'accueil Homepage : statut en direct de chaque site, conteneur Docker et du serveur CS2, CPU, RAM, température.",
        "Sondes HTTPS toutes les minutes sur chaque domaine (statut, temps de réponse, expiration des certificats SSL).",
        "Logs centralisés avec Loki et Alloy (conteneurs, accès Nginx, journal systemd), dashboards Grafana.",
        "Accès à l'API Docker en lecture seule via un proxy, et tableau de bord protégé par login.",
      ],
    },
    streetwear: {
      title: "Boutique streetwear",
      type: "E-commerce",
      summary: "Une boutique de vêtements et d'accessoires streetwear : catalogue, fiches produits et panier.",
      highlights: [],
    },
    gaming: {
      title: "Boutique d'accessoires gaming",
      type: "E-commerce",
      summary: "Une marketplace d'accessoires gaming en stack MERN, avec son tableau de bord d'administration.",
      highlights: [],
    },
    ecom: {
      title: "Site e-\u2060commerce",
      type: "E-commerce",
      summary: "Un site e-commerce classique en React, Node.js et MongoDB.",
      highlights: [],
    },
    cowcar: {
      title: "CowCar",
      type: "Application mobile",
      summary: "Une application Android de gestion d'élevage bovin, avec identification des animaux par code QR.",
      highlights: [],
    },
  } as Record<string, ProjectText>,
  skillsPage: {
    title: "Compétences",
    intro: "Les technologies que j'utilise vraiment, regroupées par ce que j'ai construit avec.",
    usedIn: "Utilisé dans\u00a0:",
    groups: [
      {
        id: "frontend",
        title: "Front-end",
        items: ["React", "Next.js", "Vite", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui (Radix)", "React Hook Form + Zod", "TanStack Query", "Recharts", "Motion et GSAP", "next-intl", "Sites bilingues FR/AR (RTL)"],
        usedIn: "Riha, Miska, Miel d'Or, Bella Maison, tableau de bord SaaS, OUTER.SPACE",
      },
      {
        id: "backend",
        title: "Back-end",
        items: ["Node.js", "Express", "API REST", "Authentification JWT et bcrypt", "Upload et traitement d'images (Multer, Sharp)", "E-mails (Nodemailer, Resend)", "Exports Excel", "Rate limiting", "discord.js", "Python (Flask, pandas)", "C / C++ (bases)"],
        usedIn: "Plateforme SaaS, bot Discord VIP, OUTER5",
      },
      {
        id: "data",
        title: "Bases de données",
        items: ["MongoDB et Mongoose", "MySQL", "PostgreSQL", "SQL Server", "Oracle", "Sauvegardes et restauration"],
        usedIn: "Plateforme SaaS, OUTER.SPACE, OUTER5, CowCar",
      },
      {
        id: "integrations",
        title: "E-\u2060commerce et intégrations",
        items: ["Paiement à la livraison", "Livraison par wilaya", "API Conversions Meta", "TikTok Events API", "Notifications Telegram", "Cloudinary", "EmailJS"],
        usedIn: "Plateforme SaaS et ses boutiques, ce portfolio",
      },
      {
        id: "devops",
        title: "Infrastructure et DevOps",
        items: ["Linux (Ubuntu)", "Bash", "Docker et Docker Compose", "Nginx Proxy Manager", "PM2", "systemd", "HTTPS Let's Encrypt", "DDNS", "Déploiement avec rollback", "Git et GitHub"],
        usedIn: "Mon serveur, qui héberge tous ces projets",
      },
      {
        id: "security",
        title: "Supervision et sécurité",
        items: ["Prometheus", "Grafana", "Loki et Alloy", "blackbox_exporter", "cAdvisor", "Pare-feu ufw", "fail2ban", "Gestion des secrets"],
        usedIn: "Le tableau de bord, les alertes et la protection de mon serveur",
      },
      {
        id: "network",
        title: "Réseaux et systèmes distribués",
        items: ["TCP/IP", "SDN et OpenFlow", "Mininet", "Contrôleur POX", "Simulation ns-3", "Machine learning appliqué au réseau (scikit-learn)"],
        usedIn: "Master 2 RSD à l'USTHB : TP SDN et simulation de réseaux",
      },
      {
        id: "mobile",
        title: "Mobile",
        items: ["Android", "Java", "XML"],
        usedIn: "CowCar",
      },
      {
        id: "hardware",
        title: "Matériel et support IT",
        items: ["Montage et maintenance de PC", "Support technique", "Vente de matériel informatique"],
        usedIn: "2 ans d'expérience en entreprise informatique",
      },
    ],
    processTitle: "Comment je travaille",
    process: [
      { title: "Comprendre", text: "On définit ensemble le besoin, le public et ce qui doit marcher dès le premier jour." },
      { title: "Proposer", text: "Je propose une structure, des maquettes et un délai clair." },
      { title: "Construire", text: "Je développe par étapes, avec une version en ligne à tester à chaque étape." },
      { title: "Mettre en ligne et suivre", text: "Hébergement, domaine, HTTPS et sauvegardes, puis suivi et améliorations." },
    ],
  },
  aboutPage: {
    title: "À propos",
    bio: [
      "Je m'appelle Dhiaeddine Aouragh, développeur Full-Stack basé à Alger. Je suis en Master 2 Réseaux et Systèmes Distribués à l'USTHB.",
      "J'aime construire des produits complets et les voir utilisés. Ma plateforme e-commerce SaaS fait tourner de vraies boutiques : je m'occupe aussi bien de l'API que des interfaces, du serveur, des déploiements et du suivi des commandes.",
      "Avant le développement, j'ai passé 2 ans dans une entreprise informatique : montage de PC, support technique et vente. Cette expérience m'a appris à parler aux clients et à livrer des solutions qui fonctionnent.",
    ],
    facts: [
      { label: "Basé à", value: "Kouba, Alger" },
      { label: "Spécialité", value: "React, Node.js, DevOps" },
      { label: "Disponible pour", value: "Freelance, CDI, stage" },
    ],
    journeyTitle: "Parcours",
    journey: [
      {
        period: "2025 à 2026",
        title: "Master 2, Réseaux et Systèmes Distribués",
        place: "USTHB, Alger",
        text: "Architectures distribuées, réseaux et systèmes complexes.",
        current: true,
      },
      {
        period: "Aujourd'hui",
        title: "Développeur de ma plateforme e-\u2060commerce SaaS",
        place: "Projet personnel et clients",
        text: "Conception, développement, hébergement et suivi de boutiques en ligne pour des commerçants algériens.",
        current: true,
      },
      {
        period: "2024 à 2025",
        title: "Master 1, Réseaux et Systèmes Distribués",
        place: "USTHB, Alger",
        text: "Réseaux informatiques, systèmes répartis et cloud.",
      },
      {
        period: "2021 à 2024",
        title: "Licence, Ingénierie des Systèmes Informatiques et Logiciels",
        place: "USTHB, Alger",
        text: "Développement logiciel, algorithmique et génie logiciel.",
      },
      {
        period: "2 ans",
        title: "Technicien et conseiller informatique",
        place: "Entreprise informatique",
        text: "Montage et maintenance de PC, support technique et vente de matériel.",
      },
    ],
    languagesTitle: "Langues",
    languages: [
      { name: "Arabe", level: "Langue maternelle" },
      { name: "Français", level: "Intermédiaire avancé" },
      { name: "Anglais", level: "Intermédiaire" },
    ],
  },
  contactPage: {
    title: "Contact",
    intro: "Une boutique, une application, un serveur ou une offre d'emploi ? Écrivez-moi, je réponds rapidement.",
    formTitle: "Envoyer un message",
    name: "Nom",
    namePh: "Votre nom",
    email: "E-mail",
    emailPh: "vous@exemple.com",
    subject: "Sujet",
    subjectPh: "Boutique en ligne, mission, emploi…",
    message: "Message",
    messagePh: "Parlez-moi de votre projet…",
    send: "Envoyer le message",
    sending: "Envoi…",
    success: "Merci, votre message est bien parti. Je vous réponds très vite.",
    error: "Le message n'est pas parti. Votre texte est prêt pour WhatsApp, il reste à l'envoyer.",
    errorWa: "L'envoyer sur WhatsApp",
    direct: "Me joindre directement",
    whatsapp: "WhatsApp",
    phone: "Téléphone",
    location: "Localisation",
    locationValue: "Kouba, Alger, Algérie",
    availabilityTitle: "Disponible pour",
    availability: ["Missions freelance", "Un emploi en CDI", "Des projets collaboratifs", "Du conseil technique"],
  },
  footer: {
    tagline: "Développeur Full-Stack. Je conçois, développe et héberge des applications web complètes.",
    rights: "Tous droits réservés.",
  },
  notFound: {
    title: "Page introuvable",
    text: "Cette page n'existe pas ou a été déplacée.",
    back: "Retour à l'accueil",
  },
};

export type Content = typeof fr;

const en: Content = {
  meta: {
    title: "Aouragh Dhiaeddine | Full-Stack Developer (React, Node.js)",
    description:
      "Full-Stack developer in Algiers: online stores, custom web apps, hosting and DevOps. Creator of a multi-store e-commerce SaaS platform.",
  },
  nav: { home: "Home", projects: "Projects", skills: "Skills", about: "About", contact: "Contact", hire: "Get in touch", menu: "Menu" },
  common: {
    viewSite: "Visit site",
    code: "Source code",
    privateCode: "Private code",
    offline: "Offline for now",
    allProjects: "All projects",
    demo: "demo",
    inProgress: "in progress",
    copy: "Copy",
    copied: "Copied",
  },
  home: {
    title: ["I used to build PCs.", "Now I build websites."],
    intro: "Full-stack developer in Algiers. I build all of it, from the storefront to the server, and I'm open to freelance work and jobs.",
    ctaQuote: "Build my quote",
    rows: {
      saas: ["Motherboard", "E-commerce platform", "One API and one dashboard for several stores, each with its own domain and team."],
      riha: ["Store", "Riha", "A perfume shop. A 7-question quiz recommends the right fragrance."],
      miska: ["Store", "Miska", "A women's fashion store, paid on delivery."],
      miel: ["Store", "Miel d'Or", "Honey, on the same platform with a completely different mood."],
      outerspace: ["Game", "OUTER.SPACE", "A Counter-Strike 2 server, its website and the Discord bot that sells VIP subscriptions."],
      outer5: ["Game", "OUTER5", "5v5 CS2 matches on Algerian servers, for a local ping."],
      homeserver: ["Case", "My server", "The machine that hosts all of this. I set it up and watch over it myself."],
      cowcar: ["Mobile", "CowCar", "An Android app for cattle farms. Every animal has its own QR code."],
    },
    status: { live: "Live", offline: "Offline", done: "Finished" },
    details: "See the details",
    openTitle: "Open up an online store, here's what's inside",
    turn: "Turn it around, tap a part.",
    openText: "Like in a PC, every part matters. I build all four.",
    layers: [
      { name: "The storefront", text: "What the customer sees: catalogue, checkout, cash on delivery. In React." },
      { name: "The dashboard", text: "Products, stock, orders and team, in one place. The figures shown are made up." },
      { name: "The API and database", text: "Orders, fraud checks and Telegram alerts. In Node.js and MongoDB." },
      { name: "The server", text: "Linux, Docker, HTTPS and a backup every hour." },
    ],
    quoteTitle: "Build your quote",
    quoteText: "Tick what you need. I'll reply with a price and a timeline.",
    parts: [
      { name: "Online store", text: "Checkout without an account, cash on delivery, shipping rates per province." },
      { name: "Custom application", text: "Dashboard, internal tool, API or customer portal." },
      { name: "Hosting", text: "Launch, domain name, HTTPS, backups and monitoring." },
      { name: "Bot or automation", text: "Discord, Telegram, alerts and repetitive tasks." },
    ],
    ticket: "Your quote",
    empty: "Nothing yet. Tick a part.",
    price: "Price",
    priceValue: "Let's talk",
    sendWa: "Send on WhatsApp",
    sendMail: "By email instead",
    waHello: "Hello, I'd like a quote for:",
    storyTitle: "From screwdriver to terminal",
    storyMore: "My full background",
    skillsMore: "All my skills",
    endTitle: "Shall we build yours?",
  },
  projectsPage: {
    title: "Projects",
    intro: "From e-commerce to gaming and infrastructure: what I have built, shipped and keep running.",
    filters: { all: "All", ecommerce: "E-commerce", gaming: "Gaming", infra: "Infrastructure", mobile: "Mobile" },
    shopsTitle: "Stores built on the platform",
    highlightsTitle: "Highlights",
  },
  projects: {
    saas: {
      title: "E-\u2060commerce SaaS platform",
      type: "Main product, SaaS",
      summary:
        "My own platform for launching online stores in Algeria. One API and one dashboard serve several stores, each with its own domain, design and team.",
      highlights: [
        "Multi-store API in Node.js, Express and MongoDB: products with variants, stock, categories, orders and shipping rates per province.",
        "Admin dashboard: owner, admin and order-confirmer roles, per-confirmer statistics and Excel export of orders.",
        "Fraud checks for cash on delivery: duplicate orders, customer history, phone and IP blacklist.",
        "Telegram alert for every order, Meta and TikTok conversions sent server-side.",
        "Images automatically optimised to WebP, all hosted on my own server.",
      ],
    },
    riha: {
      title: "Riha, perfume store",
      type: "E-commerce, French and Arabic",
      summary: "An online perfume shop built on my platform, with a quiz that recommends the right fragrance in 7 questions.",
      highlights: [
        "Fragrance quiz: a match score based on scent family, notes, occasion and budget.",
        "100 perfumes sorted by scent family, with French and Arabic product pages (right-to-left layout).",
        "Cash-on-delivery checkout across all 69 Algerian provinces.",
      ],
    },
    outerspace: {
      title: "OUTER.SPACE, CS2 server",
      type: "Gaming, Community",
      summary:
        "An Algerian Counter-Strike 2 server and everything around it: the website, the VIP system and the Discord bot that sells and manages subscriptions.",
      highlights: [
        "Website: live server status, scoreboard, players, skin catalogue and challenges.",
        "Discord bot: VIP purchase tickets, sales tracking and automatic renewal reminders read from MySQL.",
        "Linux game server with CounterStrikeSharp plugins: VIP, tags, rankings and announcements.",
      ],
    },
    outer5: {
      title: "OUTER5",
      type: "Gaming, Competitive platform",
      summary:
        "A competitive platform inspired by Faceit: 5v5 CS2 matches on Algerian servers, so players get a local ping.",
      highlights: ["Matchmaking, competitive matches and player profiles.", "TypeScript and PostgreSQL back end connected to the game servers."],
    },
    homeserver: {
      title: "Home server and hosting",
      type: "Infrastructure, DevOps",
      summary:
        "The Linux server that hosts all my projects: websites, APIs, databases, game servers and bots, with HTTPS, backups and monitoring.",
      highlights: [
        "18 domains behind Nginx Proxy Manager, with auto-renewed Let's Encrypt HTTPS certificates and DDNS.",
        "Apps in Docker Compose containers (front end, API, PostgreSQL, Redis), each on its own network, and Node.js apps under PM2.",
        "Zero-downtime deploys that roll back to the previous version on error.",
        "Hourly MongoDB backups, ufw firewall and fail2ban.",
      ],
    },
    dashboard: {
      title: "Server dashboard and monitoring",
      type: "Infrastructure, Monitoring",
      summary:
        "A private dashboard that shows at a glance the state of every website, container and game server, with metrics, logs and alerts behind it.",
      highlights: [
        "Homepage start page: live status of every site, Docker container and the CS2 server, plus CPU, RAM and temperature.",
        "HTTPS probes every minute on every domain (status, response time, SSL certificate expiry).",
        "Centralised logs with Loki and Alloy (containers, Nginx access logs, systemd journal) and Grafana dashboards.",
        "Read-only Docker API access through a proxy, and a login-protected dashboard.",
      ],
    },
    streetwear: {
      title: "Streetwear store",
      type: "E-commerce",
      summary: "An online store for streetwear clothing and accessories: catalogue, product pages and cart.",
      highlights: [],
    },
    gaming: {
      title: "Gaming gear store",
      type: "E-commerce",
      summary: "A gaming accessories marketplace on the MERN stack, with its admin dashboard.",
      highlights: [],
    },
    ecom: {
      title: "E-\u2060commerce website",
      type: "E-commerce",
      summary: "A classic e-commerce website built with React, Node.js and MongoDB.",
      highlights: [],
    },
    cowcar: {
      title: "CowCar",
      type: "Mobile app",
      summary: "An Android app for managing cattle farms, with animal identification by QR code.",
      highlights: [],
    },
  },
  skillsPage: {
    title: "Skills",
    intro: "The technologies I actually use, grouped by what I built with them.",
    usedIn: "Used in:",
    groups: [
      {
        id: "frontend",
        title: "Front end",
        items: ["React", "Next.js", "Vite", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui (Radix)", "React Hook Form + Zod", "TanStack Query", "Recharts", "Motion and GSAP", "next-intl", "Bilingual FR/AR sites (RTL)"],
        usedIn: "Riha, Miska, Miel d'Or, Bella Maison, the SaaS dashboard, OUTER.SPACE",
      },
      {
        id: "backend",
        title: "Back end",
        items: ["Node.js", "Express", "REST APIs", "JWT and bcrypt authentication", "Image upload and processing (Multer, Sharp)", "Emails (Nodemailer, Resend)", "Excel exports", "Rate limiting", "discord.js", "Python (Flask, pandas)", "C / C++ (basics)"],
        usedIn: "The SaaS platform, the VIP Discord bot, OUTER5",
      },
      {
        id: "data",
        title: "Databases",
        items: ["MongoDB and Mongoose", "MySQL", "PostgreSQL", "SQL Server", "Oracle", "Backups and restores"],
        usedIn: "The SaaS platform, OUTER.SPACE, OUTER5, CowCar",
      },
      {
        id: "integrations",
        title: "E-\u2060commerce and integrations",
        items: ["Cash on delivery", "Delivery by wilaya", "Meta Conversions API", "TikTok Events API", "Telegram notifications", "Cloudinary", "EmailJS"],
        usedIn: "The SaaS platform and its shops, this portfolio",
      },
      {
        id: "devops",
        title: "Infrastructure and DevOps",
        items: ["Linux (Ubuntu)", "Bash", "Docker and Docker Compose", "Nginx Proxy Manager", "PM2", "systemd", "Let's Encrypt HTTPS", "DDNS", "Deploys with rollback", "Git and GitHub"],
        usedIn: "My server, which hosts all of these projects",
      },
      {
        id: "security",
        title: "Monitoring and security",
        items: ["Prometheus", "Grafana", "Loki and Alloy", "blackbox_exporter", "cAdvisor", "ufw firewall", "fail2ban", "Secrets management"],
        usedIn: "My server's dashboard, alerts and protection",
      },
      {
        id: "network",
        title: "Networks and distributed systems",
        items: ["TCP/IP", "SDN and OpenFlow", "Mininet", "POX controller", "ns-3 simulation", "Machine learning for networks (scikit-learn)"],
        usedIn: "Master's in Networks and Distributed Systems at USTHB: SDN and network simulation labs",
      },
      {
        id: "mobile",
        title: "Mobile",
        items: ["Android", "Java", "XML"],
        usedIn: "CowCar",
      },
      {
        id: "hardware",
        title: "Hardware and IT support",
        items: ["PC building and maintenance", "Technical support", "IT hardware sales"],
        usedIn: "2 years of experience at an IT company",
      },
    ],
    processTitle: "How I work",
    process: [
      { title: "Understand", text: "We define the need, the audience and what must work from day one." },
      { title: "Propose", text: "I suggest a structure, mock-ups and a clear timeline." },
      { title: "Build", text: "I develop step by step, with a live version to test at each stage." },
      { title: "Launch and support", text: "Hosting, domain, HTTPS and backups, then support and improvements." },
    ],
  },
  aboutPage: {
    title: "About",
    bio: [
      "I'm Dhiaeddine Aouragh, a Full-Stack developer based in Algiers. I'm in the second year of a Master's in Networks and Distributed Systems at USTHB.",
      "I like building complete products and seeing them used. My e-commerce SaaS platform runs real online stores: I handle the API, the interfaces, the server, the deployments and the order follow-up.",
      "Before development, I spent 2 years at an IT company building PCs, doing technical support and sales. It taught me to talk with customers and deliver solutions that work.",
    ],
    facts: [
      { label: "Based in", value: "Kouba, Algiers" },
      { label: "Focus", value: "React, Node.js, DevOps" },
      { label: "Open to", value: "Freelance, full-time, internship" },
    ],
    journeyTitle: "Journey",
    journey: [
      {
        period: "2025 to 2026",
        title: "Master's year 2, Networks and Distributed Systems",
        place: "USTHB, Algiers",
        text: "Distributed architectures, networks and complex systems.",
        current: true,
      },
      {
        period: "Today",
        title: "Developer of my e-\u2060commerce SaaS platform",
        place: "Own product and clients",
        text: "Designing, building, hosting and supporting online stores for Algerian merchants.",
        current: true,
      },
      {
        period: "2024 to 2025",
        title: "Master's year 1, Networks and Distributed Systems",
        place: "USTHB, Algiers",
        text: "Computer networks, distributed systems and cloud.",
      },
      {
        period: "2021 to 2024",
        title: "Bachelor's, Computer Systems and Software Engineering",
        place: "USTHB, Algiers",
        text: "Software development, algorithms and software engineering.",
      },
      {
        period: "2 years",
        title: "IT technician and sales advisor",
        place: "IT company",
        text: "PC building and maintenance, technical support and hardware sales.",
      },
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "Arabic", level: "Native" },
      { name: "French", level: "Upper intermediate" },
      { name: "English", level: "Intermediate" },
    ],
  },
  contactPage: {
    title: "Contact",
    intro: "A store, an app, a server or a job offer? Write to me, I reply quickly.",
    formTitle: "Send a message",
    name: "Name",
    namePh: "Your name",
    email: "Email",
    emailPh: "you@example.com",
    subject: "Subject",
    subjectPh: "Online store, project, job…",
    message: "Message",
    messagePh: "Tell me about your project…",
    send: "Send message",
    sending: "Sending…",
    success: "Thanks, your message is on its way. I'll get back to you soon.",
    error: "The message didn't go through. Your text is ready for WhatsApp, you just have to send it.",
    errorWa: "Send it on WhatsApp",
    direct: "Reach me directly",
    whatsapp: "WhatsApp",
    phone: "Phone",
    location: "Location",
    locationValue: "Kouba, Algiers, Algeria",
    availabilityTitle: "Open to",
    availability: ["Freelance projects", "A full-time job", "Collaborative projects", "Technical consulting"],
  },
  footer: {
    tagline: "Full-Stack developer. I design, build and host complete web applications.",
    rights: "All rights reserved.",
  },
  notFound: {
    title: "Page not found",
    text: "This page doesn't exist or has moved.",
    back: "Back to home",
  },
};

export const content: Record<Lang, Content> = { fr, en };
