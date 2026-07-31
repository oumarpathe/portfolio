import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const ADMIN_PASSWORD = process.env.MESSAGES_PASSWORD || 'opbgroupe2024';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const pwd = searchParams.get('pwd');

  if (pwd !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  try {
    const dbPath = path.join(process.cwd(), 'data', 'messages.json');
    if (!fs.existsSync(dbPath)) {
      return NextResponse.json([]);
    }
    const raw = fs.readFileSync(dbPath, 'utf-8');
    return NextResponse.json(JSON.parse(raw));
  } catch (err) {
    return NextResponse.json({ error: 'Erreur lecture messages' }, { status: 500 });
  }
}

export async function PATCH(req) {
  const { searchParams } = new URL(req.url);
  const pwd = searchParams.get('pwd');

  if (pwd !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  try {
    const { id } = await req.json();
    const dbPath = path.join(process.cwd(), 'data', 'messages.json');
    if (!fs.existsSync(dbPath)) return NextResponse.json({ ok: true });

    const messages = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
    const updated = messages.map((m) => (m.id === id ? { ...m, read: true } : m));
    fs.writeFileSync(dbPath, JSON.stringify(updated, null, 2));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Erreur' }, { status: 500 });
  }
}

export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const pwd = searchParams.get('pwd');

  if (pwd !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  try {
    const { id } = await req.json();
    const dbPath = path.join(process.cwd(), 'data', 'messages.json');
    if (!fs.existsSync(dbPath)) return NextResponse.json({ ok: true });

    const messages = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
    const filtered = messages.filter((m) => m.id !== id);
    fs.writeFileSync(dbPath, JSON.stringify(filtered, null, 2));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Erreur' }, { status: 500 });
  }
}
