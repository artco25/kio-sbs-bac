-- Prospectos de la web de ARTIX (artixco.tech). NO forma parte de las tablas de empresas ni de sync:
-- estas tablas no se envían a las apps de los clientes y solo las consulta la plataforma (suite "Sistema").
--  · web_visitors: un registro por navegador que aceptó cookies (id = UUID del navegador).
--    País y ciudad salen de las cabeceras de Cloudflare; NO se guarda la IP.
--  · web_events: línea de tiempo (páginas, módulos tocados, demo, WhatsApp).
CREATE TABLE IF NOT EXISTS web_visitors (
  id TEXT PRIMARY KEY,
  first_seen_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  visits INTEGER NOT NULL DEFAULT 1,
  country TEXT,
  region TEXT,
  city TEXT,
  lang TEXT,
  timezone TEXT,
  device TEXT,
  referrer TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  interests TEXT NOT NULL DEFAULT '{}',   -- JSON {modules:{}, venues:{}, pages:{}}
  demo INTEGER NOT NULL DEFAULT 0,
  wa INTEGER NOT NULL DEFAULT 0,
  -- Datos de contacto: solo si la persona los dejó en el formulario de la web.
  name TEXT,
  company TEXT,
  email TEXT,
  phone TEXT,
  message TEXT,
  service TEXT,
  lead_at TEXT,
  status TEXT NOT NULL DEFAULT 'visitor' CHECK (status IN ('visitor', 'lead', 'contacted', 'proposal', 'won', 'lost')),
  notes TEXT,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_web_visitors_seen ON web_visitors(last_seen_at DESC);
CREATE INDEX IF NOT EXISTS idx_web_visitors_country ON web_visitors(country);
CREATE INDEX IF NOT EXISTS idx_web_visitors_email ON web_visitors(email);

CREATE TABLE IF NOT EXISTS web_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visitor_id TEXT NOT NULL,
  at TEXT NOT NULL,
  type TEXT NOT NULL,
  key TEXT,
  path TEXT
);
CREATE INDEX IF NOT EXISTS idx_web_events_visitor ON web_events(visitor_id, at DESC);

-- Leads que llegan del formulario sin cookies (sin visitor_id): se guardan igual para poder responder.
