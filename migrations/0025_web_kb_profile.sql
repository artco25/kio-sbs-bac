-- RAG del asesor de IA: fragmentos de conocimiento del sitio con su vector (se llenan solos al primer uso y cuando cambia el contenido).
CREATE TABLE IF NOT EXISTS web_kb (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  text TEXT NOT NULL,
  hash TEXT NOT NULL,
  vec TEXT NOT NULL            -- Float32 en base64
);

-- Lo que el asesor va aprendiendo del visitante durante la conversación: {negocio, sedes, dolor, interes, urgencia, pais...}
ALTER TABLE web_visitors ADD COLUMN profile TEXT NOT NULL DEFAULT '{}';
