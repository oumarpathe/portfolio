'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Code, Award } from 'lucide-react';

export default function Biography({ lang = 'fr', t }) {
  return (
    <section id="biography" className="relative overflow-hidden py-16 sm:py-24 lg:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <div className="relative w-48 h-48 xs:w-56 xs:h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-3xl overflow-hidden glass-card p-3 border border-white/10 shadow-2xl group">
            <div className="relative w-full h-full rounded-2xl overflow-hidden">
              <Image
                src="/images/profile.jpg"
                alt="Oumar Pathé Bah"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
            </div>

            {/* Quick Badge */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 p-3 sm:p-4 glass-pill rounded-xl border border-white/10 backdrop-blur-md">
              <p className="text-[10px] sm:text-xs text-blue-400 font-mono font-medium uppercase tracking-wider">Software Engineer</p>
              <h3 className="text-sm sm:text-lg font-bold text-white">Oumar Pathé Bah</h3>
              <p className="text-[10px] sm:text-xs text-slate-300">{t.contact.city}</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Biography Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-5 sm:space-y-6"
        >
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-blue-500 font-mono text-sm font-semibold tracking-wider uppercase">{t.bio.tag}</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              {t.bio.title}
            </h2>
          </div>

          <p className="text-slate-300 leading-relaxed font-light text-sm sm:text-base lg:text-lg text-center lg:text-left">
            {t.bio.p1}
          </p>

          <p className="text-slate-400 leading-relaxed font-light text-xs sm:text-sm lg:text-base text-center lg:text-left">
            {t.bio.p2}
          </p>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2 sm:pt-4">
            <div className="glass-card p-3 sm:p-4 rounded-2xl border border-white/10 flex items-start space-x-3">
              <div className="p-2 sm:p-2.5 rounded-xl bg-blue-500/10 text-blue-400 flex-shrink-0">
                <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-white">{t.bio.card1Title}</h4>
                <p className="text-[11px] sm:text-xs text-slate-400">{t.bio.card1Desc}</p>
              </div>
            </div>

            <div className="glass-card p-3 sm:p-4 rounded-2xl border border-white/10 flex items-start space-x-3">
              <div className="p-2 sm:p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 flex-shrink-0">
                <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-white">{t.bio.card2Title}</h4>
                <p className="text-[11px] sm:text-xs text-slate-400">{t.bio.card2Desc}</p>
              </div>
            </div>

            <div className="glass-card p-3 sm:p-4 rounded-2xl border border-white/10 flex items-start space-x-3">
              <div className="p-2 sm:p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 flex-shrink-0">
                <Code className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-white">{t.bio.card3Title}</h4>
                <p className="text-[11px] sm:text-xs text-slate-400">{t.bio.card3Desc}</p>
              </div>
            </div>

            <div className="glass-card p-3 sm:p-4 rounded-2xl border border-white/10 flex items-start space-x-3">
              <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 flex-shrink-0">
                <Award className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-white">{t.bio.card4Title}</h4>
                <p className="text-[11px] sm:text-xs text-slate-400">{t.bio.card4Desc}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
