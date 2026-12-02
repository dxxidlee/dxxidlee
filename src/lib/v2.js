// Shared helpers for the v2 system: media utilities, the grid list, and the module list for a case study.
import { existsSync, readFileSync } from 'node:fs';
import sharp from 'sharp';
import { visible, index } from '../data/projects.js';
import { site } from '../data/site.js';
import { cairn } from '../data/cairn.js';

export const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src || '');
const onDisk = (src) => src && existsSync(`public${src}`);
// A video's poster frame, if one was exported next to it.
export const poster = (src) => { const p = src.replace(/\.mp4$/i, '.poster.jpg'); return onDisk(p) ? p : undefined; };

// Tiny base64 blur-up for a raster image on disk (videos use their poster). Cached per build.
const blurs = new Map();
export async function blur(src) {
  if (!src) return undefined;
  const file = isVideo(src) ? poster(src) : src;
  if (!file || /\.svg$/i.test(file) || !onDisk(file)) return undefined;
  if (!blurs.has(file)) {
    const buf = await sharp(readFileSync(`public${file}`)).resize(24).jpeg({ quality: 50 }).toBuffer();
    blurs.set(file, `data:image/jpeg;base64,${buf.toString('base64')}`);
  }
  return blurs.get(file);
}
// Pixel size of a raster image, for width/height attributes.
export async function size(src) {
  if (!src || isVideo(src) || !onDisk(src)) return {};
  const { width, height } = await sharp(readFileSync(`public${src}`)).metadata();
  return { width, height };
}

// Projects that belong in the grid: live, with a real cover. No placeholders, ever.
export const grid = visible.filter((p) => p.still?.src && p.cover?.src);
export const pages = grid.filter((p) => p.page !== false);
export const nextOf = (p) => pages[(pages.findIndex((x) => x.slug === p.slug) + 1) % pages.length];

// v1 numbering: every live project counts, in data order, whether or not it has a page or a cover.
export const pad = (n) => String(n).padStart(3, '0');
export const num = (p) => pad(visible.indexOf(p) + 1);
export const spec = (p) => [['Year', p.year], ['Role', p.role], ['Deliverables', p.tags], ['Tools', p.tools]].filter(([, v]) => v);
// The index view: projects first, then other work, one row each.
export const rows = [
  ...visible.map((p) => ({ title: p.title, type: p.disciplines?.join(', ') || p.tags, year: p.year, href: p.page === false ? undefined : `/work/${p.slug}` })),
  ...index.map((r) => ({ title: r.title, type: r.type, year: r.year, href: r.href })),
].map((r, i) => ({ ...r, no: pad(i + 1) }));
const has = (m) => m && m.src;

// A case study's module list, takeaways and section anchors. Product pieces are authored; brand pieces convert their
// blocks. Media without a file is dropped, so nothing renders empty.
export const study = (p) => (p.slug === 'cairn' ? cairn(p) : { list: legacy(p) });
function legacy(p) {
  const out = [];
  for (const b of p.blocks || []) {
    if (b.type === 'full' && has(b.media)) out.push({ type: 'media', media: b.media, ar: b.ratio === 'w' ? '16/9' : b.ratio === 'p' ? '4/5' : '16/10' });
    if (b.type === 'pair') {
      const items = [b.a, b.b].filter(has);
      if (items.length === 2) out.push({ type: 'group', items: [{ w: 66, media: b.a, ar: '16/10' }, { w: 33, media: b.b, ar: '4/5', fit: 'stretch' }] });
      else if (items.length === 1) out.push({ type: 'media', media: items[0], ar: items[0] === b.a ? '16/10' : '4/5' });
    }
    if (b.type === 'clip') {
      out.push({ type: 'text2c', title: b.title, body: b.body });
      const player = { w: has(b.side) ? 66 : 100, player: { video: b.video, cover: b.media, title: b.title } };
      out.push({ type: 'group', items: has(b.side) ? [player, { w: 33, media: b.side, ar: '4/5', fit: 'stretch' }] : [player] });
    }
    if (b.type === 'tester') out.push({ type: 'tester', text: b.text });
    if (b.type === 'section') out.push({ type: 'text2c', title: b.title, body: b.body });
  }
  return out;
}

export const credits = (p) => p.credits || [{ role: p.role, names: [site.fullName] }];
