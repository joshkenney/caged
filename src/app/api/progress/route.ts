import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import type { CellState } from '@/lib/types';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('session');
  if (!sessionId) return NextResponse.json({ error: 'missing session' }, { status: 400 });

  const db = getDb();
  const rows = db
    .prepare('SELECT category_id, row_name, col_index, state FROM progress WHERE session_id = ?')
    .all(sessionId) as { category_id: string; row_name: string; col_index: number; state: CellState }[];

  return NextResponse.json({
    cells: rows.map((r) => ({
      categoryId: r.category_id,
      rowName: r.row_name,
      colIndex: r.col_index,
      state: r.state,
    })),
  });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { sessionId, categoryId, rowName, colIndex, state } = body as {
    sessionId?: string;
    categoryId?: string;
    rowName?: string;
    colIndex?: number;
    state?: string;
  };

  if (!sessionId || !categoryId || !rowName || colIndex === undefined) {
    return NextResponse.json({ error: 'missing fields' }, { status: 400 });
  }
  if (!['unset', 'progress', 'yes'].includes(state ?? '')) {
    return NextResponse.json({ error: 'invalid state' }, { status: 400 });
  }

  const db = getDb();
  const session = db.prepare('SELECT id FROM sessions WHERE id = ?').get(sessionId);
  if (!session) return NextResponse.json({ error: 'session not found' }, { status: 404 });

  if (state === 'unset') {
    db.prepare(
      'DELETE FROM progress WHERE session_id = ? AND category_id = ? AND row_name = ? AND col_index = ?'
    ).run(sessionId, categoryId, rowName, colIndex);
  } else {
    db.prepare(`
      INSERT INTO progress (session_id, category_id, row_name, col_index, state, updated_at)
      VALUES (?, ?, ?, ?, ?, datetime('now'))
      ON CONFLICT(session_id, category_id, row_name, col_index)
      DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at
    `).run(sessionId, categoryId, rowName, colIndex, state);
  }

  return new NextResponse(null, { status: 204 });
}

export async function DELETE(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('session');
  if (!sessionId) return NextResponse.json({ error: 'missing session' }, { status: 400 });

  const db = getDb();
  db.prepare('DELETE FROM progress WHERE session_id = ?').run(sessionId);
  return new NextResponse(null, { status: 204 });
}
