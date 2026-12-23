// IndexNow:网站一更新,就主动通知 Bing 等搜索引擎哪些页面变了。
// (ChatGPT、Copilot 的搜索用 Bing 的资料;Google 不用 IndexNow,靠 sitemap。)
//
//   node scripts/indexnow.mjs manifest          ← `npm run build` 的最后一步
//   node scripts/indexnow.mjs diff <输出文件>    ← 部署前:跟线上那份清单比,列出变了的页面
//   node scripts/indexnow.mjs submit <文件>     ← 部署后:把这些网址提交给 IndexNow
//
// 做法:每次构建给 sitemap 里的每一页算一个指纹,存成 dist/indexnow-manifest.json,
// 跟着网站一起上线。下次部署前先下载线上那份旧的,指纹不同或新出现的页面才提交 ——
// 所以平常每天的部署,如果内容没变,就什么都不提交。
//
// 密钥是 public/<key>.txt(文件名和内容相同)。它本来就是公开的,只用来证明
// 「提交的人确实管这个网站」,不是密码。
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const ROOT = new URL('../', import.meta.url).pathname;
const DIST = ROOT + 'dist/';
const MANIFEST = 'indexnow-manifest.json';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const key = () => {
  const f = readdirSync(ROOT + 'public').find((n) => /^[0-9a-f]{32}\.txt$/.test(n));
  if (!f) throw new Error('public/ 里找不到 IndexNow 密钥文件(32 位十六进制 .txt)');
  const k = f.replace(/\.txt$/, '');
  if (readFileSync(ROOT + 'public/' + f, 'utf8').trim() !== k) throw new Error('密钥文件内容和文件名不一致');
  return k;
};

