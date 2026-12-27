import { expertise } from '@/data/content';

export default function About() {
  return (
    <section id="a-propos" className="py-16 scroll-mt-20">
      <h2 className="text-xs font-semibold uppercase tracking-widest dark:text-neutral-500 text-neutral-400 mb-8">
        À propos
      </h2>

      <div className="space-y-5 dark:text-neutral-400 text-neutral-600 text-sm leading-relaxed mb-12">
        <p>
          Étudiant en L4 Informatique à l'Université Nongo Conakry (UNC) et fondateur de{' '}
          <span className="dark:text-neutral-200 text-neutral-800 font-medium">OPB GROUPE</span>,
          je construis des applications utilisées par des entreprises en Guinée — du logiciel
          RH aux plateformes agricoles.
        </p>
        <p>
          J'apprécie les interfaces qui s'effacent derrière leur utilité, le code qu'on peut
          relire six mois plus tard, et les projets où les contraintes techniques rejoignent
          un vrai besoin terrain.
        </p>
      </div>

      {/* Expertise */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {expertise.map((col) => (
          <div key={col.title}>
            <h3 className="text-xs font-semibold uppercase tracking-widest dark:text-neutral-500 text-neutral-400 mb-3">
              {col.title}
            </h3>
            <ul className="space-y-1.5">
              {col.items.map((item) => (
                <li
                  key={item}
                  className="text-sm dark:text-neutral-300 text-neutral-700"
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
