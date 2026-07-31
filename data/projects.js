export const projectsData = [
  {
    id: 'jao-guinee',
    title: 'JAO Guinée',
    subtitle_fr: 'Système de Pointage & Gestion des Présences RH',
    subtitle_en: 'RH Attendance & Time Tracking System',
    category: 'Enterprise / HR',
    desc_fr: 'Solution entreprise pour le suivi précis des heures de présence, gestion des retards, émargeur électronique et génération automatique de rapports RH pour les structures en Guinée.',
    desc_en: 'Enterprise solution for tracking attendance hours, managing tardiness, electronic signing, and automated HR reporting for organizations in Guinea.',
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
    live: null, // Private / Enterprise system
    isPrivate: true,
    accentColor: 'from-blue-600/30 via-indigo-600/20 to-slate-950',
    borderColor: 'border-blue-500/30',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30'
  },
  {
    id: 'g-point-sat',
    title: 'G-PoinT SAT',
    subtitle_fr: 'Plateforme ERP & Congés Multi-tenants',
    subtitle_en: 'Multi-tenant ERP & Leave Management SaaS',
    category: 'Enterprise / SaaS',
    desc_fr: 'Suite d\'entreprise avancée pour la gestion des demandes de congés, paie, kiosques biométriques et synchronisation multi-terminaux (Web, Kiosk & Mobile).',
    desc_en: 'Advanced enterprise suite for managing leave requests, payroll, biometric kiosks, and multi-terminal sync (Web, Kiosk & Mobile).',
    tags: ['React', 'Spring Boot', 'MariaDB', 'Docker', 'React Native'],
    live: null, // Private / Enterprise system
    isPrivate: true,
    accentColor: 'from-indigo-600/30 via-purple-600/20 to-slate-950',
    borderColor: 'border-indigo-500/30',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30'
  },
  {
    id: 'agrotechgn',
    title: 'AgrotechGN',
    subtitle_fr: 'Plateforme de Traçabilité & Gestion Agricole',
    subtitle_en: 'AgriTech Traceability & Logistics Platform',
    category: 'AgriTech',
    desc_fr: 'Solution numérique facilitant la mise en relation des producteurs agricoles guinéens, suivi de stocks, gestion logistique et prévisions d\'approvisionnement.',
    desc_en: 'Digital solution connecting Guinean agricultural producers, inventory tracking, logistics management, and supply forecasting.',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Bootstrap', 'REST API'],
    live: 'https://agrotechgn.onrender.com/',
    isPrivate: false,
    accentColor: 'from-emerald-600/30 via-teal-600/20 to-slate-950',
    borderColor: 'border-emerald-500/30',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
  },
  {
    id: 'mservices',
    title: 'Mservices Platform',
    subtitle_fr: 'Gestion Administrative & Prestations IT',
    subtitle_en: 'Administrative Management & IT Services',
    category: 'Web Application',
    desc_fr: 'Plateforme de gestion de prestations d\'ingénierie web, galerie de réalisations, espace administration multi-rôles et déploiement cloud synchronisé.',
    desc_en: 'Platform for managing IT engineering services, project gallery, multi-role admin interface, and synchronized cloud deployment.',
    tags: ['React', 'Node.js', 'MongoDB', 'Vercel', 'Tailwind CSS'],
    live: 'https://mservices-sigma.vercel.app/',
    isPrivate: false,
    accentColor: 'from-cyan-600/30 via-blue-600/20 to-slate-950',
    borderColor: 'border-cyan-500/30',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
  }
];

export const techBadges = [
  'Tous',
  'React',
  'Node.js',
  'Laravel',
  'PostgreSQL',
  'MongoDB',
  'Spring Boot',
  'React Native',
  'Tailwind CSS'
];
