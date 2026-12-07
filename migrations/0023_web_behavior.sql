-- Comportamiento del visitante (solo con consentimiento de cookies): para saber qué solución le interesa y a quién atender primero.
-- Nada de huella digital ni IP: solo categorías generales (sistema, navegador, tamaño de pantalla) y señales de interés.
ALTER TABLE web_visitors ADD COLUMN os TEXT;                              -- windows | mac | linux | android | ios | otro
ALTER TABLE web_visitors ADD COLUMN browser TEXT;                         -- chrome | safari | firefox | edge | otro
ALTER TABLE web_visitors ADD COLUMN screen TEXT;                          -- sm | md | lg
ALTER TABLE web_visitors ADD COLUMN entry_path TEXT;                      -- primera página que vio
ALTER TABLE web_visitors ADD COLUMN source_kind TEXT;                     -- direct | search | social | email | campaign | referral
ALTER TABLE web_visitors ADD COLUMN engaged_seconds INTEGER NOT NULL DEFAULT 0;  -- tiempo activo en el sitio
ALTER TABLE web_visitors ADD COLUMN max_scroll INTEGER NOT NULL DEFAULT 0;       -- mayor profundidad de lectura (0-100)
ALTER TABLE web_visitors ADD COLUMN price_views INTEGER NOT NULL DEFAULT 0;      -- veces que vio planes/precios
ALTER TABLE web_visitors ADD COLUMN form_starts INTEGER NOT NULL DEFAULT 0;      -- veces que empezó un formulario
ALTER TABLE web_visitors ADD COLUMN score INTEGER NOT NULL DEFAULT 0;            -- interés 0-100 (≥60 caliente, 30-59 tibio)
CREATE INDEX IF NOT EXISTS idx_web_visitors_score ON web_visitors(score DESC);
