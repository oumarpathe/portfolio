export const site = {
  name: 'Oumar Pathé Bah',
  initials: 'OPB',
  url: 'https://www.oumarfl.com',
  description:
    'Développeur full-stack basé à Conakry. Je conçois des logiciels métier et des interfaces web/mobile.',
  ogImage: '/og.png',
};

export const nav = [
  { label: 'Projets', href: '#projets' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Contact', href: '#contact' },
];

export const social = [
  {
    label: 'GitHub',
    href: 'https://github.com/oumarpathe',
    icon: 'github',
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/224629761772',
    icon: 'whatsapp',
  },
  {
    label: 'E-mail',
    href: 'mailto:oumarpb9@gmail.com',
    icon: 'mail',
  },
];

export const projects = [
  {
    id: 'g-point',
    title: 'G-Point',
    description:
      'Logiciel de gestion du pointage par QR code et des ressources humaines. Suivi des présences, gestion des congés et génération de rapports.',
    tags: ['React', 'Laravel', 'React Native'],
    image: '/images/projects/g-point-sat.png',
    href: null,
    isPrivate: true,
  },
  {
    id: 'agrotechgn',
    title: 'AgrotechGN',
    description:
      'Application de gestion agricole : suivi des parcelles et des superficies, calendrier des tâches, suivi de la rentabilité, gestion des stocks.',
    tags: ['Laravel', 'Vue.js', 'MySQL'],
    image: '/images/projects/agrotechgn.png',
    href: 'https://agrotechgn.onrender.com',
    isPrivate: false,
  },
  {
    id: 'mservices',
    title: 'Mservices',
    description:
      "Site d'une entreprise de Conakry active dans quatre pôles : communication visuelle, Alucobond et découpe CNC, immobilier, agriculture. Présentation des services et réalisations, blog, demande de devis et espace de connexion.",
    tags: ['React', 'Node.js', 'MongoDB'],
    image: '/images/projects/mservices.png',
    href: 'https://mservices-sigma.vercel.app',
    isPrivate: false,
  },
];

export const expertise = [
  {
    title: 'Interfaces',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    title: 'API et données',
    items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Déploiement',
    items: ['Git', 'GitHub', 'Vercel', 'DNS', 'cPanel'],
  },
];

export const contact = {
  email: 'oumarpb9@gmail.com',
  phone: '+224 629 76 17 72',
  whatsapp: 'https://wa.me/224629761772',
  github: 'https://github.com/oumarpathe',
};
