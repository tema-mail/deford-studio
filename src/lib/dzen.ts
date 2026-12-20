/**
 * Статьи для Дзена: лента /rss_dzen_artem_galimov и страницы /dzen/<адрес>/.
 *
 * Владелец 20.12.2026: «deford.ru/rss_dzen_artem_galimov – именно так, без
 * поддомена»; ленту и всё, что в ней выходит, закрыть от индексации.
 * Закрыто тремя способами: страницы с <meta name="robots" noindex>, вне
 * sitemap (scripts/sitemap.mjs, папка dzen закрыта), nginx отдаёт
 * X-Robots-Tag: noindex (deploy/nginx.conf). В robots.txt не запрещаем:
 * Disallow закрыл бы ленту и от робота Дзена. Образец – blog.teyes-sibir.ru,
 * где Дзен принимает страницы с noindex (проверено 15–19.12.2026).
 *
 * Статья – файл src/data/dzen/<адрес>.md с полями title, description, date,
 * cover (JPEG в public/dzen/), coverAlt. В ленте – статьи с наступившей датой.
 */

export const SITE = 'https://deford.ru';

/**
 * Как Дзен ставит статью из ленты (справка dzen.ru/help/ru/website/rss-modify.html):
 * 'native-draft' – в черновики канала, выпускает владелец (правило «публикуем
 * только после да»); 'publish' – сразу в канал.
 */
export const DZEN_REZHIM: 'native-draft' | 'publish' = 'native-draft';

export interface DzenPost {
  slug: string;
  title: string;
  description: string;
  date: Date;
  cover: string;
  coverAlt: string;
  html: string;
}

interface MdModule {
  frontmatter: Record<string, unknown>;
  compiledContent: () => string | Promise<string>;
}

const files = import.meta.glob<MdModule>('../data/dzen/*.md', { eager: true });

/** Статьи с наступившей датой, новые сверху. */
export async function dzenPosts(now = new Date()): Promise<DzenPost[]> {
  const out: DzenPost[] = [];
  for (const [file, mod] of Object.entries(files)) {
    const f = mod.frontmatter;
    const slug = file.split('/').pop()!.replace(/\.md$/, '');
    const date = new Date(f.date as string);
    if (Number.isNaN(date.getTime())) throw new Error(`dzen/${slug}.md: нет даты`);
    if (date.getTime() > now.getTime()) continue;
    for (const k of ['title', 'description', 'cover', 'coverAlt']) {
      if (!f[k]) throw new Error(`dzen/${slug}.md: нет поля ${k}`);
    }
    out.push({
      slug,
      title: String(f.title),
      description: String(f.description),
      date,
      cover: String(f.cover),
      coverAlt: String(f.coverAlt),
      html: await mod.compiledContent(),
    });
  }
  return out.sort((a, b) => b.date.getTime() - a.date.getTime());
}

/** Абсолютный адрес: Дзен не понимает относительных ссылок. */
const abs = (u: string) => (u.startsWith('/') ? SITE + u : u);

/**
 * HTML статьи → HTML для content:encoded. Дзен принимает только p, a, b, i,
 * u, s, h1–h4, blockquote, ul, ol, li, figure, img, figcaption, video, source.
 * Остальные теги снимаем, атрибуты оставляем только href, src, alt.
 */
export function forDzen(html: string): string {
  const allowed = new Set(['p', 'a', 'b', 'i', 'u', 's', 'h1', 'h2', 'h3', 'h4', 'blockquote', 'ul', 'ol', 'li', 'figure', 'img', 'figcaption']);
  const rename: Record<string, string> = { strong: 'b', em: 'i', del: 's', h5: 'h4', h6: 'h4' };
  const out = html.replace(/<(\/?)([a-z0-9]+)([^>]*)>/gi, (_, close: string, tag: string, attrs: string) => {
    const t = rename[tag.toLowerCase()] ?? tag.toLowerCase();
    if (!allowed.has(t)) return '';
    if (close) return `</${t}>`;
    const keep = t === 'a' ? ['href'] : t === 'img' ? ['src', 'alt'] : [];
    const kept = keep
      .map((name) => {
        const m = attrs.match(new RegExp(`${name}="([^"]*)"`));
        if (!m) return '';
        return ` ${name}="${name === 'alt' ? m[1] : abs(m[1])}"`;
      })
      .join('');
    return `<${t}${kept}>`;
  });
  // Markdown кладёт картинку в <p>: Дзену нужна <figure>, подпись – из alt
  return out
    .replace(/<p>\s*(<img [^>]*?alt="([^"]*)"[^>]*>)\s*<\/p>/g, (_, img: string, alt: string) =>
      `<figure>${img}${alt ? `<figcaption>${alt}</figcaption>` : ''}</figure>`)
    .replace(/<p>\s*<\/p>/g, '')
    .trim();
}

const DNI = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dv = (n: number) => String(n).padStart(2, '0');

/** Дата для ленты (RFC822) по Новосибирску: Sun, 20 Dec 2026 10:00:00 +0700 */
export function rfc822(d: Date): string {
  const m = new Date(d.getTime() + 7 * 3600 * 1000);
  return `${DNI[m.getUTCDay()]}, ${dv(m.getUTCDate())} ${MES[m.getUTCMonth()]} ${m.getUTCFullYear()} ${dv(m.getUTCHours())}:${dv(m.getUTCMinutes())}:${dv(m.getUTCSeconds())} +0700`;
}
