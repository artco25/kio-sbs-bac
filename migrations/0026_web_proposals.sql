-- Propuestas con IA desde el admin: precios que el equipo pone una vez (la IA nunca inventa precios) e historial de borradores.
CREATE TABLE IF NOT EXISTS web_prices (
  key TEXT PRIMARY KEY,                 -- clave del catálogo (kio-sbs-plan, erp-kio, ...)
  label TEXT NOT NULL,
  price REAL NOT NULL,
  currency TEXT NOT NULL DEFAULT 'COP',
  period TEXT NOT NULL DEFAULT 'unico' CHECK (period IN ('unico', 'mensual', 'anual')),
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS web_proposals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visitor_id TEXT NOT NULL,
  at TEXT NOT NULL,
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  items TEXT NOT NULL DEFAULT '[]'      -- JSON con ítems y precios usados
);
CREATE INDEX IF NOT EXISTS idx_web_proposals_visitor ON web_proposals(visitor_id, at DESC);
