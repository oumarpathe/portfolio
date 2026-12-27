import { site } from '@/data/content';

export default function Hero() {
  return (
    <section className="pt-32 pb-16">
      <h1 className="text-2xl font-semibold dark:text-neutral-100 text-neutral-900 mb-3">
        {site.name}
      </h1>
      <p className="dark:text-neutral-400 text-neutral-600 leading-relaxed">
        Développeur full-stack basé à Conakry, Guinée.{' '}
        <br className="hidden sm:block" />
        Je conçois des logiciels métier et des interfaces web/mobile.
      </p>
    </section>
  );
}
