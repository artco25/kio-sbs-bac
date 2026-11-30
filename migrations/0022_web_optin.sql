-- Permiso explícito para campañas y tipo de negocio que declara el prospecto (captura de la web de ARTIX).
ALTER TABLE web_visitors ADD COLUMN opt_in INTEGER NOT NULL DEFAULT 0;   -- 1 = aceptó recibir propuestas y novedades
ALTER TABLE web_visitors ADD COLUMN opt_in_at TEXT;
ALTER TABLE web_visitors ADD COLUMN topic TEXT;                          -- tipo de negocio / tema de interés declarado
CREATE INDEX IF NOT EXISTS idx_web_visitors_optin ON web_visitors(opt_in);
