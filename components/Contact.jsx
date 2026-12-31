'use client';

import { useState } from 'react';
import { contact } from '@/data/content';
import SectionTitle from './SectionTitle';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', _trap: '' });
  const [state, setState] = useState({ status: 'idle', error: null });

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setState({ status: 'loading', error: null });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setState({ status: 'error', error: data.error || 'Une erreur est survenue.' });
        return;
      }

      setState({ status: 'success', error: null });
      setForm({ name: '', email: '', message: '', _trap: '' });
    } catch {
      setState({ status: 'error', error: 'Impossible de joindre le serveur.' });
    }
  }

  return (
    <section id="contact" className="py-16 scroll-mt-20 max-w-2xl mx-auto">
      <SectionTitle>Contact</SectionTitle>

      {/* Liens directs */}
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm mb-8">
        <a
          href={`mailto:${contact.email}`}
          className="dark:text-neutral-400 text-neutral-600 hover:text-[#60a5fa] transition-colors"
        >
          {contact.email}
        </a>
        <a
          href={contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="dark:text-neutral-400 text-neutral-600 hover:text-[#60a5fa] transition-colors"
        >
          {contact.phone}
        </a>
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="dark:text-neutral-400 text-neutral-600 hover:text-[#60a5fa] transition-colors"
        >
          github.com/oumarpathe
        </a>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-4" noValidate>
        {/* Champ piège anti-spam — caché des humains */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor="_trap">Ne pas remplir</label>
          <input
            type="text"
            id="_trap"
            name="_trap"
            value={form._trap}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-xs dark:text-neutral-400 text-neutral-600 mb-1.5">
              Nom
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              className="w-full px-4 py-3 text-sm rounded-xl dark:bg-neutral-900 bg-neutral-50 dark:text-neutral-100 text-neutral-900 dark:border-neutral-700 border-neutral-300 border focus:outline-none focus:border-[#60a5fa] transition-colors"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-xs dark:text-neutral-400 text-neutral-600 mb-1.5">
              E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              className="w-full px-4 py-3 text-sm rounded-xl dark:bg-neutral-900 bg-neutral-50 dark:text-neutral-100 text-neutral-900 dark:border-neutral-700 border-neutral-300 border focus:outline-none focus:border-[#60a5fa] transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs dark:text-neutral-400 text-neutral-600 mb-1.5">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            className="w-full px-4 py-3 text-sm rounded-xl dark:bg-neutral-900 bg-neutral-50 dark:text-neutral-100 text-neutral-900 dark:border-neutral-700 border-neutral-300 border focus:outline-none focus:border-[#60a5fa] transition-colors resize-none"
          />
        </div>

        {state.status === 'error' && (
          <p role="alert" className="text-sm text-red-500">
            {state.error}
          </p>
        )}

        {state.status === 'success' && (
          <p role="status" className="text-sm text-emerald-500">
            Merci, votre message a bien été envoyé. Je vous répondrai rapidement.
          </p>
        )}

        <button
          type="submit"
          disabled={state.status === 'loading'}
          className="w-full px-6 py-3 text-sm font-medium rounded-full dark:bg-white bg-neutral-900 dark:text-neutral-900 text-white hover:bg-[#60a5fa] dark:hover:bg-[#60a5fa] dark:hover:text-neutral-900 hover:text-neutral-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {state.status === 'loading' ? 'Envoi…' : 'Envoyer'}
        </button>
      </form>
    </section>
  );
}
