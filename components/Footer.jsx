import Link from 'next/link';
import { Box, ArrowUp } from 'lucide-react';

export default function Footer({ lang = 'fr', t }) {
  return (
    <footer className="relative border-t border-white/10 py-8 sm:py-12 px-4 sm:px-6 bg-[#090a0f]">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6 sm:gap-4 md:flex-row md:justify-between">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white">
            <Box className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">Oumar Pathé Bah</p>
            <p className="text-xs text-slate-400 font-mono">{t.footer.role}</p>
          </div>
        </div>

        {/* Links - wraps on very small screens */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-400">
          <Link href="#biography" className="hover:text-white transition-colors">{t.nav.bio}</Link>
          <Link href="#stack" className="hover:text-white transition-colors">{t.nav.stack}</Link>
          <Link href="#projects" className="hover:text-white transition-colors">{t.nav.projects}</Link>
          <Link href="#portfolio" className="hover:text-white transition-colors">{t.nav.portfolio}</Link>
          <Link href="#contact" className="hover:text-white transition-colors">{t.nav.contact}</Link>
        </div>

        {/* Back to top + copyright */}
        <div className="flex items-center space-x-3">
          <p className="text-xs text-slate-500 font-mono">
            &copy; {new Date().getFullYear()} OPB. {t.footer.rights}
          </p>
          <a
            href="#"
            aria-label="Back to top"
            className="p-2 rounded-full glass-pill hover:bg-white/10 text-slate-300 hover:text-white transition-all border border-white/10 flex-shrink-0"
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
