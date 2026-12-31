import Image from 'next/image';
import { ArrowUpRight, Lock } from 'lucide-react';
import { projects } from '@/data/content';
import SectionTitle from './SectionTitle';

export default function Projects() {
  return (
    <section id="projets" className="py-16 scroll-mt-20">
      <SectionTitle>Projets</SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group card flex flex-col overflow-hidden hover:-translate-y-1 hover:border-[#60a5fa]/50 transition duration-300"
          >
            <div className="px-4 pt-4 bg-gradient-to-br from-[#60a5fa]/15 via-[#818cf8]/10 to-transparent">
              <div className="rounded-t-xl overflow-hidden bg-white shadow-2xl shadow-black/30 ring-1 ring-black/10">
                <div className="flex gap-1.5 px-3 py-2 bg-neutral-100 border-b border-neutral-200" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                  <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
                  <span className="w-2 h-2 rounded-full bg-[#28c840]" />
                </div>
                <div className="relative aspect-[21/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`Capture d'écran de ${project.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col flex-1 p-6">
              <h3 className="flex items-center justify-between gap-2 text-lg font-semibold dark:text-neutral-100 text-neutral-900 mb-2">
                {project.title}
                {project.isPrivate && (
                  <span className="inline-flex items-center gap-1 text-xs font-normal text-neutral-500">
                    <Lock size={11} aria-hidden="true" /> Projet privé
                  </span>
                )}
              </h3>

              <p className="text-sm dark:text-neutral-400 text-neutral-600 leading-relaxed mb-5">
                {project.description}
              </p>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                <ul className="flex flex-wrap gap-2" aria-label="Technologies utilisées">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="text-xs font-medium px-2.5 py-1 rounded-full border dark:border-neutral-800 border-neutral-200 dark:text-[#93c5fd] text-[#1d4ed8]"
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
                    aria-label={`Voir le site ${project.title}`}
                    className="inline-flex items-center gap-1 text-sm font-medium dark:text-[#60a5fa] text-[#1d4ed8] hover:underline"
                  >
                    Voir le site
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
