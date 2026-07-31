import './globals.css';

export const metadata = {
  title: 'Oumar Pathé Bah | Full-Stack Software Engineer & OPB GROUPE',
  description: 'Portfolio professionnel d\'Oumar Pathé Bah, Développeur Full-Stack MERN & Laravel spécialisé en applications web haut de gamme, ERP et systèmes digitaux.',
  keywords: ['Oumar Pathé Bah', 'Software Engineer', 'React', 'Next.js', 'Node.js', 'Laravel', 'PostgreSQL', 'Conakry', 'Guinée', 'OPB GROUPE'],
  authors: [{ name: 'Oumar Pathé Bah' }],
  creator: 'Oumar Pathé Bah',
  metadataBase: new URL('https://oumarpathe.dev'),
  openGraph: {
    title: 'Oumar Pathé Bah | Software Engineer',
    description: 'Architecting scalable enterprise applications & modern web experiences.',
    url: 'https://oumarpathe.dev',
    siteName: 'Oumar Pathé Bah Portfolio',
    images: [
      {
        url: '/images/hero-mountain.png',
        width: 1200,
        height: 630,
        alt: 'Oumar Pathé Bah Portfolio',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Fira+Code:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#090a0f] text-slate-100 antialiased selection:bg-blue-500 selection:text-white min-h-screen w-full overflow-x-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
