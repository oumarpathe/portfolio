'use client';

import { motion } from 'framer-motion';

export default function WhatsAppFloat() {
  return (
    <motion.a
      href="https://wa.me/qr/7RUF5EGDJK2WF1"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.4, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Contacter via WhatsApp"
      className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-50 flex items-center justify-center w-13 h-13 rounded-full shadow-2xl group"
      style={{ width: '52px', height: '52px' }}
    >
      {/* Pulsing ring */}
      <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-20" />
      
      {/* Button */}
      <span className="relative flex items-center justify-center w-full h-full rounded-full bg-emerald-500 hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/40">
        {/* WhatsApp SVG icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-6 h-6 fill-white"
        >
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.496.65 4.835 1.784 6.87L2 30l7.372-1.762A13.937 13.937 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.43 11.43 0 01-5.818-1.593l-.418-.248-4.373 1.045 1.063-4.258-.273-.437A11.45 11.45 0 014.5 16C4.5 9.648 9.648 4.5 16 4.5S27.5 9.648 27.5 16 22.352 27.5 16 27.5zm6.29-8.51c-.344-.172-2.038-1.006-2.354-1.12-.317-.113-.547-.17-.777.17-.23.342-.89 1.12-1.09 1.35-.2.23-.4.258-.744.086-.344-.173-1.453-.536-2.768-1.708-1.022-.913-1.712-2.04-1.912-2.383-.2-.343-.022-.529.15-.7.154-.153.344-.4.516-.6.17-.2.228-.343.342-.572.113-.229.057-.43-.028-.6-.086-.172-.777-1.872-1.065-2.563-.28-.672-.564-.581-.777-.592l-.663-.012c-.23 0-.6.086-.914.43s-1.2 1.172-1.2 2.857 1.228 3.315 1.4 3.544c.172.229 2.42 3.695 5.864 5.184.82.354 1.46.565 1.958.723.823.26 1.572.224 2.163.136.66-.1 2.038-.833 2.327-1.637.286-.803.286-1.49.2-1.636-.086-.144-.315-.23-.66-.4z" />
        </svg>
      </span>

      {/* Tooltip */}
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
        WhatsApp
      </span>
    </motion.a>
  );
}
