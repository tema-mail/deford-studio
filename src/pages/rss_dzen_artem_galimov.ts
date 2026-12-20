import { DZEN_REZHIM, SITE, dzenPosts, forDzen, rfc822 } from '../lib/dzen';

// Личный блог Артёма Галимова в Дзене. Лента по справке dzen.ru/help/ru/website/rss-modify.html.
// Адрес deford.ru/rss_dzen_artem_galimov без расширения – слово владельца 20.12.2026 (его и указали в Дзене). Тип application/rss+xml
// и X-Robots-Tag: noindex ставит nginx (deploy/nginx.conf).
const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;

export async function GET() {
  const posts = await dzenPosts();
  const items = posts.map((p) => {
    const url = `${SITE}/dzen/${p.slug}/`;
    const cover = SITE + p.cover;
    const type = /\.png$/i.test(cover) ? 'image/png' : 'image/jpeg';
    const cats = [DZEN_REZHIM === 'native-draft' ? 'native-draft' : '', 'format-article'].filter(Boolean);
    return `    <item>
      <title>${xml(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <media:rating scheme="urn:simple">nonadult</media:rating>
${cats.map((c) => `      <category>${c}</category>`).join('\n')}
      <enclosure url="${xml(cover)}" type="${type}"/>
      <description>${xml(p.description)}</description>
      <content:encoded>${cdata(forDzen(p.html))}</content:encoded>
    </item>`;
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:georss="http://www.georss.org/georss">
  <channel>
    <title>Артём Галимов</title>
    <link>${SITE}/</link>
    <description>Артём Галимов – маркетолог и предприниматель, основатель студии Дефорд, Новосибирск: сайты и продвижение в поиске, на картах и в ответах нейросетей</description>
    <language>ru</language>
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
