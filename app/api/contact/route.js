import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Rate limiting en mémoire (par IP, fenêtre 60s, max 3 requêtes)
const rateMap = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const window = 60_000;
  const max = 3;
  const hits = (rateMap.get(ip) || []).filter((t) => now - t < window);
  if (hits.length >= max) return false;
  hits.push(now);
  rateMap.set(ip, hits);
  return true;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req) {
  // Rate limiting
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? '127.0.0.1';
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Trop de tentatives. Veuillez patienter une minute.' },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Corps de requête invalide.' }, { status: 400 });
  }

  const { name, email, message, _trap } = body;

  // Honeypot : si le champ piège est rempli, on rejette silencieusement
  if (_trap) {
    return NextResponse.json({ ok: true });
  }

  // Validation
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return NextResponse.json({ error: 'Nom invalide.' }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: 'Adresse e-mail invalide.' }, { status: 400 });
  }
  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    return NextResponse.json({ error: 'Le message est trop court.' }, { status: 400 });
  }

  // Clé Resend obligatoire — pas de fallback
  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY manquante');
    return NextResponse.json(
      { error: 'Service de messagerie non configuré.' },
      { status: 503 }
    );
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const { error } = await resend.emails.send({
    from: 'Portfolio <onboarding@resend.dev>',
    to: 'oumarpb9@gmail.com',
    replyTo: email.trim(),
    subject: `[Portfolio] Message de ${name.trim()}`,
    text: `Nom : ${name.trim()}\nE-mail : ${email.trim()}\n\n${message.trim()}`,
    html: `
      <p><strong>Nom :</strong> ${escHtml(name.trim())}</p>
      <p><strong>E-mail :</strong> ${escHtml(email.trim())}</p>
      <hr />
      <p style="white-space:pre-wrap">${escHtml(message.trim())}</p>
    `,
  });

  if (error) {
    console.error('Resend error:', error);
    return NextResponse.json(
      { error: "L'envoi a échoué. Veuillez réessayer ou me contacter directement." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}

function escHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
