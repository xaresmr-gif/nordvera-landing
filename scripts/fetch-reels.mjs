// Descarga los últimos reels de @nordvera.home antes de construir la web.
//
// Lo ejecuta la tarea de GitHub «Actualizar reels de Instagram» cada 2 horas.
// Lee el feed JSON de Behold (https://behold.so), que se encarga de la conexión
// con Instagram y de renovar el permiso. La dirección del feed va en el secreto
// BEHOLD_FEED_URL del repositorio, nunca escrita en el código.
//
// Resultado (se guarda en el repositorio y Vercel publica al detectar el cambio):
//   src/data/reels-auto.json   lista de reels (id, título, texto, portada, fecha)
//   public/reels/auto/*.jpg    portadas guardadas en la propia web
//
// Si falta la variable o el feed falla, no toca nada: la web sigue con los
// reels que ya tenía (y, si no hay ninguno, con la lista manual de site.ts).

import { mkdir, writeFile, rm, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_JSON = path.join(root, 'src/data/reels-auto.json');
const OUT_DIR = path.join(root, 'public/reels/auto');
const MAX = 8;

const feedUrl = process.env.BEHOLD_FEED_URL;

const log = (...a) => console.log('[reels]', ...a);

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const clean = (s = '') =>
  s
    .replace(/\p{Extended_Pictographic}|️|‍/gu, '')
    .replace(/#[\p{L}\p{N}_]+/gu, '')
    .replace(/@[\w.]+/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim();

const cut = (s, n) => {
  if (s.length <= n) return s;
  const t = s.slice(0, n);
  return t.slice(0, Math.max(t.lastIndexOf(' '), n * 0.6)).replace(/[\s,.;:–-]+$/, '') + '…';
};

function titleAndText(caption) {
  const lines = clean(caption)
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 2);
  if (!lines.length) return { title: 'Nuevo reel', text: '' };
  let [title, ...rest] = lines;
  let text = rest[0] || '';
  // Si todo va en una sola línea, separa la primera frase.
  if (!text) {
    const m = title.match(/^(.{12,80}?[.?!])\s+(.+)$/);
    if (m) [title, text] = [m[1], m[2]];
  }
  return { title: cut(title.replace(/[.:]$/, ''), 60), text: cut(text, 90) };
}

const shortcode = (permalink = '') => permalink.match(/\/(?:reel|reels|p|tv)\/([^/?#]+)/)?.[1];

async function main() {
  if (!feedUrl) {
    log('Sin BEHOLD_FEED_URL: no se cambia nada.');
    return;
  }

  const feed = await getJson(feedUrl);
  if (!Array.isArray(feed.posts)) throw new Error('feed sin publicaciones');
  const posts = feed.posts
    .filter((p) => p.mediaType === 'VIDEO')
    .sort((a, b) => String(b.timestamp).localeCompare(String(a.timestamp)))
    .slice(0, MAX);

  if (!posts.length) throw new Error('el feed no trae vídeos');
  const TMP = OUT_DIR + '.tmp';
  await rm(TMP, { recursive: true, force: true });
  await mkdir(TMP, { recursive: true });

  const reels = [];
  for (const p of posts) {
    const id = shortcode(p.permalink);
    if (!id) continue;
    const img = p.sizes?.medium?.mediaUrl || p.sizes?.small?.mediaUrl || p.thumbnailUrl;
    let cover = null;
    if (img) {
      try {
        const res = await fetch(img, { signal: AbortSignal.timeout(15000) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const type = res.headers.get('content-type') || '';
        const ext = type.includes('webp') ? 'webp' : type.includes('png') ? 'png' : 'jpg';
        await writeFile(path.join(TMP, `${id}.${ext}`), Buffer.from(await res.arrayBuffer()));
        cover = `/reels/auto/${id}.${ext}`;
      } catch (e) {
        log(`Portada de ${id} no descargada (${e.message}).`);
      }
    }
    reels.push({ id, ...titleAndText(p.prunedCaption || p.caption), cover, date: p.timestamp });
  }

  await rm(OUT_DIR, { recursive: true, force: true });
  await rename(TMP, OUT_DIR);
  await writeFile(OUT_JSON, JSON.stringify(reels, null, 2) + '\n');
  log(`${reels.length} reels del feed guardados.`);
}

main().catch((e) => {
  log(`No se pudo leer el feed (${e.message}): no se cambia nada.`);
});
