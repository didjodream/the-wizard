import { getDb } from '../db/database.js';

export async function upsertUser(profile, tokens) {
  const db = getDb();

  const existing = await db.get('SELECT * FROM users WHERE google_id = ?', profile.id);

  const payload = {
    google_id: profile.id,
    email: profile.email,
    first_name: profile.given_name || '',
    last_name: profile.family_name || '',
    picture: profile.picture || '',
    access_token: tokens.access_token || '',
    refresh_token: tokens.refresh_token || existing?.refresh_token || '',
    scope: tokens.scope || '',
    token_expiry_date: tokens.expiry_date || null,
  };

  if (existing) {
    await db.run(
      `UPDATE users
       SET email = ?, first_name = ?, last_name = ?, picture = ?,
           access_token = ?, refresh_token = ?, scope = ?, token_expiry_date = ?
       WHERE google_id = ?`,
      payload.email,
      payload.first_name,
      payload.last_name,
      payload.picture,
      payload.access_token,
      payload.refresh_token,
      payload.scope,
      payload.token_expiry_date,
      payload.google_id,
    );
  } else {
    await db.run(
      `INSERT INTO users (
        google_id, email, first_name, last_name, picture,
        access_token, refresh_token, scope, token_expiry_date
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      payload.google_id,
      payload.email,
      payload.first_name,
      payload.last_name,
      payload.picture,
      payload.access_token,
      payload.refresh_token,
      payload.scope,
      payload.token_expiry_date,
    );
  }

  return db.get('SELECT * FROM users WHERE google_id = ?', profile.id);
}

export async function findUserById(id) {
  const db = getDb();
  return db.get('SELECT * FROM users WHERE id = ?', id);
}
