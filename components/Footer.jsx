import { site } from '@/data/content';

export default function Footer() {
  return (
    <footer className="py-10 mt-8 border-t dark:border-neutral-800 border-neutral-200">
      <p className="text-xs dark:text-neutral-600 text-neutral-400 text-center">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
