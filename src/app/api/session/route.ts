import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('session');
  if (!sessionId) return NextResponse.json({ error: 'missing session' }, { status: 400 });

  const db = getDb();
  const row = db.prepare('SELECT id, name FROM sessions WHERE id = ?').get(sessionId) as
    | { id: string; name: string | null }
    | undefined;

  if (!row) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json({ sessionId: row.id, name: row.name });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { sessionId, name } = body as { sessionId?: string; name?: string };

  if (!sessionId || typeof sessionId !== 'string' || sessionId.length > 64) {
    return NextResponse.json({ error: 'invalid sessionId' }, { status: 400 });
  }

  const db = getDb();
  db.prepare(
    'INSERT INTO sessions (id, name) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET name = COALESCE(excluded.name, name)'
  ).run(sessionId, name?.trim() || null);

  const row = db.prepare('SELECT id, name FROM sessions WHERE id = ?').get(sessionId) as {
    id: string;
    name: string | null;
  };
  return NextResponse.json({ sessionId: row.id, name: row.name });
}
