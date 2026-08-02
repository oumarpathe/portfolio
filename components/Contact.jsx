'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader2, Github, Linkedin, MessageSquare } from 'lucide-react';

export default function Contact({ lang = 'fr', t }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || t.contact.errorMsg);
      }

      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ loading: false, success: false, error: err.message });
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-16 sm:py-24 lg:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Background Accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-blue-600/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3">
        <span className="text-blue-500 font-mono text-sm font-semibold tracking-wider uppercase">{t.contact.tag}</span>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          {t.contact.title}
        </h2>
        <p className="text-slate-400 text-sm sm:text-base lg:text-lg font-light px-2">
          {t.contact.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Info & Social Links */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 space-y-6 sm:space-y-8"
        >
          <div className="glass-card p-5 sm:p-8 rounded-3xl border border-white/10 space-y-5 sm:space-y-6">
            <h3 className="text-lg sm:text-xl font-bold text-white">{t.contact.infoTitle}</h3>

            <div className="space-y-3 sm:space-y-4">
              <a
                href="mailto:oumar62976@gmail.com"
                className="flex items-center space-x-3 sm:space-x-4 p-2.5 sm:p-3 rounded-2xl hover:bg-white/5 transition-colors group"
              >
                <div className="p-2.5 sm:p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform flex-shrink-0">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400 font-mono">Email</p>
                  <p className="text-xs sm:text-sm font-medium text-white truncate">oumar62976@gmail.com</p>
                </div>
              </a>

              <a
                href="https://wa.me/qr/7RUF5EGDJK2WF1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 sm:space-x-4 p-2.5 sm:p-3 rounded-2xl hover:bg-white/5 transition-colors group"
              >
                <div className="p-2.5 sm:p-3 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform flex-shrink-0">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-mono">{t.contact.phone}</p>
                  <p className="text-xs sm:text-sm font-medium text-white">+224 629 76 17 72</p>
                </div>
              </a>

              <div className="flex items-center space-x-3 sm:space-x-4 p-2.5 sm:p-3 rounded-2xl">
                <div className="p-2.5 sm:p-3 rounded-xl bg-purple-500/10 text-purple-400 flex-shrink-0">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-mono">{t.contact.location}</p>
                  <p className="text-xs sm:text-sm font-medium text-white">{t.contact.city}</p>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-3 sm:pt-4 border-t border-white/10 space-y-3">
              <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">{t.contact.socialTitle}</p>
              <div className="flex items-center space-x-3">
                <a
                  href="https://github.com/oumarpathe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 sm:p-3 rounded-xl glass-pill hover:bg-white/10 text-slate-300 hover:text-white transition-all hover:scale-105 border border-white/10"
                >
                  <Github className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 sm:p-3 rounded-xl glass-pill hover:bg-white/10 text-slate-300 hover:text-white transition-all hover:scale-105 border border-white/10"
                >
                  <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a
                  href="https://wa.me/qr/7RUF5EGDJK2WF1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 sm:p-3 rounded-xl glass-pill hover:bg-white/10 text-slate-300 hover:text-white transition-all hover:scale-105 border border-white/10"
                >
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <form onSubmit={handleSubmit} className="glass-card p-5 sm:p-8 rounded-3xl border border-white/10 space-y-4 sm:space-y-5">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2">{t.contact.formTitle}</h3>

            {status.success && (
              <div className="flex items-center space-x-3 p-3 sm:p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                <span>{t.contact.successMsg}</span>
              </div>
            )}

            {status.error && (
              <div className="flex items-center space-x-3 p-3 sm:p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm">
                <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                <span>{status.error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 sm:mb-2">{t.contact.nameLabel}</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.contact.namePlaceholder}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-slate-900/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 sm:mb-2">{t.contact.emailLabel}</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.contact.emailPlaceholder}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-slate-900/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1.5 sm:mb-2">{t.contact.subjectLabel}</label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder={t.contact.subjectPlaceholder}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-slate-900/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1.5 sm:mb-2">{t.contact.messageLabel}</label>
              <textarea
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder={t.contact.messagePlaceholder}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-slate-900/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status.loading}
              className="w-full py-3 sm:py-4 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium text-sm shadow-lg shadow-blue-600/30 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              {status.loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.contact.sendingBtn}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{t.contact.sendBtn}</span>
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
