'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { projectsData, techBadges } from '@/data/projects';

export default function Portfolio({ lang = 'fr', t }) {
  const [selectedTech, setSelectedTech] = useState('Tous');

  const filteredProjects = selectedTech === 'Tous'
    ? projectsData
    : projectsData.filter((p) => p.tags.includes(selectedTech));

  return (
    <section id="portfolio" className="relative overflow-hidden py-16 sm:py-24 lg:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Background Accent */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-3">
        <span className="text-blue-500 font-mono text-sm font-semibold tracking-wider uppercase">{t.portfolio.tag}</span>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          {t.portfolio.title}
        </h2>
        <p className="text-slate-400 text-sm sm:text-base lg:text-lg font-light px-2">
          {t.portfolio.subtitle}
        </p>
      </div>

      {/* Tech Filter Badges */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-14 px-2">
        {techBadges.map((tech) => (
          <button
            key={tech}
            onClick={() => setSelectedTech(tech)}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-mono font-medium transition-all duration-300 ${
              selectedTech === tech
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105'
                : 'glass-pill text-slate-400 hover:text-white border border-white/10 hover:border-white/20'
            }`}
          >
            {tech}
          </button>
        ))}
      </div>

      {/* Gallery Showcase Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <AnimatePresence>
          {filteredProjects.map((project) => {
            const description = lang === 'en' ? project.desc_en : project.desc_fr;
            const subtitle = lang === 'en' ? project.subtitle_en : project.subtitle_fr;

            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className={`group relative rounded-3xl overflow-hidden glass-card border ${project.borderColor} shadow-xl flex flex-col justify-between`}
              >
                {/* Header Banner */}
                <div className={`p-4 sm:p-6 bg-gradient-to-br ${project.accentColor} border-b border-white/5`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`glass-pill px-3 py-1 rounded-full text-[11px] font-mono font-medium border ${project.badgeColor}`}>
                      {project.category}
                    </span>
                    <FolderGit2 className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-0.5">{project.title}</h3>
                  <p className="text-xs text-slate-300 font-mono">{subtitle}</p>
                </div>

                {/* Body Content */}
                <div className="p-4 sm:p-6 space-y-3 sm:space-y-4 flex-1 flex flex-col justify-between">
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    {description}
                  </p>
                  
                  <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 pt-2 sm:pt-3 border-t border-white/5">
                    <div className="flex flex-wrap gap-1">
                      {project.tags.map((tTag) => (
                        <span key={tTag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                          {tTag}
                        </span>
                      ))}
                    </div>

                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-xs font-medium text-blue-400 hover:text-blue-300 flex-shrink-0"
                      >
                        <span>{t.projects.viewLive}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center space-x-1 text-[11px] font-mono text-slate-400 flex-shrink-0">
                        <ShieldCheck className="w-3 h-3 text-blue-400" />
                        <span>Privé</span>
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
