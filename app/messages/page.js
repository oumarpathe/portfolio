'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, MailOpen, Trash2, LogOut, RefreshCw, Eye, Clock,
  User, AtSign, MessageSquare, ShieldAlert, Inbox, CheckCheck, Box
} from 'lucide-react';

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

export default function MessagesPage() {
  const [pwd, setPwd] = useState('');
  const [inputPwd, setInputPwd] = useState('');
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [authError, setAuthError] = useState('');
  const [deleting, setDeleting] = useState(null);

  const fetchMessages = useCallback(async (password) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/messages?pwd=${encodeURIComponent(password)}`);
      if (res.status === 401) {
        setError('Mot de passe incorrect');
        setPwd('');
        setLoading(false);
        return;
      }
      const data = await res.json();
      if (Array.isArray(data)) setMessages(data);
      else setError(data.error || 'Erreur');
    } catch {
      setError('Erreur réseau');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setAuthError('');
    if (!inputPwd.trim()) { setAuthError('Entrez le mot de passe'); return; }
    setPwd(inputPwd);
  };

  useEffect(() => {
    if (pwd) fetchMessages(pwd);
  }, [pwd, fetchMessages]);

  const markRead = async (id) => {
    await fetch(`/api/messages?pwd=${encodeURIComponent(pwd)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    setMessages((prev) => prev.map((m) => m.id === id ? { ...m, read: true } : m));
  };

  const deleteMsg = async (id) => {
    setDeleting(id);
    await fetch(`/api/messages?pwd=${encodeURIComponent(pwd)}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (selected?.id === id) setSelected(null);
    setDeleting(null);
  };

  const openMessage = (msg) => {
    setSelected(msg);
    if (!msg.read) markRead(msg.id);
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  // ── LOGIN SCREEN ──
  if (!pwd) {
    return (
      <div className="min-h-screen bg-[#090a0f] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <div className="glass-card p-8 rounded-3xl border border-white/10 space-y-6">
            {/* Logo */}
            <div className="flex flex-col items-center space-y-3 mb-2">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Box className="w-6 h-6 text-white" />
              </div>
              <div className="text-center">
                <h1 className="text-xl font-bold text-white">Messagerie OPB</h1>
                <p className="text-xs text-slate-400 font-mono mt-1">Accès sécurisé · Portfolio Admin</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
              <ShieldAlert className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <p className="text-xs text-blue-300">Zone privée — Accès réservé</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-2">MOT DE PASSE ADMIN</label>
                <input
                  type="password"
                  value={inputPwd}
                  onChange={(e) => setInputPwd(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors text-sm"
                  autoFocus
                />
                {authError && <p className="text-xs text-rose-400 mt-1.5">{authError}</p>}
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm shadow-lg shadow-blue-600/30 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Mail className="w-4 h-4" />
                <span>Accéder à la messagerie</span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  // ── DASHBOARD ──
  return (
    <div className="min-h-screen bg-[#090a0f] text-slate-100">
      {/* Top bar */}
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center">
              <Box className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">Messagerie Portfolio</h1>
              <p className="text-[10px] text-slate-400 font-mono">OPB Admin</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            {unreadCount > 0 && (
              <span className="px-2.5 py-1 rounded-full bg-blue-600 text-white text-xs font-bold">
                {unreadCount} non lu{unreadCount > 1 ? 's' : ''}
              </span>
            )}
            <button
              onClick={() => fetchMessages(pwd)}
              disabled={loading}
              className="p-2 rounded-xl glass-pill border border-white/10 hover:bg-white/10 text-slate-300 hover:text-white transition-all"
              title="Rafraîchir"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={() => { setPwd(''); setMessages([]); setSelected(null); }}
              className="p-2 rounded-xl glass-pill border border-white/10 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 transition-all"
              title="Déconnexion"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {error && (
          <div className="mb-4 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
            {error}
          </div>
        )}

        {messages.length === 0 && !loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center">
              <Inbox className="w-8 h-8 text-slate-500" />
            </div>
            <p className="text-slate-400 font-medium">Aucun message pour le moment</p>
            <p className="text-xs text-slate-600 font-mono">Les demandes de projet apparaîtront ici</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
            {/* Messages List */}
            <div className="lg:col-span-5 space-y-2">
              <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-3">
                {messages.length} message{messages.length > 1 ? 's' : ''}
              </p>
              <AnimatePresence>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    onClick={() => openMessage(msg)}
                    className={`cursor-pointer p-4 rounded-2xl border transition-all duration-200 ${
                      selected?.id === msg.id
                        ? 'border-blue-500/50 bg-blue-500/10'
                        : msg.read
                        ? 'border-white/5 glass-card hover:border-white/15'
                        : 'border-blue-500/20 bg-blue-500/5 hover:border-blue-500/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start space-x-3 min-w-0">
                        <div className={`mt-0.5 flex-shrink-0 ${msg.read ? 'text-slate-500' : 'text-blue-400'}`}>
                          {msg.read ? <MailOpen className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className={`text-sm font-semibold truncate ${msg.read ? 'text-slate-300' : 'text-white'}`}>
                              {msg.name}
                            </p>
                            {!msg.read && (
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-slate-400 truncate">{msg.subject}</p>
                          <p className="text-[11px] text-slate-600 font-mono mt-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatDate(msg.createdAt)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteMsg(msg.id); }}
                        disabled={deleting === msg.id}
                        className="p-1.5 rounded-lg hover:bg-rose-500/10 text-slate-600 hover:text-rose-400 transition-all flex-shrink-0"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Message Detail */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {selected ? (
                  <motion.div
                    key={selected.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="glass-card p-5 sm:p-8 rounded-3xl border border-white/10 space-y-6 sticky top-24"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <CheckCheck className="w-4 h-4 text-emerald-400" />
                          <span className="text-xs font-mono text-emerald-400">Lu</span>
                        </div>
                        <h2 className="text-lg sm:text-xl font-bold text-white">{selected.subject}</h2>
                      </div>
                      <button
                        onClick={() => deleteMsg(selected.id)}
                        className="p-2 rounded-xl hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 transition-all flex-shrink-0"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Sender Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="glass-pill p-3 rounded-xl border border-white/10 flex items-center space-x-3">
                        <User className="w-4 h-4 text-blue-400 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[10px] text-slate-500 font-mono">NOM</p>
                          <p className="text-sm font-semibold text-white truncate">{selected.name}</p>
                        </div>
                      </div>
                      <div className="glass-pill p-3 rounded-xl border border-white/10 flex items-center space-x-3">
                        <AtSign className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[10px] text-slate-500 font-mono">EMAIL</p>
                          <a
                            href={`mailto:${selected.email}`}
                            className="text-sm font-semibold text-blue-400 hover:text-blue-300 truncate block"
                          >
                            {selected.email}
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{formatDate(selected.createdAt)}</span>
                    </div>

                    {/* Message body */}
                    <div>
                      <div className="flex items-center space-x-2 mb-3">
                        <MessageSquare className="w-4 h-4 text-slate-400" />
                        <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Message</p>
                      </div>
                      <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-4 sm:p-5">
                        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                      </div>
                    </div>

                    {/* Reply CTA */}
                    <a
                      href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}
                      className="inline-flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm shadow-lg shadow-blue-600/30 transition-all duration-300"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Répondre par email</span>
                    </a>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hidden lg:flex flex-col items-center justify-center h-80 rounded-3xl border border-dashed border-white/10 text-center space-y-3"
                  >
                    <Eye className="w-8 h-8 text-slate-600" />
                    <p className="text-slate-500 text-sm">Sélectionnez un message</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
