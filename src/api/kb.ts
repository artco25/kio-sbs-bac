// RAG del asesor de IA: busca en la base de conocimiento del sitio (src/api/kb.data.ts) los fragmentos más cercanos a la pregunta.
// Vectores con Workers AI (bge-m3) guardados en D1; la búsqueda es coseno en memoria (cientos de fragmentos, sin Vectorize).
// Si los embeddings fallan, cae a búsqueda por palabras para que el asesor nunca se quede sin contexto.
import { all } from "../shared/data";
import { env } from "../shared/env";
import { KB, type KbChunk } from "./kb.data";

const EMBED_MODEL = "@cf/baai/bge-m3";
type Item = KbChunk & { vec: Float32Array | null };

let cache: { hash: string; items: Item[] } | null = null;

const hashOf = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) (h ^= s.charCodeAt(i)), (h = Math.imul(h, 16777619));
  return (h >>> 0).toString(16);
};
const KB_HASH = hashOf(EMBED_MODEL + JSON.stringify(KB));

const toB64 = (v: number[]) => {
  const f = new Float32Array(v);
  let s = "";
  const b = new Uint8Array(f.buffer);
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]!);
  return btoa(s);
};
const fromB64 = (s: string) => {
  const bin = atob(s);
  const b = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
  return new Float32Array(b.buffer);
};

async function embed(texts: string[]): Promise<number[][] | null> {
  if (!env.AI) return null;
  try {
    const out = (await env.AI.run(EMBED_MODEL, { text: texts })) as { data?: number[][]; result?: { data?: number[][] } };
    const data = out?.data ?? out?.result?.data;
    return Array.isArray(data) && data.length === texts.length && Array.isArray(data[0]) ? data : null;
  } catch (error) {
    console.error("[kb] embeddings fallaron", error);
    return null;
  }
}

/** Carga los fragmentos (de memoria o D1) y, si el contenido cambió, los vuelve a vectorizar. */
async function load(): Promise<Item[]> {
  if (cache?.hash === KB_HASH) return cache.items;
  const rows = await all<{ id: string; hash: string; vec: string }>("SELECT id, hash, vec FROM web_kb");
  if (rows.length === KB.length && rows.every((r) => r.hash === KB_HASH)) {
    const by = new Map(rows.map((r) => [r.id, r.vec]));
    cache = { hash: KB_HASH, items: KB.map((k) => ({ ...k, vec: by.get(k.id) ? fromB64(by.get(k.id)!) : null })) };
    return cache.items;
  }
  const vectors: number[][] = [];
  for (let i = 0; i < KB.length; i += 16) {
    const part = await embed(KB.slice(i, i + 16).map((k) => `${k.title}. ${k.text}`));
    if (!part) {
      // Sin embeddings: se usa solo búsqueda por palabras y se reintenta en la próxima instancia.
      return KB.map((k) => ({ ...k, vec: null }));
    }
    vectors.push(...part);
  }
  await env.DB.batch([
    env.DB.prepare("DELETE FROM web_kb"),
    ...KB.map((k, i) => env.DB.prepare("INSERT INTO web_kb (id, title, text, hash, vec) VALUES (?, ?, ?, ?, ?)").bind(k.id, k.title, k.text, KB_HASH, toB64(vectors[i]!))),
  ]);
  cache = { hash: KB_HASH, items: KB.map((k, i) => ({ ...k, vec: new Float32Array(vectors[i]!) })) };
  return cache.items;
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const words = (s: string) => norm(s).split(/[^a-z0-9]+/).filter((w) => w.length > 3);

function cosine(a: Float32Array, b: Float32Array) {
  let d = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) (d += a[i]! * b[i]!), (na += a[i]! * a[i]!), (nb += b[i]! * b[i]!);
  return d / (Math.sqrt(na * nb) || 1);
}

/** Los `k` fragmentos más relevantes para la consulta (con puntaje 0-1). */
export async function searchKb(query: string, k = 4): Promise<{ title: string; text: string; score: number }[]> {
  const q = query.trim().slice(0, 600);
  if (!q) return [];
  const items = await load();
  let scored: { it: Item; score: number }[] | null = null;
  if (items.some((i) => i.vec)) {
    const qv = await embed([q]);
    if (qv) {
      const v = new Float32Array(qv[0]!);
      scored = items.map((it) => ({ it, score: it.vec ? cosine(v, it.vec) : 0 }));
    }
  }
  if (!scored) {
    const qw = new Set(words(q));
    scored = items.map((it) => {
      const tw = new Set(words(it.title));
      const bw = words(it.text);
      let s = 0;
      for (const w of qw) (tw.has(w) && (s += 3), bw.includes(w) && (s += 1));
      return { it, score: Math.min(1, s / 8) };
    });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .filter((x) => x.score > 0.2)
    .map((x) => ({ title: x.it.title, text: x.it.text, score: Number(x.score.toFixed(3)) }));
}
