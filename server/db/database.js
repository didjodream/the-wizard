import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';

let db;

export async function initDb(databaseUrl = './db/life-assistant.sqlite') {
  if (db) return db;

  const resolvedPath = path.resolve(process.cwd(), databaseUrl);
  db = await open({
    filename: resolvedPath,
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      google_id TEXT UNIQUE NOT NULL,
      email TEXT,
      first_name TEXT,
      last_name TEXT,
      picture TEXT,
      access_token TEXT,
      refresh_token TEXT,
      scope TEXT,
      token_expiry_date INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TRIGGER IF NOT EXISTS users_updated_at
    AFTER UPDATE ON users
    FOR EACH ROW
    BEGIN
      UPDATE users SET updated_at = CURRENT_TIMESTAMP WHERE id = OLD.id;
    END;
  `);

  return db;
}

export function getDb() {
  if (!db) throw new Error('Database non initialisée');
  return db;
}
