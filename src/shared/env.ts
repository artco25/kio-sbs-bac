import { env as cfEnv } from "cloudflare:workers";

export interface Env {
  DB: D1Database;
  /** Service binding al Worker del admin (assets estáticos: /downloads). */
  ADMIN?: Fetcher;
  APP_NAME?: string;
  /** Orígenes permitidos separados por coma ("*" = cualquiera). */
  CORS_ORIGIN?: string;
  /** Secreto para aprovisionar empresas (wrangler secret put PROVISION_TOKEN). */
  PROVISION_TOKEN?: string;
  /** "true" habilita el auto-registro de empresas (mutación signup). */
  ALLOW_SIGNUP?: string;
  /** Token del formulario de la web de ARTIX (wrangler secret put WEB_INTAKE_TOKEN). Si no existe, /web/lead queda abierto con límite de uso. */
  WEB_INTAKE_TOKEN?: string;
  /** Días de vigencia del token de sesión (por defecto 30). */
  SESSION_DAYS?: string;
  /** "slave" = este backend valida su licencia contra un maestro; otro valor = maestro/independiente. */
  MODE?: string;
  /** URL del backend maestro (sólo esclavo). */
  MASTER_URL?: string;
  /** Llave de licencia emitida por el maestro (sólo esclavo; mejor como secreto). */
  LICENSE_KEY?: string;
}

/** Bindings del Worker accesibles desde cualquier handler de Express. */
export const env = cfEnv as unknown as Env;
export const db = () => env.DB;
