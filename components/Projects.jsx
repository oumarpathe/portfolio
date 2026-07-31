'use client';

import { motion } from 'framer-motion';
import { ExternalLink, ShieldCheck, FolderGit2, ArrowUpRight } from 'lucide-react';
import { projectsData } from '@/data/projects';

export default function Projects({ lang = 'fr', t }) {
  return (
    <section id="projects" className="relative py-16 sm:py-24 lg:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3">
        <span className="text-blue-500 font-mono text-sm font-semibold tracking-wider uppercase">{t.projects.tag}</span>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          {t.projects.title}
        </h2>
        <p className="text-slate-400 text-sm sm:text-base lg:text-lg font-light px-2">
          {t.projects.subtitle}
        </p>
      </div>

      {/* Projects Grid - 2x2 Responsive Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
        {projectsData.map((project, index) => {
          const subtitle = lang === 'en' ? project.subtitle_en : project.subtitle_fr;
          const description = lang === 'en' ? project.desc_en : project.desc_fr;

          return (
            <motion.div
              key={project.id}
              id={`project-${project.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative glass-card rounded-3xl overflow-hidden border ${project.borderColor} shadow-2xl flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5`}
            >
              {/* Card Header */}
              <div className={`p-5 sm:p-8 bg-gradient-to-br ${project.accentColor} border-b border-white/5 relative overflow-hidden`}>
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <span className={`glass-pill px-3 py-1 rounded-full text-xs font-mono font-medium border ${project.badgeColor}`}>
                    {project.category}
                  </span>
                  <FolderGit2 className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400 group-hover:text-blue-400 transition-colors" />
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white group-hover:text-blue-300 transition-colors tracking-tight">
                  {project.title}
                </h3>
                <h4 className="text-xs sm:text-sm font-medium text-slate-300 font-mono mt-1">
                  {subtitle}
                </h4>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
                  {description}
                </p>

                <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-white/5">
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] sm:text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-900/80 text-slate-300 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Link */}
                  <div className="flex items-center justify-end pt-1">
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-blue-600/90 hover:bg-blue-500 text-white font-medium text-xs shadow-lg shadow-blue-600/30 hover:scale-105 transition-all group/link"
                      >
                        <span>{t.projects.viewLive}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center space-x-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass-pill text-slate-400 text-[11px] font-mono border border-white/10 select-none">
                        <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-400" />
                        <span>{lang === 'en' ? 'Internal / Enterprise System' : 'Système Interne / Privé'}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
