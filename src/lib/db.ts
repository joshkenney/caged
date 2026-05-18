import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const DB_PATH = process.env.DB_PATH ?? './data/caged.db';

const globalForDb = globalThis as unknown as { _cagedDb?: Database.Database };

export function getDb(): Database.Database {
  if (!globalForDb._cagedDb) {
    const resolved = path.resolve(DB_PATH);
    fs.mkdirSync(path.dirname(resolved), { recursive: true });
    const db = new Database(resolved);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    runMigrations(db);
    globalForDb._cagedDb = db;
  }
  return globalForDb._cagedDb;
}

function runMigrations(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS sessions (
      id         TEXT PRIMARY KEY,
      name       TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS progress (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id  TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
      category_id TEXT NOT NULL,
      row_name    TEXT NOT NULL,
      col_index   INTEGER NOT NULL,
      state       TEXT NOT NULL CHECK(state IN ('progress', 'yes')),
      updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(session_id, category_id, row_name, col_index)
    );

    CREATE INDEX IF NOT EXISTS idx_progress_session ON progress(session_id);
  `);
}
