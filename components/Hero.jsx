import Image from 'next/image';
import { site, contact } from '@/data/content';

export default function Hero() {
  return (
    <section className="pt-32 sm:pt-40 pb-20 flex flex-col items-center text-center">
      <div className="rounded-full p-[3px] bg-gradient-to-br from-[#60a5fa] via-[#818cf8] to-[#22d3ee] shadow-[0_0_60px_-10px_rgba(96,165,250,0.55)] mb-8">
        <Image
          src="/images/profile.jpg"
          alt={`Portrait de ${site.name}`}
          width={176}
          height={176}
          priority
          className="w-36 h-36 sm:w-44 sm:h-44 rounded-full object-cover border-4 border-white dark:border-[#0a0a0a]"
        />
      </div>

      <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight pb-1 mb-4 bg-gradient-to-b from-neutral-900 to-neutral-600 dark:from-white dark:to-neutral-400 bg-clip-text text-transparent">
        {site.name}
      </h1>
      <p className="max-w-xl text-base sm:text-lg leading-relaxed dark:text-neutral-400 text-neutral-600 mb-2">
        Développeur full-stack. Je crée des logiciels de gestion ainsi que des applications web et mobiles, pensés pour les besoins des entreprises.
      </p>
      <p className="text-sm text-neutral-500 mb-8">Conakry, Guinée</p>

      <div className="flex flex-col sm:flex-row gap-3 text-sm font-medium">
        <a
          href="#projets"
          className="px-6 py-3 rounded-full dark:bg-white bg-neutral-900 dark:text-neutral-900 text-white hover:-translate-y-0.5 transition-transform"
        >
          Voir mes projets
        </a>
        <a
          href={contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full border dark:border-neutral-700 border-neutral-300 dark:text-neutral-200 text-neutral-800 hover:border-[#60a5fa] hover:-translate-y-0.5 transition"
        >
          Me contacter sur WhatsApp
        </a>
      </div>
    </section>
  );
}
