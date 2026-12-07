// Prospectos de la web de ARTIX: captura (público, con consentimiento) y consulta (solo plataforma).
// Las tablas web_* no son de empresas ni de sync: las apps de los clientes nunca las ven.
import type express from "express";
import { gqlError, requireUser, type AuthUser } from "../shared/auth";
import { nowIso, uuid } from "../shared/crypto";
import { all, limit, one, type Row } from "../shared/data";
import { env } from "../shared/env";
import { fromAddress, proposalHtml } from "../shared/mail";
import { chatsOf, mountWebChat } from "./webchat";
import { proposalMutations } from "./webproposal";
import { bumpStat, liveHit, statsDay } from "./webstats";
import type { Ctx } from "../shared/http";

type Limiter = { limit(o: { key: string }): Promise<{ success: boolean }> };

const VID_RE = /^[a-f0-9-]{8,64}$/i;
const EVENT_TYPES = new Set(["page", "module", "venue", "demo", "wa", "price", "form"]);
const OS = new Set(["windows", "mac", "linux", "android", "ios", "otro"]);
const BROWSERS = new Set(["chrome", "safari", "firefox", "edge", "otro"]);
const SCREENS = new Set(["sm", "md", "lg"]);
const SOURCES = new Set(["direct", "search", "social", "email", "campaign", "referral"]);
const pick = (v: unknown, allowed: Set<string>) => (typeof v === "string" && allowed.has(v) ? v : null);
const int = (v: unknown, max: number) => Math.max(0, Math.min(max, Math.floor(Number(v) || 0)));
const STATUSES = ["visitor", "lead", "contacted", "proposal", "won", "lost"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (v: unknown, n: number) => {
  if (typeof v !== "string") return null;
  const s = v.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
  return s || null;
};
const parse = <T,>(s: unknown, fb: T): T => {
  try {
    return s ? (JSON.parse(String(s)) as T) : fb;
  } catch {
    return fb;
  }
};

/** Ubicación aproximada (país, región, ciudad y coordenadas redondeadas a ~11 km) que calcula Cloudflare. No se guarda la IP. */
function geo(h: Record<string, unknown>) {
  const dec = (v: unknown) => {
    try {
      return v ? decodeURIComponent(String(v)) : null;
    } catch {
      return null;
    }
  };
  const country = String(h["x-geo-country"] ?? h["cf-ipcountry"] ?? "").toUpperCase();
  const city = dec(h["x-geo-city"]) ?? dec(h["cf-ipcity"]);
  const lat = Number(h["x-geo-lat"]);
  const lon = Number(h["x-geo-lon"]);
  const ok = Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && !(lat === 0 && lon === 0);
  return {
    country: /^[A-Z]{2}$/.test(country) && country !== "XX" && country !== "T1" ? country : null,
    region: clean(dec(h["x-geo-region"]) ?? h["cf-region"], 60),
    city: clean(city, 80),
    lat: ok ? Math.round(lat * 10) / 10 : null,
    lon: ok ? Math.round(lon * 10) / 10 : null,
  };
}

async function limited(ip: string | null) {
  const l = (env as unknown as { WEB_LIMITER?: Limiter }).WEB_LIMITER;
  if (!l) return false;
  const { success } = await l.limit({ key: ip ?? "anon" });
  return !success;
}

type Interests = { modules: Record<string, number>; venues: Record<string, number>; pages: Record<string, number> };
const bump = (r: Record<string, number>, k: string) => {
  r[k] = Math.min(9999, (r[k] ?? 0) + 1);
};

/** Interés 0-100 a partir de lo que hizo la persona (≥60 caliente, 30-59 tibio). Solo señales de uso del sitio. */
async function rescore(id: string) {
  const r = await one<Row>("SELECT visits, demo, wa, price_views, form_starts, engaged_seconds, max_scroll, interests, email, phone, opt_in FROM web_visitors WHERE id = ?", id);
  if (!r) return;
  const it = parse<Partial<Interests>>(r.interests, {});
  const sum = (m?: Record<string, number>) => Object.values(m ?? {}).reduce((a, b) => a + b, 0);
  const pages = Object.keys(it.pages ?? {}).length;
  let score = 0;
  score += Math.min(Math.max(Number(r.visits) - 1, 0), 5) * 4;
  score += Math.min(pages, 8) * 2;
  score += Math.min(sum(it.modules) + sum(it.venues), 6) * 3;
  score += Math.min(Number(r.demo), 2) * 10;
  score += Math.min(Number(r.wa), 2) * 10;
  score += Math.min(Number(r.price_views), 3) * 6;
  score += Math.min(Number(r.form_starts), 2) * 6;
  score += Math.min(Math.floor(Number(r.engaged_seconds) / 60), 5) * 2;
  if (Number(r.max_scroll) >= 75) score += 4;
  if (r.email || r.phone) score += 20;
  if (r.opt_in === 1) score += 10;
  const chats = (await one<{ n: number }>("SELECT COUNT(*) AS n FROM web_chats WHERE visitor_id = ? AND role = 'user'", id))?.n ?? 0;
  score += Math.min(Number(chats), 5) * 3;
  await env.DB.prepare("UPDATE web_visitors SET score = ? WHERE id = ?").bind(Math.min(100, score), id).run();
}

export function mountWeb(app: express.Express) {
  mountWebChat(app, { limited, rescore, geo });
  // Captura: el navegador envía eventos solo si la persona aceptó cookies.
  app.post("/web/collect", async (req, res) => {
    const ip = (req.headers["cf-connecting-ip"] as string) ?? null;
    if (await limited(ip)) {
      res.status(429).json({ ok: false });
      return;
    }
    const b = req.body ?? {};
    const vid = String(b.vid ?? "");
    if (!VID_RE.test(vid) || b.consent !== true) {
      res.status(400).json({ ok: false });
      return;
    }
    const now = nowIso();
    const g = geo(req.headers);
    const events = (Array.isArray(b.events) ? b.events : [])
      .slice(0, 40)
      .map((e: any) => ({ t: String(e?.t ?? ""), k: clean(e?.k, 80), p: clean(e?.p, 200) }))
      .filter((e: { t: string }) => EVENT_TYPES.has(e.t));

    const cur = await one<Row>("SELECT interests, visits, demo, wa FROM web_visitors WHERE id = ?", vid);
    const it: Interests = { modules: {}, venues: {}, pages: {}, ...parse<Partial<Interests>>(cur?.interests, {}) };
    let demo = Number(cur?.demo ?? 0);
    let wa = Number(cur?.wa ?? 0);
    let price = 0;
    let form = 0;
    for (const e of events) {
      if (e.t === "module" && e.k) bump(it.modules, e.k);
      else if (e.t === "venue" && e.k) bump(it.venues, e.k);
      else if (e.t === "page" && e.p) bump(it.pages, e.p);
      else if (e.t === "demo") demo += 1;
      else if (e.t === "wa") wa += 1;
      else if (e.t === "price") price += 1;
      else if (e.t === "form") form += 1;
    }
    const visits = Number(cur?.visits ?? 0) + (b.newVisit === true || !cur ? 1 : 0);
    const f = {
      lang: clean(b.lang, 12),
      timezone: clean(b.tz, 60),
      device: clean(b.device, 20),
      referrer: clean(b.referrer, 120),
      utm_source: clean(b.utm?.source, 60),
      utm_medium: clean(b.utm?.medium, 60),
      utm_campaign: clean(b.utm?.campaign, 80),
    };
    await env.DB.prepare(
      `INSERT INTO web_visitors (id, first_seen_at, last_seen_at, visits, country, region, city, lang, timezone, device, referrer, utm_source, utm_medium, utm_campaign, interests, demo, wa, updated_at)
       VALUES (?1, ?2, ?2, 1, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?2)
       ON CONFLICT(id) DO UPDATE SET last_seen_at = ?2, visits = ?16,
         country = COALESCE(?3, country), region = COALESCE(?4, region), city = COALESCE(?5, city),
         lang = COALESCE(?6, lang), timezone = COALESCE(?7, timezone), device = COALESCE(?8, device),
         referrer = COALESCE(referrer, ?9), utm_source = COALESCE(utm_source, ?10), utm_medium = COALESCE(utm_medium, ?11), utm_campaign = COALESCE(utm_campaign, ?12),
         interests = ?13, demo = ?14, wa = ?15, updated_at = ?2`,
    )
      .bind(vid, now, g.country, g.region, g.city, f.lang, f.timezone, f.device, f.referrer, f.utm_source, f.utm_medium, f.utm_campaign, JSON.stringify(it), demo, wa, visits)
      .run();
    await env.DB.prepare(
      `UPDATE web_visitors SET os = COALESCE(?1, os), browser = COALESCE(?2, browser), screen = COALESCE(?3, screen), entry_path = COALESCE(entry_path, ?4), source_kind = COALESCE(source_kind, ?5),
         engaged_seconds = engaged_seconds + ?6, max_scroll = MAX(max_scroll, ?7), price_views = price_views + ?8, form_starts = form_starts + ?9 WHERE id = ?10`,
    )
      .bind(pick(b.os, OS), pick(b.browser, BROWSERS), pick(b.screen, SCREENS), clean(b.entry, 200), pick(b.source, SOURCES), int(b.engaged, 900), int(b.scroll, 100), price, form, vid)
      .run();
    if (events.length) {
      await env.DB.batch(
        events.map((e: { t: string; k: string | null; p: string | null }) =>
          env.DB.prepare("INSERT INTO web_events (visitor_id, at, type, key, path) VALUES (?, ?, ?, ?, ?)").bind(vid, now, e.t, e.k, e.p),
        ),
      );
    }
    await rescore(vid);
    res.json({ ok: true });
  });

  // Conteo ANÓNIMO de visitas (todas, acepten o no las cookies): no recibe identificador alguno, no guarda IP y no usa cookies.
  // Respeta «No rastrear» (DNT) y Global Privacy Control. Solo suma contadores por día, ruta, país, dispositivo y tipo de fuente.
  app.post("/web/hit", async (req, res) => {
    const ip = (req.headers["cf-connecting-ip"] as string) ?? null;
    const ua = String(req.headers["user-agent"] ?? "");
    if (req.headers["dnt"] === "1" || req.headers["sec-gpc"] === "1" || /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|uptime|curl|wget|python|facebookexternalhit/i.test(ua)) {
      res.json({ ok: true });
      return;
    }
    if (await limited(ip)) {
      res.status(429).json({ ok: false });
      return;
    }
    const b = req.body ?? {};
    const g = geo(req.headers);
    const device = b.device === "mobile" ? "mobile" : b.device === "desktop" ? "desktop" : "";
    if (b.t === "event") {
      const name = String(b.name ?? "");
      if (/^[a-z_]{2,24}(:[a-z0-9_-]{1,30})?$/.test(name)) await bumpStat("event", name, { country: g.country, device });
    } else if (b.t === "view") {
      const raw = String(b.path ?? "").split(/[?#]/)[0]!.slice(0, 120);
      const path = /^\/[A-Za-z0-9\-._~/]*$/.test(raw) ? (raw.length > 1 ? raw.replace(/\/+$/, "") : raw) : "/otra";
      await bumpStat("view", path, { country: g.country, device });
      if (b.landing === true) await bumpStat("landing", path, { country: g.country, device, source: pick(b.source, SOURCES) ?? "direct" });
      await liveHit(b.landing === true ? "visit" : "view", path, g);
    }
    res.json({ ok: true });
  });

  // Derecho de supresión: borra al visitante y su historial.
  app.post("/web/forget", async (req, res) => {
    const vid = String(req.body?.vid ?? "");
    if (VID_RE.test(vid)) {
      await env.DB.batch([
        env.DB.prepare("DELETE FROM web_events WHERE visitor_id = ?").bind(vid),
        env.DB.prepare("DELETE FROM web_chats WHERE visitor_id = ?").bind(vid),
        env.DB.prepare("DELETE FROM web_visitors WHERE id = ? AND (email IS NULL OR email = '')").bind(vid),
        // Si dejó sus datos de contacto como lead, se conservan solo esos datos y se corta el perfil de navegación.
        env.DB.prepare("UPDATE web_visitors SET interests = '{}', demo = 0, wa = 0, country = NULL, region = NULL, city = NULL, referrer = NULL, device = NULL, timezone = NULL, os = NULL, browser = NULL, screen = NULL, entry_path = NULL, source_kind = NULL, engaged_seconds = 0, max_scroll = 0, price_views = 0, form_starts = 0, score = 0, profile = '{}', updated_at = ? WHERE id = ? AND email IS NOT NULL AND email <> ''").bind(nowIso(), vid),
      ]);
    }
    res.json({ ok: true });
  });

  // Formulario de contacto de la web (servidor a servidor, con token si está configurado).
  app.post("/web/lead", async (req, res) => {
    const token = env.WEB_INTAKE_TOKEN;
    if (token && req.headers["x-web-token"] !== token) {
      res.status(401).json({ ok: false });
      return;
    }
    const b = req.body ?? {};
    const name = clean(b.name, 120);
    const email = clean(b.email, 160);
    const phone = clean(b.phone, 40);
    if (!name || (email && !EMAIL_RE.test(email)) || (!email && !phone)) {
      res.status(422).json({ ok: false });
      return;
    }
    const now = nowIso();
    const vid = VID_RE.test(String(b.vid ?? "")) ? String(b.vid) : uuid();
    const g = b.consent === true ? geo(req.headers) : { country: null, region: null, city: null, lat: null, lon: null };
    await env.DB.prepare(
      `INSERT INTO web_visitors (id, first_seen_at, last_seen_at, visits, country, region, city, lang, name, company, email, phone, message, service, lead_at, status, opt_in, opt_in_at, topic, updated_at)
       VALUES (?1, ?2, ?2, 1, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?2, 'lead', ?13, ?14, ?15, ?2)
       ON CONFLICT(id) DO UPDATE SET last_seen_at = ?2, name = ?7, company = COALESCE(?8, company), email = COALESCE(?9, email), phone = COALESCE(?10, phone),
         message = COALESCE(?11, message), service = COALESCE(?12, service), lead_at = ?2,
         opt_in = CASE WHEN ?13 = 1 THEN 1 ELSE opt_in END, opt_in_at = CASE WHEN ?13 = 1 THEN ?2 ELSE opt_in_at END, topic = COALESCE(?15, topic),
         status = CASE WHEN status IN ('visitor') THEN 'lead' ELSE status END, updated_at = ?2`,
    )
      .bind(vid, now, g.country, g.region, g.city, clean(b.lang, 12), name, clean(b.company, 120), email, phone, clean(b.message, 3000), clean(b.service, 80), b.optIn === true ? 1 : 0, b.optIn === true ? now : null, clean(b.topic, 60))
      .run();
    await env.DB.prepare("INSERT INTO web_events (visitor_id, at, type, key, path) VALUES (?, ?, 'lead', ?, ?)").bind(vid, now, clean(b.service, 80), clean(b.page, 200)).run();
    await rescore(vid);
    await liveHit("lead", null, g);
    await bumpStat("event", `lead:${String(clean(b.service, 30) ?? "form").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "form"}`, { country: g.country });
    res.json({ ok: true });
  });
}

/** Limpieza diaria: perfiles sin contacto de más de 24 meses y eventos viejos. */
export async function purgeWeb() {
  const cut = new Date(Date.now() - 730 * 86_400_000).toISOString();
  await env.DB.batch([
    env.DB.prepare("DELETE FROM web_events WHERE at < ?").bind(cut),
    env.DB.prepare("DELETE FROM web_live WHERE at < ?").bind(new Date(Date.now() - 24 * 3_600_000).toISOString()),
    env.DB.prepare("DELETE FROM web_chats WHERE at < ?").bind(cut),
    env.DB.prepare("DELETE FROM web_chat_budget WHERE day < ?").bind(cut.slice(0, 10)),
    env.DB.prepare("DELETE FROM web_visitors WHERE last_seen_at < ? AND (email IS NULL OR email = '')").bind(cut),
  ]);
}

// ------------------------------------------------------------------ GraphQL (solo plataforma)

const PLATFORM_RANK: Record<string, number> = { viewer: 1, admin: 2, owner: 3 };
function platform(user: AuthUser | null, min: "viewer" | "admin" = "viewer") {
  const u = requireUser(user);
  if ((u.platform_role ? (PLATFORM_RANK[u.platform_role] ?? 0) : 0) < PLATFORM_RANK[min]) throw gqlError("No tienes acceso a la plataforma", "FORBIDDEN");
  return u;
}

const visitorOut = (r: Row) => ({
  id: r.id,
  firstSeenAt: r.first_seen_at,
  lastSeenAt: r.last_seen_at,
  visits: r.visits,
  country: r.country,
  region: r.region,
  city: r.city,
  lang: r.lang,
  timezone: r.timezone,
  device: r.device,
  referrer: r.referrer,
  os: r.os,
  browser: r.browser,
  screen: r.screen,
  entryPath: r.entry_path,
  sourceKind: r.source_kind,
  engagedSeconds: r.engaged_seconds,
  maxScroll: r.max_scroll,
  priceViews: r.price_views,
  formStarts: r.form_starts,
  score: r.score,
  utmSource: r.utm_source,
  utmMedium: r.utm_medium,
  utmCampaign: r.utm_campaign,
  interests: parse(r.interests, {}),
  profile: parse(r.profile, {}),
  demo: r.demo,
  wa: r.wa,
  name: r.name,
  company: r.company,
  email: r.email,
  phone: r.phone,
  message: r.message,
  service: r.service,
  leadAt: r.lead_at,
  optIn: r.opt_in === 1,
  topic: r.topic,
  status: r.status,
  notes: r.notes,
});

export const webQuery: Record<string, (s: unknown, a: any, ctx: Ctx) => unknown> = {
  webVisitors: async (_s, a, ctx) => {
    platform(ctx.user);
    const where: string[] = [];
    const binds: unknown[] = [];
    if (a.country) (where.push("country = ?"), binds.push(String(a.country).toUpperCase()));
    if (a.status) (where.push("status = ?"), binds.push(a.status));
    if (a.onlyOptIn) where.push("opt_in = 1");
    if (a.onlyContact) where.push("(email IS NOT NULL AND email <> '' OR phone IS NOT NULL AND phone <> '')");
    if (a.minScore != null) (where.push("score >= ?"), binds.push(int(a.minScore, 100)));
    const order = a.sort === "score" ? "score DESC, COALESCE(lead_at, last_seen_at) DESC" : "COALESCE(lead_at, last_seen_at) DESC";
    const rows = await all(`SELECT * FROM web_visitors ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY ${order} LIMIT ?`, ...binds, limit(a.limit, 100, 500));
    return rows.map(visitorOut);
  },
  webVisitor: async (_s, a, ctx) => {
    platform(ctx.user);
    const r = await one("SELECT * FROM web_visitors WHERE id = ?", a.id);
    if (!r) return null;
    const events = await all("SELECT at, type, key, path FROM web_events WHERE visitor_id = ? ORDER BY at DESC LIMIT 80", a.id);
    return { ...visitorOut(r), events, chats: await chatsOf(a.id) };
  },
  webTraffic: async (_s, a, ctx) => {
    platform(ctx.user);
    const days = Math.max(1, Math.min(365, Number(a.days) || 30));
    const from = statsDay(Date.now() - (days - 1) * 86_400_000);
    const top = async (kind: string, col: string, n: number) =>
      (await all<{ k: string; n: number }>(`SELECT ${col} AS k, SUM(n) AS n FROM web_stats WHERE day >= ? AND kind = ? AND ${col} <> '' GROUP BY ${col} ORDER BY n DESC LIMIT ?`, from, kind, n)).map((r) => ({ key: r.k, count: r.n }));
    const daily = await all<{ day: string; views: number; landings: number }>(
      "SELECT day, SUM(CASE WHEN kind = 'view' THEN n ELSE 0 END) AS views, SUM(CASE WHEN kind = 'landing' THEN n ELSE 0 END) AS landings FROM web_stats WHERE day >= ? AND kind IN ('view', 'landing') GROUP BY day ORDER BY day",
      from,
    );
    const events = await top("event", "key", 30);
    return {
      views: daily.reduce((x, d) => x + d.views, 0),
      landings: daily.reduce((x, d) => x + d.landings, 0),
      leads: events.filter((e) => e.key.startsWith("lead:")).reduce((x, e) => x + e.count, 0),
      daily,
      paths: await top("view", "key", 12),
      landingPaths: await top("landing", "key", 8),
      countries: await top("landing", "country", 10),
      sources: await top("landing", "source", 8),
      devices: await top("landing", "device", 3),
      events,
    };
  },
  /** Monitor en vivo: últimas visitas con su lugar aproximado (solo plataforma). */
  webLive: async (_s, a, ctx) => {
    platform(ctx.user);
    const minutes = Math.max(1, Math.min(180, Number(a.minutes) || 30));
    const from = new Date(Date.now() - minutes * 60_000).toISOString();
    const hits = await all<{ at: string; kind: string; path: string | null; country: string | null; city: string | null; lat: number; lon: number }>(
      "SELECT at, kind, path, country, city, lat, lon FROM web_live WHERE at >= ? ORDER BY at DESC LIMIT 400",
      from,
    );
    const perMinute = await all<{ k: string; n: number }>("SELECT substr(at, 1, 16) AS k, COUNT(*) AS n FROM web_live WHERE at >= ? AND kind IN ('visit', 'view') GROUP BY k ORDER BY k", from);
    const top = (rows: { v: string | null }[]) => {
      const m = new Map<string, number>();
      for (const r of rows) if (r.v) m.set(r.v, (m.get(r.v) ?? 0) + 1);
      return [...m].sort((x, y) => y[1] - x[1]).slice(0, 8).map(([key, count]) => ({ key, count }));
    };
    return {
      visits: hits.filter((h) => h.kind === "visit").length,
      views: hits.filter((h) => h.kind !== "lead").length,
      leads: hits.filter((h) => h.kind === "lead").length,
      hits,
      perMinute: perMinute.map((r) => ({ key: r.k, count: r.n })),
      cities: top(hits.filter((h) => h.kind === "visit").map((h) => ({ v: h.city ? `${h.city}${h.country ? `, ${h.country}` : ""}` : null }))),
      paths: top(hits.filter((h) => h.kind !== "lead").map((h) => ({ v: h.path }))),
    };
  },
  /** Visitas por ciudad de los últimos días, con coordenadas para el mapa (solo plataforma). */
  webCities: async (_s, a, ctx) => {
    platform(ctx.user);
    const days = Math.max(1, Math.min(365, Number(a.days) || 30));
    const rows = await all<{ city: string; country: string; lat: number | null; lon: number | null; n: number }>(
      "SELECT city, country, MAX(lat) AS lat, MAX(lon) AS lon, SUM(n) AS n FROM web_stats_city WHERE day >= ? GROUP BY country, city ORDER BY n DESC LIMIT 200",
      statsDay(Date.now() - (days - 1) * 86_400_000),
    );
    return rows.map((r) => ({ city: r.city, country: r.country || null, lat: r.lat, lon: r.lon, count: r.n }));
  },
  webStats: async (_s, _a, ctx) => {
    platform(ctx.user);
    const total = (await one<{ n: number }>("SELECT COUNT(*) AS n FROM web_visitors"))?.n ?? 0;
    const leads = (await one<{ n: number }>("SELECT COUNT(*) AS n FROM web_visitors WHERE email IS NOT NULL AND email <> '' OR phone IS NOT NULL AND phone <> ''"))?.n ?? 0;
    const week = new Date(Date.now() - 7 * 86_400_000).toISOString();
    const active7 = (await one<{ n: number }>("SELECT COUNT(*) AS n FROM web_visitors WHERE last_seen_at >= ?", week))?.n ?? 0;
    const countries = await all<{ country: string; n: number }>("SELECT COALESCE(country, '??') AS country, COUNT(*) AS n FROM web_visitors GROUP BY 1 ORDER BY n DESC LIMIT 12");
    const rows = await all<{ interests: string }>("SELECT interests FROM web_visitors WHERE interests <> '{}'");
    const modules: Record<string, number> = {};
    const venues: Record<string, number> = {};
    for (const r of rows) {
      const it = parse<Partial<Interests>>(r.interests, {});
      for (const [k, v] of Object.entries(it.modules ?? {})) modules[k] = (modules[k] ?? 0) + v;
      for (const [k, v] of Object.entries(it.venues ?? {})) venues[k] = (venues[k] ?? 0) + v;
    }
    const rank = (m: Record<string, number>) => Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([key, count]) => ({ key, count }));
    const optIn = (await one<{ n: number }>("SELECT COUNT(*) AS n FROM web_visitors WHERE opt_in = 1"))?.n ?? 0;
    const hot = (await one<{ n: number }>("SELECT COUNT(*) AS n FROM web_visitors WHERE score >= 60"))?.n ?? 0;
    const sources = await all<{ k: string; n: number }>("SELECT COALESCE(source_kind, 'direct') AS k, COUNT(*) AS n FROM web_visitors GROUP BY 1 ORDER BY n DESC");
    return { total, leads, optIn, hot, sources: sources.map((x) => ({ key: x.k, count: x.n })), active7, countries: countries.map((c) => ({ key: c.country, count: c.n })), modules: rank(modules), venues: rank(venues) };
  },
};

export const webMutation: Record<string, (s: unknown, a: any, ctx: Ctx) => unknown> = {
  ...(proposalMutations(platform) as Record<string, (s: unknown, a: any, ctx: Ctx) => unknown>),
  updateWebVisitor: async (_s, a, ctx) => {
    platform(ctx.user, "admin");
    const cur = await one("SELECT id FROM web_visitors WHERE id = ?", a.id);
    if (!cur) throw gqlError("Prospecto no encontrado", "NOT_FOUND");
    if (a.status != null && !STATUSES.includes(a.status)) throw gqlError("Estado inválido");
    await env.DB.prepare("UPDATE web_visitors SET status = COALESCE(?, status), notes = COALESCE(?, notes), updated_at = ? WHERE id = ?")
      .bind(a.status ?? null, a.notes == null ? null : String(a.notes).slice(0, 2000), nowIso(), a.id)
      .run();
    return visitorOut((await one("SELECT * FROM web_visitors WHERE id = ?", a.id))!);
  },
  sendWebProposal: async (_s, a, ctx) => {
    platform(ctx.user, "admin");
    const v = await one("SELECT id, email, status FROM web_visitors WHERE id = ?", a.id);
    if (!v) throw gqlError("Prospecto no encontrado", "NOT_FOUND");
    const to = String(v.email ?? "");
    if (!EMAIL_RE.test(to)) throw gqlError("El prospecto no tiene un correo válido");
    const text = String(a.body ?? "").trim().slice(0, 5000);
    if (text.length < 5) throw gqlError("La propuesta está vacía");
    if (!env.RESEND_API_KEY) throw gqlError("Falta configurar RESEND_API_KEY en el backend");
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: fromAddress(env.MAIL_FROM),
        to: [to],
        subject: clean(a.subject, 150) ?? "Propuesta ARTIX",
        html: proposalHtml(text, env.MAIL_REPLY_TO ? { unsubscribe: env.MAIL_REPLY_TO } : {}),
        text,
        ...(env.MAIL_REPLY_TO ? { reply_to: env.MAIL_REPLY_TO, headers: { "List-Unsubscribe": `<mailto:${env.MAIL_REPLY_TO}?subject=unsubscribe>` } } : {}),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) {
      const detail = (await r.text()).slice(0, 300);
      console.error("[proposal] Resend respondió", r.status, detail);
      throw gqlError(`Resend no envió el correo (${r.status}): ${detail}`);
    }
    const now = nowIso();
    await env.DB.batch([
      env.DB.prepare("UPDATE web_visitors SET status = CASE WHEN status IN ('visitor','lead','contacted') THEN 'proposal' ELSE status END, updated_at = ? WHERE id = ?").bind(now, a.id),
      env.DB.prepare("INSERT INTO web_events (visitor_id, at, type, key, path) VALUES (?, ?, 'proposal', 'email', NULL)").bind(a.id, now),
    ]);
    return true;
  },
  deleteWebVisitor: async (_s, a, ctx) => {
    platform(ctx.user, "admin");
    await env.DB.batch([env.DB.prepare("DELETE FROM web_events WHERE visitor_id = ?").bind(a.id), env.DB.prepare("DELETE FROM web_chats WHERE visitor_id = ?").bind(a.id), env.DB.prepare("DELETE FROM web_visitors WHERE id = ?").bind(a.id)]);
    return true;
  },
};
