'use client';

import { motion } from 'framer-motion';
import { stackData } from '@/data/stack';
import { 
  Code2, Server, Database, Smartphone, Wrench, Layers
} from 'lucide-react';

const categoryIcons = {
  frontend: Code2,
  backend: Server,
  database: Database,
  mobile: Smartphone,
  devops: Wrench,
};

export default function StackSection({ lang = 'fr', t }) {
  return (
    <section id="stack" className="relative overflow-hidden py-16 sm:py-24 lg:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Background Glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3">
        <span className="text-blue-500 font-mono text-sm font-semibold tracking-wider uppercase">
          {t.stack.tag}
        </span>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          {t.stack.title}
        </h2>
        <p className="text-slate-400 text-sm sm:text-base lg:text-lg font-light px-2">
          {t.stack.subtitle}
        </p>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
        {stackData.map((cat, idx) => {
          const IconComponent = categoryIcons[cat.categoryKey] || Layers;
          const categoryTitle = t.stack.categories[cat.categoryKey] || cat.categoryKey;

          return (
            <motion.div
              key={cat.categoryKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-5 sm:p-6 rounded-3xl border border-white/10 hover:border-blue-500/30 transition-all duration-300 shadow-xl space-y-4 sm:space-y-5"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 pb-3 border-b border-white/10">
                <div className="p-2 sm:p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
                  <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {categoryTitle}
                </h3>
              </div>

              {/* Skill Items */}
              <div className="space-y-3 sm:space-y-4">
                {cat.items.map((item) => (
                  <div key={item.name} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-slate-200 font-medium">{item.name}</span>
                      <span className="text-blue-400">{item.level}</span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden p-0.5 border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: item.level }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