const sitemapUrls = () =>
  readdirSync(DIST)
    .filter((n) => /^sitemap-\d+\.xml$/.test(n))
    .flatMap((n) => [...readFileSync(DIST + n, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));

// 指纹只看内容:去掉每次构建都会变的东西 ——
// 资源文件名(/_astro/xxx.HASH.css 之类)和房贷计算器的随机 id(mc-xxxxxx)
const fingerprint = (html) =>
  createHash('sha256')
    .update(html.replace(/\/_astro\/[^"'\s)]+/g, '/_astro/x').replace(/\bmc-[a-z0-9]{4,10}\b/g, 'mc-x'))
    .digest('hex')
    .slice(0, 16);

// ---- sitemap 的更新日期(lastmod) ----
// Google 会看 lastmod 决定先回来重读哪些页,前提是日期要真实。所以只看读者看得到的
// 内容(标题、描述、正文文字):正文变了才换成今天,改页脚、改样式不算。
// 日期跟着 indexnow-manifest.json 存在线上,下次构建拿回来接着用。
const contentHash = (html) => {
  const pick = (r) => (html.match(r) || [])[1] || '';
  const body = pick(/<main[^>]*>([\s\S]*)<\/main>/i) || pick(/<body[^>]*>([\s\S]*)<\/body>/i);
  const words = body.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  return createHash('sha256')
    .update(pick(/<title>([\s\S]*?)<\/title>/i) + '|' + pick(/<meta name="description" content="([^"]*)"/i) + '|' + words)
    .digest('hex')
    .slice(0, 12);
};
// 第一次启用时线上还没有日期:落地页在这一天拆出图片、Google 才读得到全文,用这个日期;
// 其他页面不编日期,等正文真的改了才写。
const FIRST = '2026-12-22';
const landing = new Set(readdirSync(ROOT + 'landing-pages').filter((n) => n.endsWith('.html')).map((n) => n.slice(0, -5)));
const isLanding = (p) => landing.has(p.replace(/^\/(zh\/)?/, '').replace(/\/$/, ''));

async function liveManifest(origin) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(origin + '/' + MANIFEST, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
      if (r.ok) return await r.json();
      if (r.status === 404) return null;
    } catch {}
  }
  console.log('拿不到线上的清单,更新日期从头记起(本机构建出现这句属正常)');
  return null;
}

function stampSitemap(m, old) {
  const today = new Date().toISOString().slice(0, 10);
  m.mod = {};
  let dated = 0;
  for (const p of Object.keys(m.pages)) {
    const hash = contentHash(readFileSync(DIST + p.replace(/^\//, '') + (p.endsWith('/') ? 'index.html' : ''), 'utf8'));
    const was = old?.mod?.[p];
    const date = was ? (was[0] === hash ? was[1] : today) : old?.mod ? today : isLanding(p) ? FIRST : null;
    m.mod[p] = [hash, date];
    if (date) dated++;
  }
  for (const n of readdirSync(DIST).filter((n) => /^sitemap-\d+\.xml$/.test(n))) {
    const xml = readFileSync(DIST + n, 'utf8').replace(/<loc>([^<]+)<\/loc>(?:<lastmod>[^<]*<\/lastmod>)?/g, (_, u) => {
      const d = m.mod[new URL(u).pathname]?.[1];
      return '<loc>' + u + '</loc>' + (d ? '<lastmod>' + d + '</lastmod>' : '');
    });
    writeFileSync(DIST + n, xml);
  }
  return dated;
}

function buildManifest() {
  const urls = sitemapUrls();
  if (!urls.length) throw new Error('dist 里没有 sitemap —— 要在 astro build 之后跑');
  const origin = new URL(urls[0]).origin;
  const pages = {};
  for (const u of urls) {
    const p = new URL(u).pathname;
    const file = DIST + p.replace(/^\//, '') + (p.endsWith('/') ? 'index.html' : '');
    if (!existsSync(file)) throw new Error('sitemap 里的 ' + p + ' 在 dist 里找不到文件');
    pages[p] = fingerprint(readFileSync(file, 'utf8'));
  }
  return { origin, pages };
}

const [mode, file] = process.argv.slice(2);

if (mode === 'manifest') {
  const m = buildManifest();
  const dated = stampSitemap(m, await liveManifest(m.origin));
  writeFileSync(DIST + MANIFEST, JSON.stringify(m));
  console.log('IndexNow 清单:' + Object.keys(m.pages).length + ' 页 · sitemap 有更新日期的:' + dated + ' 页');
} else if (mode === 'diff') {
  const now = JSON.parse(readFileSync(DIST + MANIFEST, 'utf8'));
  let old = null;
  try {
    const r = await fetch(now.origin + '/' + MANIFEST, { cache: 'no-store' });
    if (r.ok) old = await r.json();
    else console.log('线上还没有清单(HTTP ' + r.status + ')—— 这次提交全部页面');
  } catch (e) {
    console.log('下载线上清单失败(' + e.message + ')—— 这次提交全部页面');
  }
  const changed = Object.keys(now.pages).filter((p) => !old || old.pages?.[p] !== now.pages[p]);
  writeFileSync(file, JSON.stringify({ origin: now.origin, key: key(), paths: changed }));
  console.log('有变化的页面:' + changed.length + ' / ' + Object.keys(now.pages).length);
  changed.slice(0, 20).forEach((p) => console.log('  ' + p));
} else if (mode === 'submit') {
  const { origin, key: k, paths } = JSON.parse(readFileSync(file, 'utf8'));
  if (!paths.length) {
    console.log('没有页面变化,不用提交');
  } else {
    const body = {
      host: new URL(origin).host,
      key: k,
      keyLocation: origin + '/' + k + '.txt',
      urlList: paths.map((p) => origin + p),
    };
    // 验证文件刚上线的头一两分钟,对方可能还读不到(回 403),所以等一下再试
    const waits = [0, 30, 60, 120];
    let r;
    for (const [i, w] of waits.entries()) {
      if (w) await new Promise((ok) => setTimeout(ok, w * 1000));
      r = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json; charset=utf-8' },
        body: JSON.stringify(body),
      });
      console.log('IndexNow 回应:HTTP ' + r.status + ' · 提交 ' + paths.length + ' 个网址' + (i ? '(第 ' + (i + 1) + ' 次)' : ''));
      if (r.status === 200 || r.status === 202) break;
      if (r.status !== 403 && r.status !== 429 && r.status < 500) break; // 重试也没用的错误
    }
    if (r.status !== 200 && r.status !== 202) {
      console.error(await r.text());
      process.exit(1);
    }
  }
} else {
  console.error('用法: node scripts/indexnow.mjs manifest | diff <文件> | submit <文件>');
  process.exit(1);
}
