'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Lock } from 'lucide-react';
import { projects } from '@/data/content';

export default function Projects() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="projets" className="py-16 scroll-mt-20">
      <h2 className="text-xs font-semibold uppercase tracking-widest dark:text-neutral-500 text-neutral-400 mb-8">
        Projets
      </h2>

      <div className="flex flex-col gap-1">
        {projects.map((project) => {
          const isActive = hovered === null || hovered === project.id;

          return (
            <article
              key={project.id}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              className={`group rounded-lg p-4 -mx-4 transition-all duration-200 ${
                isActive
                  ? 'opacity-100'
                  : 'opacity-40'
              } ${
                hovered === project.id
                  ? 'dark:bg-neutral-800/50 bg-neutral-100'
                  : ''
              }`}
            >
              <div className="flex flex-col-reverse sm:flex-row sm:gap-6 gap-4">
                {/* Texte */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-sm dark:text-neutral-100 text-neutral-900 hover:text-[#60a5fa] transition-colors inline-flex items-center gap-1 group/link"
                      >
                        {project.title}
                        <ArrowUpRight
                          size={14}
                          className="opacity-0 group-hover/link:opacity-100 transition-opacity"
                        />
                      </a>
                    ) : (
                      <span className="font-medium text-sm dark:text-neutral-100 text-neutral-900 inline-flex items-center gap-1.5">
                        {project.title}
                        <span
                          title="Projet privé"
                          aria-label="Projet privé"
                          className="inline-flex"
                        >
                          <Lock size={11} className="dark:text-neutral-500 text-neutral-400" />
                        </span>
                      </span>
                    )}
                  </div>

                  <p className="text-sm dark:text-neutral-400 text-neutral-600 leading-relaxed mb-3">
                    {project.description}
                  </p>

                  <ul className="flex flex-wrap gap-2 mb-3" aria-label="Technologies utilisées">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="text-xs font-medium px-2 py-0.5 rounded-full dark:bg-neutral-800 bg-neutral-200 dark:text-[#60a5fa] text-[#2563eb]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#60a5fa] hover:underline"
                    >
                      Voir le site
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>

                {/* Image */}
                <div className="sm:w-36 sm:flex-shrink-0 w-full">
                  <div className="relative w-full sm:w-36 aspect-video rounded-md overflow-hidden border dark:border-neutral-700/50 border-neutral-200">
                    <Image
                      src={project.image}
                      alt={`Capture d'écran de ${project.title}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 144px"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
