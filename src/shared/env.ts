import { env as cfEnv } from "cloudflare:workers";

export interface Env {
  DB: D1Database;
  /** Service binding al Worker del admin (assets estáticos: /downloads). */
  ADMIN?: Fetcher;
  /** Workers AI (plan gratuito): asesor de la web de ARTIX. */
  AI?: { run(model: string, input: Record<string, unknown>): Promise<unknown> };
  /** Nombre del asistente de IA en el chat (por defecto "Arti"). */
  ASSISTANT_NAME?: string;
  /** Modelo de Workers AI para redactar propuestas en el admin (por defecto el mismo del asesor). */
  PROPOSAL_MODEL?: string;
  /** Modelo de Workers AI del asesor (por defecto @cf/google/gemma-4-26b-a4b-it). */
  CHAT_MODEL?: string;
  /** Respuestas de IA máximas por día (por defecto 400, para no salir del plan gratuito). */
  CHAT_DAILY_MAX?: string;
  APP_NAME?: string;
  /** Orígenes permitidos separados por coma ("*" = cualquiera). */
  CORS_ORIGIN?: string;
  /** Secreto para aprovisionar empresas (wrangler secret put PROVISION_TOKEN). */
  PROVISION_TOKEN?: string;
  /** "true" habilita el auto-registro de empresas (mutación signup). */
  ALLOW_SIGNUP?: string;
  /** Token del formulario de la web de ARTIX (wrangler secret put WEB_INTAKE_TOKEN). Si no existe, /web/lead queda abierto con límite de uso. */
  WEB_INTAKE_TOKEN?: string;
  /** Clave de Resend para enviar propuestas desde el admin (wrangler secret put RESEND_API_KEY). */
  RESEND_API_KEY?: string;
  /** Remitente verificado en Resend, ej. "ARTIX <propuestas@artixco.tech>". Por defecto onboarding@resend.dev (solo entrega al dueño de la cuenta). */
  MAIL_FROM?: string;
  /** Correo al que responde el prospecto (opcional). */
  MAIL_REPLY_TO?: string;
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
