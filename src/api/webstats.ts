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
