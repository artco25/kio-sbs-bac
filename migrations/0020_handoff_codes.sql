-- Códigos de traspaso de un solo uso: la web los crea y la app instalada los canjea por su propia sesión.
CREATE TABLE IF NOT EXISTS handoff_codes (
  code_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  used_at TEXT
);
CREATE INDEX IF NOT EXISTS ix_handoff_expires ON handoff_codes(expires_at);
