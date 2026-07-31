'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';

export default function Hero({ lang = 'fr', t }) {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-24 sm:pt-20">
      {/* Background Mountain Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-mountain.png"
          alt="Dramatic mountain background"
          fill
          priority
          className="object-cover object-center grayscale contrast-125 filter"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-[#090a0f]" />
        {/* Subtle Radial Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center justify-center w-full">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center space-x-2 glass-pill px-4 py-1.5 rounded-full text-xs font-medium text-blue-300 border border-blue-500/20 mb-8 shadow-xl"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{t.hero.badge}</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-4 sm:mb-6 leading-tight"
        >
          {t.hero.titleFirst} <span className="text-gradient-accent">{t.hero.titleLast}</span>
        </motion.h1>

        {/* Subtitle / Catchphrase */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base sm:text-xl md:text-2xl text-slate-300 font-light max-w-3xl mb-8 sm:mb-10 leading-relaxed px-2"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <Link
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-base shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300 group"
          >
            <span>{t.hero.btnProjects}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-full glass-pill hover:bg-white/10 text-slate-200 font-medium text-base border border-white/15 hover:border-white/30 hover:scale-105 transition-all duration-300"
          >
            <span>{t.hero.btnContact}</span>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
      >
        <Link href="#biography" className="flex flex-col items-center space-y-1">
          <span className="text-xs uppercase tracking-widest font-mono">{t.hero.scroll}</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-blue-400" />
        </Link>
      </motion.div>
    </section>
  );
}
