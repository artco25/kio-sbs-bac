// Worker "kio-sbs-api": Express + GraphQL (consultas, autenticación, administración y panel KIO SBS).
import { httpServerHandler } from "cloudflare:node";
import { buildSchema, execute } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";
import { nowIso } from "../shared/crypto";
import { addResolvers, costLimit, createApp, hideInternalErrors, snakeFieldResolver, type Ctx } from "../shared/http";
import { syncSchema } from "../sync/schema";
import { mountDownloads } from "./downloads";
import { mountLicensing } from "./licensing";
import { mountProvision } from "./provision";
import { mountWeb, purgeWeb } from "./web";
import { resolvers } from "./resolvers";
import { typeDefs } from "./schema";
import { openapi } from "./openapi";

const schema = addResolvers(buildSchema(typeDefs), resolvers);

const SWAGGER_HTML = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>KIO SBS API — Docs</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
  <style>body{margin:0;background:#f9f9fc}</style>
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
  <script>
    window.onload = () => {
      SwaggerUIBundle({ url: "/openapi.json", dom_id: "#swagger-ui", deepLinking: true, tryItOutEnabled: true });
    };
  </script>
</body>
</html>`;

const syncHandler = createHandler<Ctx>({
  schema: syncSchema,
  context: (req) => {
    const raw = req.raw as any;
    return {
      user: raw.user ?? null,
      ip: (raw.headers["cf-connecting-ip"] as string) ?? null,
      deviceId: ((raw.headers["x-device-id"] as string) ?? "").slice(0, 64) || null,
    };
  },
  validationRules: (_req, _args, specified) => [...specified, costLimit(8, 12, 400)],
  execute: (args) => execute({ ...args, fieldResolver: snakeFieldResolver }),
  formatError: hideInternalErrors("kio-sbs-api"),
});

const app = createApp("kio-sbs-api", schema, (a) => {
  mountProvision(a);
  mountLicensing(a);
  mountWeb(a);
  mountDownloads(a, "https://kio-sbs.rmolina1529.workers.dev");
  a.get("/openapi.json", (_req, res) => res.json(openapi));
  a.get("/docs", (_req, res) => res.type("html").send(SWAGGER_HTML));
  a.all(["/sync", "/sync/graphql"], syncHandler);
});

app.listen(8080);
const handler = httpServerHandler({ port: 8080 });

/** Un solo Worker: GraphQL + /sync/graphql + limpieza diaria de sesiones vencidas. */
/**
 * Ubicación aproximada de la visita (ciudad y coordenadas) tal como la calcula Cloudflare para la petición.
 * Se pasa a Express en cabeceras internas x-geo-*; las que traiga el cliente se descartan siempre, así nadie puede falsificarlas.
 */
function withGeo(request: Request): Request {
  const cf = (request as Request & { cf?: { city?: string; region?: string; country?: string; latitude?: string | number; longitude?: string | number } }).cf;
  const h = new Headers(request.headers);
  for (const k of ["x-geo-city", "x-geo-region", "x-geo-country", "x-geo-lat", "x-geo-lon"]) h.delete(k);
  if (cf?.city) h.set("x-geo-city", encodeURIComponent(String(cf.city)));
  if (cf?.region) h.set("x-geo-region", encodeURIComponent(String(cf.region)));
  if (cf?.country) h.set("x-geo-country", String(cf.country));
  if (cf?.latitude != null && cf?.longitude != null) {
    h.set("x-geo-lat", String(cf.latitude));
    h.set("x-geo-lon", String(cf.longitude));
  }
  return new Request(request, { headers: h });
}

export default {
  fetch: (request: Request, workerEnv: unknown, ctx: ExecutionContext) => (handler.fetch as (r: Request, e: unknown, c: ExecutionContext) => Promise<Response>)(withGeo(request), workerEnv, ctx),
  async scheduled(_event: ScheduledController, workerEnv: { DB: D1Database }) {
    await workerEnv.DB.prepare("DELETE FROM sessions WHERE expires_at < ?").bind(nowIso()).run();
    await purgeWeb();
  },
} satisfies ExportedHandler<{ DB: D1Database }>;
