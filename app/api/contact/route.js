import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import fs from 'fs';
import path from 'path';

const resend = new Resend(process.env.RESEND_API_KEY || 're_mock_key');

// In-memory rate limiting map for basic anti-spam protection
const rateLimitMap = new Map();

// Save message to local JSON file for the messaging dashboard
function saveMessage(data) {
  try {
    const dbPath = path.join(process.cwd(), 'data', 'messages.json');
    let messages = [];

    if (fs.existsSync(dbPath)) {
      const raw = fs.readFileSync(dbPath, 'utf-8');
      messages = JSON.parse(raw);
    }

    messages.unshift({
      id: Date.now().toString(),
      ...data,
      read: false,
      createdAt: new Date().toISOString(),
    });

    // Keep only last 500 messages
    if (messages.length > 500) messages = messages.slice(0, 500);

    fs.writeFileSync(dbPath, JSON.stringify(messages, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save message:', err);
  }
}

export async function POST(req) {
  try {
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    const now = Date.now();
    const windowMs = 60 * 1000;
    const maxRequests = 3;

    const userRequests = rateLimitMap.get(ip) || [];
    const validRequests = userRequests.filter((timestamp) => now - timestamp < windowMs);

    if (validRequests.length >= maxRequests) {
      return NextResponse.json(
        { error: 'Trop de requêtes. Veuillez patienter 1 minute avant de réessayer.' },
        { status: 429 }
      );
    }

    validRequests.push(now);
    rateLimitMap.set(ip, validRequests);

    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Tous les champs requis doivent être remplis.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Adresse e-mail invalide.' },
        { status: 400 }
      );
    }

    // Save to local messages.json
    saveMessage({ name, email, subject, message });

    // Send email via Resend if API key present
    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: process.env.CONTACT_EMAIL || 'oumar62976@gmail.com',
        subject: `[Portfolio OPB] ${subject} - De: ${name}`,
        replyTo: email,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #1e293b; background: #f8fafc; border-radius: 12px;">
            <h2 style="color: #3b82f6;">📬 Nouveau message de contact — Portfolio OPB</h2>
            <table style="width:100%; border-collapse: collapse;">
              <tr><td style="padding:8px 0; color:#64748b; font-size:12px;">NOM</td><td style="font-weight:600;">${name}</td></tr>
              <tr><td style="padding:8px 0; color:#64748b; font-size:12px;">EMAIL</td><td><a href="mailto:${email}">${email}</a></td></tr>
              <tr><td style="padding:8px 0; color:#64748b; font-size:12px;">SUJET</td><td style="font-weight:600;">${subject}</td></tr>
            </table>
            <hr style="border:none; border-top: 1px solid #e2e8f0; margin: 16px 0;"/>
            <p style="color:#64748b; font-size:12px; margin-bottom:8px;">MESSAGE</p>
            <p style="white-space: pre-wrap; background: #ffffff; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0;">${message}</p>
          </div>
        `,
      });
    } else {
      console.log('📬 Mock Contact Form Submission:', { name, email, subject, message });
    }

    return NextResponse.json({ success: true, message: 'Message envoyé avec succès !' });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: 'Une erreur est survenue lors de l\'envoi du message.' },
      { status: 500 }
    );
  }
}
