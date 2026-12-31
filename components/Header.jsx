'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Github, MessageCircle, Mail, Sun, Moon, Menu, X } from 'lucide-react';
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
      className="p-1.5 rounded-md dark:text-neutral-500 text-neutral-500 dark:hover:text-neutral-200 hover:text-neutral-900 transition-colors"
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

function IconLink({ href, label, icon: Icon, onClick }) {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:');
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      onClick={onClick}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="p-1.5 rounded-md dark:text-neutral-500 text-neutral-500 dark:hover:text-neutral-200 hover:text-neutral-900 transition-colors"
    >
      <Icon size={16} />
    </a>
  );
}

const iconMap = { github: Github, whatsapp: MessageCircle, mail: Mail };

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Ferme le menu au resize vers desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const handler = (e) => { if (e.matches) setMenuOpen(false); };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Bloque le scroll body quand menu ouvert
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  function close() { setMenuOpen(false); }

  return (
    <>
      <header className="fixed top-3 left-3 right-3 z-50 max-w-3xl mx-auto rounded-full dark:bg-neutral-900/70 bg-white/70 backdrop-blur-xl border dark:border-white/10 border-neutral-200 shadow-lg shadow-black/5">
        <div className="px-5 h-14 flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            onClick={close}
            className="font-semibold text-sm tracking-tight dark:text-neutral-100 text-neutral-900 hover:text-[#60a5fa] transition-colors"
            aria-label={`${site.name}, accueil`}
          >
            {site.initials}
          </Link>

          {/* Desktop : nav + icônes + thème */}
          <div className="hidden sm:flex items-center gap-1">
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
            <div className="w-px h-4 dark:bg-neutral-700 bg-neutral-300 mx-1" aria-hidden="true" />
            {social.map((s) => {
              const Icon = iconMap[s.icon];
              if (!Icon) return null;
              return <IconLink key={s.icon} href={s.href} label={s.label} icon={Icon} />;
            })}
            <div className="w-px h-4 dark:bg-neutral-700 bg-neutral-300 mx-1" aria-hidden="true" />
            <ThemeToggle />
          </div>

          {/* Mobile : icônes sociales + thème + burger */}
          <div className="flex sm:hidden items-center gap-0.5">
            {social.map((s) => {
              const Icon = iconMap[s.icon];
              if (!Icon) return null;
              return <IconLink key={s.icon} href={s.href} label={s.label} icon={Icon} />;
            })}
            <div className="w-px h-4 dark:bg-neutral-700 bg-neutral-300 mx-1" aria-hidden="true" />
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              className="p-1.5 rounded-md dark:text-neutral-500 text-neutral-500 dark:hover:text-neutral-200 hover:text-neutral-900 transition-colors ml-0.5"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile déroulant */}
      {menuOpen && (
        <div className="fixed top-[4.75rem] left-3 right-3 z-40 rounded-3xl shadow-xl dark:bg-neutral-900 bg-white border dark:border-neutral-800 border-neutral-200 sm:hidden">
          <nav className="max-w-content mx-auto px-4 py-4 flex flex-col gap-1">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className="px-3 py-2.5 rounded-md text-sm dark:text-neutral-300 text-neutral-700 dark:hover:text-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800/50 hover:bg-neutral-100 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
