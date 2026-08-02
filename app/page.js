'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Biography from '@/components/Biography';
import StackSection from '@/components/StackSection';
import Projects from '@/components/Projects';
import Portfolio from '@/components/Portfolio';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { translations } from '@/data/translations';

export default function Home() {
  const [lang, setLang] = useState('fr');
  const t = translations[lang] || translations.fr;

  return (
    <main className="min-h-dvh bg-[#090a0f] text-slate-100 relative w-full overflow-x-hidden">
      <Navbar lang={lang} setLang={setLang} t={t} />
      <Hero lang={lang} t={t} />
      <Biography lang={lang} t={t} />
      <StackSection lang={lang} t={t} />
      <Projects lang={lang} t={t} />
      <Portfolio lang={lang} t={t} />
      <Contact lang={lang} t={t} />
      <Footer lang={lang} t={t} />
      <WhatsAppFloat />
    </main>
  );
}
