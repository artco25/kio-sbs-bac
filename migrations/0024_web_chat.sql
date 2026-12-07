-- Asesor con IA de la web de ARTIX. Las conversaciones solo se guardan si la persona aceptó cookies (consentimiento) y se borran con su perfil.
CREATE TABLE IF NOT EXISTS web_chats (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visitor_id TEXT NOT NULL,
  at TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_web_chats_visitor ON web_chats(visitor_id, at);

-- Tope diario de respuestas de IA para mantenerse dentro del plan gratuito de Workers AI (día UTC → respuestas dadas).
CREATE TABLE IF NOT EXISTS web_chat_budget (
  day TEXT PRIMARY KEY,
  n INTEGER NOT NULL DEFAULT 0
);
