'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, ChevronDown, Menu, X, Globe } from 'lucide-react';
import { projectsData } from '@/data/projects';

export default function Navbar({ lang, setLang, t }) {
  const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isBlurActive, setIsBlurActive] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setIsBlurActive(false);
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const toggleLanguage = () => {
    setLang(lang === 'fr' ? 'en' : 'fr');
  };

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    setProjectsDropdownOpen(false);
  };

  return (
    <>
      {/* Floating Pill Navbar */}
      <header className="fixed top-3 sm:top-4 left-0 right-0 z-40 flex justify-center px-3 sm:px-4">
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`w-full max-w-5xl glass-pill rounded-full px-3 sm:px-6 py-2.5 transition-all duration-300 ${
            scrolled ? 'shadow-2xl border-white/20' : 'border-white/10'
          }`}
        >
          {/* === DESKTOP LAYOUT (md+) === */}
          <div className="hidden md:flex items-center justify-between">
            {/* Left: Logo & Brand */}
            <Link href="/" className="flex items-center space-x-2 group" onClick={handleNavClick}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <Box className="w-5 h-5" />
              </div>
              <span className="font-semibold tracking-tight text-white text-sm">OPB</span>
            </Link>

            {/* Center: Desktop Nav Links */}
            <div className="flex items-center space-x-6 text-sm font-medium">
              <Link href="#biography" className="text-slate-300 hover:text-white transition-colors">
                {t.nav.bio}
              </Link>
              <Link href="#stack" className="text-slate-300 hover:text-white transition-colors">
                {t.nav.stack}
              </Link>

              {/* Projects Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setProjectsDropdownOpen(true)}
                onMouseLeave={() => setProjectsDropdownOpen(false)}
              >
                <button
                  onClick={() => setProjectsDropdownOpen(!projectsDropdownOpen)}
                  className="flex items-center space-x-1 text-slate-300 hover:text-white transition-colors focus:outline-none py-1"
                >
                  <span>{t.nav.projects}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${projectsDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {projectsDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-60 glass-pill rounded-2xl p-2 shadow-2xl backdrop-blur-xl border border-white/10 bg-slate-950/90"
                    >
                      <div className="space-y-1">
                        {projectsData.map((project) => (
                          <Link
                            key={project.id}
                            href={`#project-${project.id}`}
                            onClick={() => setProjectsDropdownOpen(false)}
                            className="flex items-center justify-between px-3 py-2 text-xs rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-all"
                          >
                            <span className="font-medium">{project.title}</span>
                            <span className="text-[10px] text-slate-400">{project.category}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="#portfolio" className="text-slate-300 hover:text-white transition-colors">
                {t.nav.portfolio}
              </Link>
              <Link href="#contact" className="text-slate-300 hover:text-white transition-colors">
                {t.nav.contact}
              </Link>
            </div>

            {/* Right: Language + Avatar */}
            <div className="flex items-center space-x-3">
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-mono font-medium text-slate-200 hover:text-white glass-pill border border-white/15 hover:border-white/30 transition-all"
                aria-label="Switch Language"
              >
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span>{lang.toUpperCase()}</span>
              </button>

              <Link href="#biography" className="relative block group">
                <div className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-blue-500/50 group-hover:ring-blue-400 transition-all">
                  <Image src="/images/profile.jpg" alt="Oumar Pathé Bah" width={36} height={36} className="object-cover w-full h-full" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-slate-900" />
              </Link>
            </div>
          </div>

          {/* === MOBILE LAYOUT (< md) : 3-column grid === */}
          <div className="relative flex md:hidden items-center justify-between">
            {/* Left: Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-mono font-medium text-slate-200 hover:text-white glass-pill border border-white/15 hover:border-white/30 transition-all"
              aria-label="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>{lang.toUpperCase()}</span>
            </button>

            {/* Center: Logo (perfectly centered) */}
            <Link href="/" className="flex items-center space-x-2 group absolute left-1/2 -translate-x-1/2" onClick={handleNavClick}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <Box className="w-4 h-4" />
              </div>
              <span className="font-semibold tracking-tight text-white text-sm">OPB</span>
            </Link>

            {/* Right: Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-slate-300 hover:text-white glass-pill border border-white/10 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Fullscreen Overlay Modal Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            onAnimationComplete={() => {
              if (mobileMenuOpen) {
                setIsBlurActive(true);
              }
            }}
            className={`fixed inset-0 z-50 md:hidden bg-slate-950/98 flex flex-col justify-between p-6 sm:p-8 overflow-y-auto h-dvh transition-[backdrop-filter] duration-300 ${
              isBlurActive ? 'backdrop-blur-xl' : 'backdrop-blur-none'
            }`}
          >
            {/* Header in Overlay */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg">
                  <Box className="w-5 h-5" />
                </div>
                <span className="text-lg font-bold text-white">Oumar Pathé Bah</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-full glass-pill text-slate-300 hover:text-white border border-white/10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Fullscreen Centered Links */}
            <div className="flex flex-col items-center justify-center space-y-7 text-center py-12">
              <Link href="#biography" onClick={handleNavClick} className="text-2xl sm:text-3xl font-bold text-slate-100 hover:text-blue-400 transition-colors">
                {t.nav.bio}
              </Link>
              <Link href="#stack" onClick={handleNavClick} className="text-2xl sm:text-3xl font-bold text-slate-100 hover:text-blue-400 transition-colors">
                {t.nav.stack}
              </Link>
              <Link href="#projects" onClick={handleNavClick} className="text-2xl sm:text-3xl font-bold text-slate-100 hover:text-blue-400 transition-colors">
                {t.nav.projects}
              </Link>
              <Link href="#portfolio" onClick={handleNavClick} className="text-2xl sm:text-3xl font-bold text-slate-100 hover:text-blue-400 transition-colors">
                {t.nav.portfolio}
              </Link>
              <Link href="#contact" onClick={handleNavClick} className="text-2xl sm:text-3xl font-bold text-slate-100 hover:text-blue-400 transition-colors">
                {t.nav.contact}
              </Link>
            </div>

            {/* Footer inside Overlay */}
            <div className="flex items-center justify-between border-t border-white/10 pt-6 pb-2">
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-mono font-medium text-slate-200 glass-pill border border-white/15"
              >
                <Globe className="w-4 h-4 text-blue-400" />
                <span>{lang === 'fr' ? 'Switch to English 🇬🇧' : 'Passer en Français 🇫🇷'}</span>
              </button>
              <span className="text-xs text-slate-400 font-mono">OPB GROUPE</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
