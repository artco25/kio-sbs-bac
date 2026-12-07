// Contadores anónimos de visitas y acciones (tabla web_stats). Nunca recibe ni guarda IP, cookies ni identificadores de persona.
import { env } from "../shared/env";

/** Día en hora de Bogotá (el negocio opera en Colombia). */
export const statsDay = (t = Date.now()) => new Date(t - 5 * 3_600_000).toISOString().slice(0, 10);

export async function bumpStat(kind: "view" | "landing" | "event", key: string, dims: { country?: string | null; device?: string | null; source?: string | null } = {}) {
  try {
    await env.DB.prepare(
      "INSERT INTO web_stats (day, kind, key, country, device, source, n) VALUES (?, ?, ?, ?, ?, ?, 1) ON CONFLICT(day, kind, key, country, device, source) DO UPDATE SET n = n + 1",
    )
      .bind(statsDay(), kind, key.slice(0, 80), dims.country ?? "", dims.device ?? "", dims.source ?? "")
      .run();
  } catch (error) {
    console.error("[stats] no se pudo contar", error);
  }
}

/** Una visita en el mapa en vivo y, si es entrada al sitio, en el conteo por ciudad. Solo hora, lugar aproximado y página; sin ningún identificador. */
export async function liveHit(
  kind: "visit" | "view" | "lead",
  path: string | null,
  g: { country: string | null; city: string | null; lat: number | null; lon: number | null },
) {
  try {
    const stmts = [];
    if (g.lat != null && g.lon != null) {
      stmts.push(
        env.DB.prepare("INSERT INTO web_live (at, kind, path, country, city, lat, lon) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(new Date().toISOString(), kind, path ? path.slice(0, 120) : null, g.country, g.city, g.lat, g.lon),
      );
    }
    if (kind === "visit" && g.city) {
      stmts.push(
        env.DB.prepare(
          "INSERT INTO web_stats_city (day, country, city, lat, lon, n) VALUES (?, ?, ?, ?, ?, 1) ON CONFLICT(day, country, city) DO UPDATE SET n = n + 1, lat = COALESCE(lat, excluded.lat), lon = COALESCE(lon, excluded.lon)",
        ).bind(statsDay(), g.country ?? "", g.city.slice(0, 80), g.lat, g.lon),
      );
    }
    if (stmts.length) await env.DB.batch(stmts);
    // Limpieza oportunista: lo "en vivo" no se conserva más de 24 horas.
    if (Math.random() < 0.03) await env.DB.prepare("DELETE FROM web_live WHERE at < ?").bind(new Date(Date.now() - 24 * 3_600_000).toISOString()).run();
  } catch (error) {
    console.error("[live] no se pudo registrar", error);
  }
}
