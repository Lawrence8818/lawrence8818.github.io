import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import { propertyOneLine } from '../lib/property-facts';
import { landingHref } from '../lib/landing';
import { STORIES } from '../data/client-stories';

// llms.txt —— 给 AI 助手看的网站说明书(格式见 llmstxt.org)。
// 一份纯文字的目录:这个网站是谁的、每一页讲什么、每个项目的关键数字。
// 和 robots.txt 一样在构建时生成,项目资料每日同步后会自动跟着更新。
export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const abs = (path: string) => new URL(`${base}${path}`, site).href;

  const guides = (await getCollection('guides', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime() || a.id.localeCompare(b.id),
  );
  const areas = (await getCollection('areas')).sort((a, b) => a.data.order - b.data.order);
  const properties = (await getCollection('properties')).sort((a, b) => a.data.order - b.data.order);
  const videos = (await getCollection('videos')).sort(
    (a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime() || a.id.localeCompare(b.id),
  );

  // "Kuala Lumpur, Selangor, Johor and Penang"
  const areasText = new Intl.ListFormat('en', { type: 'conjunction' }).format(SITE.serviceAreas).replace(', and ', ' and ');

  const lines = [
    `# ${SITE.name} ${SITE.nameZh} — Malaysia Property Consultant`,
    '',
    `> ${SITE.name} (${SITE.nameZh}) is a registered estate negotiator in Malaysia (${SITE.renNumber}), in real estate since ${SITE.since}. ` +
      `He specialises in new-launch property in ${areasText}, with a background in the subsale market. ` +
      'This site lists the projects he covers — with estimated monthly instalment, land tenure, unit sizes and completion date — alongside his home-buyer guides.',
    '',
    `- Contact: WhatsApp +${SITE.whatsappNumber} · ${SITE.email}`,
    '- Languages: Chinese, English, Malay',
    `- 中文版 (Simplified Chinese edition of the home page, About, buyer guides and every project page): ${abs('/zh/')}`,
    '- Instalment figures are estimates and project details change, so confirm the current numbers and availability before relying on them.',
    '',
    '## About',
    '',
    `- [About ${SITE.name}](${abs('/about/')}): background, credentials (${SITE.renNumber}) and awards`,
    `- [Client Stories](${abs('/spasignings/')}): ${STORIES.length} buyer stories — ${STORIES.filter((s) => s.ownWords).length} in the buyers' own words, the rest written up by ${SITE.name} as case notes`,
    `- [Contact](${abs('/contact/')}): how to reach him, plus common questions about working with him`,
    '',
    '## Buyer guides',
    '',
    `- [Videos](${abs('/videos/')}): short videos answering the questions Malaysian homebuyers ask most`,
    ...guides.map((g) => `- [${g.data.title}](${abs(`/guides/${g.id}/`)}): ${g.data.description}`),
    '',
    '## Areas',
    '',
    ...areas.map((a) => `- [${a.data.nameEn}](${abs(`/areas/${a.id}/`)}): ${a.data.intro}`),
    '',
    `## Projects (${properties.length})`,
    '',
    `- [All properties](${abs('/allproperties/')}): the full list, filterable by region`,
    ...properties.map((p) => {
      // 有专属落地页的项目,把那一页也指出来 —— 那里有完整的介绍和问答
      const landing = landingHref(p.data.landingUrl);
      const more = landing ? ` · in-depth page: ${new URL(landing, site).href}` : '';
      return `- [${p.data.name}](${abs(`/properties/${p.id}/`)}): ${propertyOneLine(p.data)}${more}`;
    }),
    '',
    '## Optional',
    '',
    ...videos.map((v) => `- [${v.data.title}](${abs(`/videos/${v.id}/`)})${v.data.description ? `: ${v.data.description}` : ''}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
