import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

// Store database in the project root
const DB_PATH = path.join(process.cwd(), "sus.db");

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (_db) return _db;

  _db = new Database(DB_PATH);

  // Enable WAL mode for better concurrent reads
  _db.pragma("journal_mode = WAL");
  _db.pragma("foreign_keys = ON");

  // Bootstrap schema on first connection
  initSchema(_db);

  return _db;
}

function initSchema(db: Database.Database) {
  db.exec(`
    -- ── Skills catalog ────────────────────────────────────
    CREATE TABLE IF NOT EXISTS skills (
      id         TEXT PRIMARY KEY,
      name       TEXT NOT NULL,
      category   TEXT NOT NULL,
      color      TEXT NOT NULL DEFAULT '#00ff88',
      icon       TEXT NOT NULL DEFAULT '⚡'
    );

    -- ── Users ─────────────────────────────────────────────
    CREATE TABLE IF NOT EXISTS users (
      id             TEXT PRIMARY KEY,
      name           TEXT NOT NULL,
      avatar         TEXT NOT NULL,
      location       TEXT NOT NULL DEFAULT '',
      bio            TEXT NOT NULL DEFAULT '',
      rating         REAL NOT NULL DEFAULT 0,
      sessions_count INTEGER NOT NULL DEFAULT 0,
      created_at     TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- ── Exchanges (one offer per user: teaches X, wants Y) ─
    CREATE TABLE IF NOT EXISTS exchanges (
      id              TEXT PRIMARY KEY,
      user_id         TEXT NOT NULL REFERENCES users(id),
      teaches_id      TEXT NOT NULL REFERENCES skills(id),
      learns_id       TEXT NOT NULL REFERENCES skills(id),
      match_score     INTEGER NOT NULL DEFAULT 0,
      status          TEXT NOT NULL DEFAULT 'active',
      created_at      TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- ── Sessions ──────────────────────────────────────────
    CREATE TABLE IF NOT EXISTS sessions (
      id            TEXT PRIMARY KEY,
      exchange_id   TEXT NOT NULL REFERENCES exchanges(id),
      scheduled_at  TEXT NOT NULL,
      duration_mins INTEGER NOT NULL DEFAULT 60,
      status        TEXT NOT NULL DEFAULT 'upcoming',
      notes         TEXT,
      rating        INTEGER,
      completed_at  TEXT
    );

    -- ── Messages ──────────────────────────────────────────
    CREATE TABLE IF NOT EXISTS messages (
      id          TEXT PRIMARY KEY,
      exchange_id TEXT NOT NULL REFERENCES exchanges(id),
      sender_id   TEXT NOT NULL REFERENCES users(id),
      body        TEXT NOT NULL,
      sent_at     TEXT NOT NULL DEFAULT (datetime('now')),
      is_read     INTEGER NOT NULL DEFAULT 0
    );

    -- ── Achievements ──────────────────────────────────────
    CREATE TABLE IF NOT EXISTS achievements (
      id          TEXT PRIMARY KEY,
      user_id     TEXT NOT NULL REFERENCES users(id),
      title       TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      icon        TEXT NOT NULL DEFAULT '🏆',
      color       TEXT NOT NULL DEFAULT '#00ff88',
      earned_at   TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- ── Learning paths ────────────────────────────────────
    CREATE TABLE IF NOT EXISTS learning_paths (
      id             TEXT PRIMARY KEY,
      user_id        TEXT NOT NULL REFERENCES users(id),
      skill_id       TEXT NOT NULL REFERENCES skills(id),
      progress       INTEGER NOT NULL DEFAULT 0,
      sessions_done  INTEGER NOT NULL DEFAULT 0,
      total_sessions INTEGER NOT NULL DEFAULT 12,
      started_at     TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- ── Indexes ───────────────────────────────────────────
    CREATE INDEX IF NOT EXISTS idx_exchanges_user    ON exchanges(user_id);
    CREATE INDEX IF NOT EXISTS idx_exchanges_status  ON exchanges(status);
    CREATE INDEX IF NOT EXISTS idx_sessions_exchange ON sessions(exchange_id);
    CREATE INDEX IF NOT EXISTS idx_messages_exchange ON messages(exchange_id);
    CREATE INDEX IF NOT EXISTS idx_achievements_user ON achievements(user_id);
  `);
}
