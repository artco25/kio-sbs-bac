-- Panorama de visitas ANÓNIMO de la web de ARTIX: contadores agregados por día. Sin cookies, sin IP y sin ningún identificador de persona:
-- solo "cuántas veces" se vio una ruta / ocurrió una acción, por país, dispositivo y tipo de fuente. No se puede reconstruir a una visita individual.
CREATE TABLE IF NOT EXISTS web_stats (
  day TEXT NOT NULL,                       -- día en hora de Bogotá (YYYY-MM-DD)
  kind TEXT NOT NULL CHECK (kind IN ('view', 'landing', 'event')),   -- view = página vista · landing = entrada al sitio (visita) · event = acción
  key TEXT NOT NULL,                       -- ruta (view/landing) o nombre de la acción
  country TEXT NOT NULL DEFAULT '',
  device TEXT NOT NULL DEFAULT '',         -- mobile | desktop
  source TEXT NOT NULL DEFAULT '',         -- direct | search | social | email | campaign | referral (solo en landing)
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, kind, key, country, device, source)
);
CREATE INDEX IF NOT EXISTS idx_web_stats_day ON web_stats(day);
