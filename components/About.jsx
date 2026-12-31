import { expertise } from '@/data/content';
import SectionTitle from './SectionTitle';

export default function About() {
  return (
    <section id="a-propos" className="py-16 scroll-mt-20 text-center">
      <SectionTitle>À propos</SectionTitle>

      <div className="max-w-2xl mx-auto space-y-5 dark:text-neutral-400 text-neutral-600 text-base leading-relaxed mb-12">
        <p>
          Étudiant en Licence 4 Informatique à l'Université Nongo Conakry (UNC) et fondateur
          d'<span className="dark:text-neutral-200 text-neutral-800 font-medium">OPB GROUPE</span>,
          je développe des applications utilisées par des entreprises en Guinée, de la gestion
          des ressources humaines à l'agriculture.
        </p>
        <p>
          Je privilégie des interfaces claires, un code facile à maintenir et des projets qui
          répondent à un vrai besoin du terrain.
        </p>
      </div>

      {/* Expertise */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {expertise.map((col) => (
          <div key={col.title} className="card p-6">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-4">
              {col.title}
            </h3>
            <ul className="flex flex-wrap justify-center gap-2">
              {col.items.map((item) => (
                <li
                  key={item}
                  className="text-sm px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800/70 dark:text-neutral-200 text-neutral-700"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
