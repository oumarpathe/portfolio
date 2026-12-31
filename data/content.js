export const site = {
  name: 'Oumar Pathé Bah',
  initials: 'OPB',
  url: 'https://www.oumarfl.com',
  description:
    'Développeur full-stack à Conakry. Je crée des logiciels de gestion ainsi que des applications web et mobiles pour les entreprises.',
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
      "Solution de gestion des ressources humaines avec pointage par QR code. Elle permet de suivre les présences, de gérer les congés et de produire des rapports.",
    tags: ['React', 'Laravel', 'React Native'],
    image: '/images/projects/g-point.webp',
    href: null,
    isPrivate: true,
  },
  {
    id: 'agrotechgn',
    title: 'AgrotechGN',
    description:
      "Application de gestion agricole pour suivre les parcelles et leurs superficies, planifier les tâches, gérer les stocks et mesurer la rentabilité.",
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    image: '/images/projects/agrotech.webp',
    href: 'https://agrotechgn.onrender.com',
    isPrivate: false,
  },
  {
    id: 'mservices',
    title: 'Mservices',
    description:
      "Site d'une entreprise de Conakry spécialisée en communication visuelle, Alucobond et découpe CNC, immobilier et agriculture. On y découvre ses services et ses réalisations, on lit son blog et on demande un devis. Un espace de connexion est également disponible.",
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    image: '/images/projects/mservices.webp',
    href: 'https://mservices-sigma.vercel.app',
    isPrivate: false,
  },
  {
    id: 'free-life',
    title: 'Free Life',
    description:
      "Application web installable qui simplifie les cotisations mensuelles entre amis. Chaque paiement est justifié puis validé, et le groupe suit sa caisse, son historique et ses reçus. Des rappels signalent les échéances.",
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    image: '/images/projects/free-life.webp',
    href: null,
    isPrivate: true,
  },
];

export const expertise = [
  {
    title: 'Interfaces',
    items: ['React', 'React Native', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    title: 'API et données',
    items: ['Node.js', 'Express', 'Laravel', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Outils',
    items: ['Git', 'GitHub', 'Vercel'],
  },
];

export const contact = {
  email: 'oumarpb9@gmail.com',
  phone: '+224 629 76 17 72',
  whatsapp: 'https://wa.me/224629761772',
  github: 'https://github.com/oumarpathe',
};
