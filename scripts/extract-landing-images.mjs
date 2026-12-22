// Post-build:把落地页里内嵌(base64)的图片和字体拆成独立文件。
//
//   node scripts/extract-landing-images.mjs   ← 在 enrich-landing-pages.mjs 之后跑
//
// 为什么:Googlebot 每个 HTML 只读前 2 MB,后面的直接忽略
// (https://developers.google.com/search/blog/2026/03/crawler-blog-post)。
// 落地页把图片整张写进 HTML,一页 2–4.5 MB,Google 只读得到前面一小段文字。
// 拆出去之后 HTML 只剩几百 KB,图片另外下载,画面不变。
//
// landing-pages/ 里的源文件照旧是「单一文件、图片内嵌」,这里只改 dist。
// 英文版和中文版用同一张图时共用一个文件。
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';

const ROOT = new URL('../', import.meta.url).pathname;
const DIST = ROOT + 'dist/';
const OUT = 'images/landing/';
const MIN = 1500; // 比这更小的留在 HTML 里,不值得多一次下载
const LIMIT = 1024 * 1024; // 拆完还超过 1 MB 就让构建失败,别让问题悄悄回来
const EXT = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif', 'image/avif': 'avif', 'image/svg+xml': 'svg', 'font/woff2': 'woff2', 'font/woff': 'woff' };

const sharp = createRequire(import.meta.url)('sharp');
const home = readFileSync(DIST + 'index.html', 'utf8');
const siteRoot = home.match(/<link rel="canonical" href="([^"]+)"/)[1];
const base = new URL(siteRoot).pathname;

const files = new Map(); // hash → { url, w, h, bytes }
const slugify = (s) => s.normalize('NFKD').toLowerCase().replace(/&[a-z0-9#]+;/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');

async function save(slug, mime, b64, alt) {
  const buf = Buffer.from(b64, 'base64');
  const hash = createHash('sha256').update(buf).digest('hex').slice(0, 10);
  const key = slug + hash;
  if (files.has(key)) return files.get(key);
  mkdirSync(DIST + OUT + slug, { recursive: true });
  const name = (slugify(alt || '') || slug) + '-' + hash + '.' + EXT[mime];
  writeFileSync(DIST + OUT + slug + '/' + name, buf);
  let w = 0, h = 0;
  if (mime.startsWith('image/')) ({ width: w = 0, height: h = 0 } = await sharp(buf).metadata());
  const rec = { url: base + OUT + slug + '/' + name, w, h, bytes: buf.length };
  files.set(key, rec);
  return rec;
}

const slugs = readdirSync(ROOT + 'landing-pages/').filter((n) => n.endsWith('.html')).map((n) => n.slice(0, -5)).sort();
for (const slug of slugs) {
  for (const rel of [slug + '/', 'zh/' + slug + '/']) {
    const path = DIST + rel + 'index.html';
    if (!existsSync(path)) continue;
    let html = readFileSync(path, 'utf8');
    const before = Buffer.byteLength(html);

    const re = /data:([a-z]+\/[a-z0-9+.-]+);base64,([A-Za-z0-9+/=]+)/g;
    const byUrl = new Map();
    let out = '', last = 0;
    for (const m of html.matchAll(re)) {
      if (!EXT[m[1]] || m[2].length < MIN) continue;
      // 文件名取图片自己的 alt(Google 图片搜索会看文件名)
      const tagStart = html.lastIndexOf('<', m.index);
      const isImg = html.startsWith('<img', tagStart);
      const tail = isImg ? html.slice(m.index + m[0].length, html.indexOf('>', m.index + m[0].length)) : '';
      const alt = isImg ? ((html.slice(tagStart, m.index) + tail).match(/\balt="([^"]*)"/) || [])[1] : '';
      const rec = await save(slug, m[1], m[2], alt);
      byUrl.set(rec.url, rec);
      out += html.slice(last, m.index) + rec.url;
      last = m.index + m[0].length;
    }
    html = out + html.slice(last);

    // og:image 必须是完整网址;没有的页面用第一张大图,WhatsApp / Facebook 分享才有预览
    const origin = new URL(siteRoot).origin;
    html = html.replace(/(<meta property="og:image" content=")(\/[^"]+)"/, (_, a, u) => a + origin + u + '"');
    let n = 0, og = '';
    html = html.replace(/<img\b[^>]*>/g, (tag) => {
      const src = (tag.match(/\ssrc="([^"]+)"/) || [])[1];
      const rec = src && byUrl.get(src);
      if (!rec) return tag;
      n++;
      if (!og && rec.w >= 600) og = src;
      let add = '';
      // 第一张马上载入,其余滚到附近才载入;已写明 loading 的照原来的
      if (!/\sloading=/.test(tag) && n > 1) add += ' loading="lazy"';
      if (!/\sdecoding=/.test(tag)) add += ' decoding="async"';
      // 预留位置,图片载入时版面不会跳。比例写成 CSS 变量,由下面那条优先级最低的
      // 规则使用 —— 页面自己写了比例或 width/height 的,照原来的,不会被盖过
      if (rec.w && rec.h && !(/\swidth=/.test(tag) && /\sheight=/.test(tag))) {
        const ar = '--ar:auto ' + rec.w + '/' + rec.h;
        if (/\sstyle="/.test(tag)) tag = tag.replace(/\sstyle="/, ' style="' + ar + ';');
        else add += ' style="' + ar + '"';
      }
      return tag.replace(/\s*\/?>$/, add + '>');
    });
    if (og && !/property="og:image"/.test(html)) {
      html = html.replace(/<\/head>/i, '<meta property="og:image" content="' + origin + og + '">\n</head>');
    }

    if (n) html = html.replace(/<head[^>]*>/i, (m) => m + '\n<style>:where(img){aspect-ratio:var(--ar,auto)}</style>');

    const after = Buffer.byteLength(html);
    if (after > LIMIT) {
      console.error('/' + rel + ' 拆完图片还有 ' + (after / 1048576).toFixed(2) + ' MB,超过 1 MB —— Google 可能读不完,请检查');
      process.exit(1);
    }
    writeFileSync(path, html);
    if (before !== after) console.log('  /' + rel.padEnd(24) + (before / 1048576).toFixed(2) + ' MB → ' + Math.round(after / 1024) + ' KB');
  }
}
console.log('落地页图片已拆成 ' + files.size + ' 个文件');
