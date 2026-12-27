'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Github, MessageCircle, Mail, Sun, Moon } from 'lucide-react';
import { nav, social, site } from '@/data/content';

function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = stored ? stored === 'dark' : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      title={dark ? 'Mode clair' : 'Mode sombre'}
      className="p-1.5 rounded-md text-neutral-500 hover:text-neutral-200 dark:hover:text-neutral-200 transition-colors"
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

function IconLink({ href, label, icon: Icon }) {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:');
  const props = isExternal
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className="p-1.5 rounded-md text-neutral-500 hover:text-neutral-200 dark:hover:text-neutral-200 transition-colors"
      {...props}
    >
      <Icon size={16} />
    </a>
  );
}

const iconMap = {
  github: Github,
  whatsapp: MessageCircle,
  mail: Mail,
};

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 dark:bg-[#0a0a0a]/90 bg-white/90 backdrop-blur-sm border-b dark:border-neutral-800/50 border-neutral-200/50">
      <div className="max-w-content mx-auto px-6 h-14 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="font-semibold text-sm tracking-tight dark:text-neutral-100 text-neutral-900 hover:text-[#60a5fa] transition-colors"
          aria-label={`${site.name} — accueil`}
        >
          {site.initials}
        </Link>

        {/* Navigation + icônes */}
        <div className="flex items-center gap-1">
          {/* Liens nav texte */}
          <nav className="flex items-center gap-1 mr-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-2 py-1 rounded-md text-sm dark:text-neutral-400 text-neutral-600 dark:hover:text-neutral-100 hover:text-neutral-900 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Séparateur */}
          <div className="w-px h-4 dark:bg-neutral-700 bg-neutral-300 mx-1" aria-hidden="true" />

          {/* Icônes sociales */}
          {social.map((s) => {
            const Icon = iconMap[s.icon];
            if (!Icon) return null;
            return <IconLink key={s.icon} href={s.href} label={s.label} icon={Icon} />;
          })}

          {/* Bascule thème */}
          <div className="w-px h-4 dark:bg-neutral-700 bg-neutral-300 mx-1" aria-hidden="true" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
