-- Ciudades y monitor en vivo del panorama de visitas (siguen siendo ANÓNIMOS: sin cookies, sin IP, sin identificador de persona).
-- web_stats_city: visitas por día y ciudad (con coordenadas aproximadas de la ciudad, redondeadas a ~11 km).
CREATE TABLE IF NOT EXISTS web_stats_city (
  day TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL,
  lat REAL,
  lon REAL,
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, country, city)
);
CREATE INDEX IF NOT EXISTS idx_web_stats_city_day ON web_stats_city(day);

-- web_live: últimas visitas para el mapa en tiempo real. Solo hora, lugar aproximado y página; se BORRA a las 24 horas.
CREATE TABLE IF NOT EXISTS web_live (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at TEXT NOT NULL,
  kind TEXT NOT NULL,            -- visit (entrada al sitio) | view (página vista) | lead (dejó sus datos)
  path TEXT,
  country TEXT,
  city TEXT,
  lat REAL,
  lon REAL
);
CREATE INDEX IF NOT EXISTS idx_web_live_at ON web_live(at);
