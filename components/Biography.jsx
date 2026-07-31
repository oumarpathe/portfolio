'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Code, Award } from 'lucide-react';

export default function Biography({ lang = 'fr', t }) {
  return (
    <section id="biography" className="relative py-28 px-6 max-w-6xl mx-auto">
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden glass-card p-3 border border-white/10 shadow-2xl group">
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
            <div className="absolute bottom-6 left-6 right-6 p-4 glass-pill rounded-xl border border-white/10 backdrop-blur-md">
              <p className="text-xs text-blue-400 font-mono font-medium uppercase tracking-wider">Software Engineer</p>
              <h3 className="text-lg font-bold text-white">Oumar Pathé Bah</h3>
              <p className="text-xs text-slate-300">{t.contact.city}</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Biography Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-blue-500 font-mono text-sm font-semibold tracking-wider uppercase">{t.bio.tag}</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {t.bio.title}
            </h2>
          </div>

          <p className="text-slate-300 leading-relaxed font-light text-base sm:text-lg">
            {t.bio.p1}
          </p>

          <p className="text-slate-400 leading-relaxed font-light text-sm sm:text-base">
            {t.bio.p2}
          </p>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-start space-x-3">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">{t.bio.card1Title}</h4>
                <p className="text-xs text-slate-400">{t.bio.card1Desc}</p>
              </div>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-start space-x-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">{t.bio.card2Title}</h4>
                <p className="text-xs text-slate-400">{t.bio.card2Desc}</p>
              </div>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-start space-x-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">{t.bio.card3Title}</h4>
                <p className="text-xs text-slate-400">{t.bio.card3Desc}</p>
              </div>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-white/10 flex items-start space-x-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">{t.bio.card4Title}</h4>
                <p className="text-xs text-slate-400">{t.bio.card4Desc}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
