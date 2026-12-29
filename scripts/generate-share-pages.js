const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sharp = require('sharp');
const { IN_PROGRESS_LANGUAGES } = require('./translation-languages');

const SITE_NAME = 'India History';
const HOME_DESCRIPTION = 'Explore Indian history from deep geological time and the Stone Age through the Sindhu-Saraswati civilization, ancient empires, medieval kingdoms, colonial rule, scriptures, book reviews, and Sanskrit lessons.';
const OG_LOCALES = {
  en: 'en_IN', hi: 'hi_IN', bn: 'bn_IN', ta: 'ta_IN', te: 'te_IN', mr: 'mr_IN',
  ur: 'ur_PK', gu: 'gu_IN', kn: 'kn_IN', ml: 'ml_IN', pa: 'pa_IN',
  sa: 'sa_IN',
  or: 'or_IN', ne: 'ne_NP', si: 'si_LK',
  ks: 'ks_IN',
  es: 'es_ES', fr: 'fr_FR', de: 'de_DE', pt: 'pt_BR', ru: 'ru_RU',
  ar: 'ar_AR', fa: 'fa_IR', he: 'he_IL',
  zh: 'zh_CN', ja: 'ja_JP', th: 'th_TH', id: 'id_ID',
  ko: 'ko_KR', vi: 'vi_VN', tr: 'tr_TR', it: 'it_IT',
  ms: 'ms_MY', sw: 'sw_KE', fil: 'tl_PH',
};
const WIDTH = 1200;
const HEIGHT = 630;
const BACKGROUND = '#fffaf2';
const START = '<!-- share-metadata:start -->';
const END = '<!-- share-metadata:end -->';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function decodeHtml(value) {
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return String(value).replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (match, entity) => {
    if (!entity.startsWith('#')) return entities[entity.toLowerCase()];
    const number = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1));
    return number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : match;
  });
}

function firstImage(html = '') {
  const image = html.match(/<img\b[^>]*>/i)?.[0] || '';
  const attribute = name => decodeHtml(image.match(new RegExp(`\\s${name}=(["'])([\\s\\S]*?)\\1`, 'i'))?.[2] || '');
  return { src: attribute('src'), alt: attribute('alt') };
}

function escapeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
  })[character]);
}

function historySections(root) {
  const file = path.join(root, 'src/app/data/periods.ts');
  if (!fs.existsSync(file)) return { periods: [], polities: [], themes: [], personalities: [] };
  const ts = require('typescript');
  const vm = require('vm');
  const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    fileName: file,
  });
  const context = { exports: {} };
  vm.runInNewContext(compiled.outputText, context, { filename: file });
  const flat = [];
  const walk = list => {
    for (const item of list || []) {
      flat.push(item);
      if (item.children) walk(item.children);
    }
  };
  walk(context.exports.periods);
  return {
    periods: flat,
    polities: context.exports.polities || [],
    themes: context.exports.themes || [],
    personalities: context.exports.personalities || [],
  };
}

function scriptureCatalogue(root) {
  const ts = require('typescript');
  const vm = require('vm');
  const file = path.join(root, 'src/app/data/scriptures.ts');
  const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    fileName: file,
  });
  const context = { exports: {} };
  vm.runInNewContext(compiled.outputText, context, { filename: file });
  return context.exports.scriptureBooks;
}

function renderHtml(template, page) {
  const clean = template
    .replace(/<!-- share-metadata:start -->[\s\S]*?<!-- share-metadata:end -->\s*/g, '')
    .replace(/[ \t]*<meta\s+name="(?:description|robots)"[^>]*>\s*/gi, '')
    .replace(/[ \t]*<link\s+rel="canonical"[^>]*>\s*/gi, '');
  const tags = [];
  const meta = (attribute, name, value) => tags.push(`  <meta ${attribute}="${name}" content="${escapeHtml(value)}">`);
  tags.push(`  <link rel="canonical" href="${escapeHtml(page.url)}">`);
  meta('name', 'description', page.description);
  meta('name', 'robots', page.robots || 'index, follow');
  meta('property', 'og:type', page.type);
  meta('property', 'og:site_name', page.siteName || SITE_NAME);
  meta('property', 'og:locale', OG_LOCALES[page.language || 'en']);
  for (const alternate of page.alternates || []) {
    tags.push(`  <link rel="alternate" hreflang="${alternate.language}" href="${escapeHtml(alternate.url)}">`);
    if (alternate.language !== (page.language || 'en')) meta('property', 'og:locale:alternate', OG_LOCALES[alternate.language]);
  }
  const english = page.alternates?.find(alternate => alternate.language === 'en');
  if (english) tags.push(`  <link rel="alternate" hreflang="x-default" href="${escapeHtml(english.url)}">`);
  meta('property', 'og:title', page.title);
  meta('property', 'og:description', page.description);
  meta('property', 'og:url', page.url);
  meta('property', 'og:image', page.image.url);
  meta('property', 'og:image:secure_url', page.image.url);
  if (page.image.width) {
    meta('property', 'og:image:type', 'image/jpeg');
    meta('property', 'og:image:width', page.image.width);
    meta('property', 'og:image:height', page.image.height);
  }
  meta('property', 'og:image:alt', page.image.alt);
  meta('name', 'twitter:card', 'summary_large_image');
  meta('name', 'twitter:title', page.title);
  meta('name', 'twitter:description', page.description);
  meta('name', 'twitter:image', page.image.url);
  meta('name', 'twitter:image:alt', page.image.alt);
  if (page.publishedAt) meta('property', 'article:published_time', new Date(page.publishedAt).toISOString());
  if (page.updatedAt) meta('property', 'article:modified_time', new Date(page.updatedAt).toISOString());
  if (page.jsonLd) {
    tags.push(`  <script type="application/ld+json" id="seo-jsonld">${escapeJsonLd(page.jsonLd)}</script>`);
  }
  const title = page.type === 'article' ? `${page.title} | ${page.siteName || SITE_NAME}` : page.title;
  return clean.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
    .replace(/<html\b([^>]*)>/i, (_, attributes) => `<html${attributes.replace(/\s(?:lang|dir)="[^"]*"/gi, '')} lang="${page.language || 'en'}" dir="${['ar', 'ur', 'fa', 'ks', 'he'].includes(page.language) ? 'rtl' : 'ltr'}">`)
    .replace('</head>', `${START}\n${tags.join('\n')}\n${END}\n</head>`);
}

async function generateSharePages(options = {}) {
  const root = options.root || path.resolve(__dirname, '..');
  const output = options.output || path.join(root, 'dist', 'hello-world', 'browser');
  const site = new URL(options.siteUrl || process.env.SITE_URL || 'https://www.indiahistory.info/');
  if (site.protocol !== 'https:' || site.search || site.hash || site.username || site.password) {
    throw new Error('SITE_URL must be an HTTPS site base URL without query parameters or credentials');
  }
  if (!site.pathname.endsWith('/')) site.pathname += '/';
  const absolute = value => new URL(value.replace(/^\//, ''), site).href;
  const generated = path.join(output, 'assets', 'generated');
  const readJson = file => JSON.parse(fs.readFileSync(path.join(generated, file), 'utf8'));
  const template = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
  const imageDirectory = path.join(output, 'assets', 'share');
  fs.mkdirSync(imageDirectory, { recursive: true });
  const imageCache = new Map();

  // Reuse the site's own mark for entries without a featured image.
  const mark = await sharp(path.join(root, 'public', 'favicon.svg')).resize(280, 280).png().toBuffer();
  const brand = Buffer.from('<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#fffaf2"/><rect x="0" y="0" width="1200" height="16" fill="#9a3412"/><text x="600" y="505" text-anchor="middle" font-family="serif" font-size="76" fill="#241d16">India History</text></svg>');
  const defaultBytes = await sharp(brand).composite([{ input: mark, left: 460, top: 110 }])
    .jpeg({ quality: 85, progressive: true }).toBuffer();
  const writeImage = bytes => {
    const hash = crypto.createHash('sha256').update(bytes).digest('hex').slice(0, 20);
    const relative = `assets/share/${hash}.jpg`;
    fs.writeFileSync(path.join(output, relative), bytes);
    return { url: absolute(relative), width: WIDTH, height: HEIGHT };
  };
  const defaultImage = writeImage(defaultBytes);

  async function imageFor(entry) {
    const first = firstImage(entry.html);
    const src = entry.shareImage || first.src;
    if (!src) return { ...defaultImage, alt: entry.title || SITE_NAME };
    const url = new URL(src.startsWith('/') && !src.startsWith('//') ? src.slice(1) : src, site);
    if (url.protocol !== 'https:') throw new Error(`Share image must use HTTPS: ${src}`);
    const alt = entry.imageAlt || (entry.shareImage && entry.shareImage !== first.src ? entry.title : first.alt) || entry.title;
    // External HTTPS overrides are used as supplied; no build-time network call.
    if (url.origin !== site.origin) return { url: url.href, alt };
    if (!url.pathname.startsWith(site.pathname)) throw new Error(`Share image is outside SITE_URL: ${src}`);
    const local = path.resolve(output, '.' + '/' + decodeURIComponent(url.pathname.slice(site.pathname.length)));
    if (!local.startsWith(path.resolve(output) + path.sep)) throw new Error(`Invalid share image path: ${src}`);
    const bytes = fs.readFileSync(local);
    const key = crypto.createHash('sha256').update(bytes).digest('hex');
    if (!imageCache.has(key)) {
      const jpeg = await sharp(bytes).rotate()
        .resize(WIDTH, HEIGHT, { fit: 'contain', background: BACKGROUND })
        .flatten({ background: BACKGROUND }).jpeg({ quality: 85, progressive: true }).toBuffer();
      imageCache.set(key, writeImage(jpeg));
    }
    return { ...imageCache.get(key), alt };
  }

  const pages = [];
  const sitemapMain = [];
  const sitemapScripturesEn = [];
  const sitemapScripturesBooks = [];
  const writePage = (route, html) => {
    const file = path.join(output, route, 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    pages.push(route);
  };
  const isoDay = value => {
    if (!value) return undefined;
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
  };
  // The content build emits localized assets only after its release gate passes.
  // Configuring a locale alone must not publish share pages or hreflang links.
  const languages = options.languages || Object.keys(OG_LOCALES).filter(language =>
    language === 'en' || ['site.json', 'articles.json', 'blogs.json', 'search-index.json']
      .every(file => fs.existsSync(path.join(generated, language, file))));
  const variants = new Map();
  for (const language of languages) {
    if (!OG_LOCALES[language]) throw new Error(`Unsupported share language: ${language}`);
    const prefix = language === 'en' ? '' : language + '/';
    variants.set(language, [
      ...readJson(prefix + 'articles.json').filter(entry => !entry.previewOnly)
        .map(entry => ({ ...readJson(`${prefix}stories/${entry.slug}.json`), kind: 'article' })),
      ...readJson(prefix + 'blogs.json').filter(entry => !entry.draft && !entry.previewOnly).map(entry => ({ ...entry, kind: 'blogs' })),
    ]);
  }
  const entries = variants.get('en');
  if (!entries) throw new Error('English content is required for share pages');
  const canonicalRoute = entry => entry.kind === 'article' && entry.period === 'world-history' && !entry.relatedTo
    ? `worldhistory/${entry.slug}` : `${entry.kind}/${entry.slug}`;
  const routeFor = (language, route) => (language === 'en' ? '' : language + '/') + route;
  for (const language of languages) {
    const localized = new Map(variants.get(language).map(entry => [entry.kind + '/' + entry.slug, entry]));
    const siteName = language === 'en' ? SITE_NAME : readJson(language + '/site.json')[SITE_NAME] || SITE_NAME;
    for (const source of entries) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(source.slug)) throw new Error(`Invalid share page slug: ${source.slug}`);
      const entry = localized.get(source.kind + '/' + source.slug);
      if (!entry && (source.englishOnly || IN_PROGRESS_LANGUAGES.has(language))) continue;
      if (!entry) throw new Error(`Missing ${language} share translation: ${source.slug}`);
      const canonical = canonicalRoute(source);
      const route = routeFor(language, canonical);
      const alternates = languages.filter(code => variants.get(code).some(variant => variant.kind === source.kind && variant.slug === source.slug))
        .map(code => ({ language: code, url: absolute(routeFor(code, canonical)) }));
      const image = await imageFor(entry);
      const pageUrl = absolute(route);
      const html = renderHtml(template, {
        title: entry.title, description: entry.excerpt, type: 'article', language, siteName,
        url: pageUrl, image,
        publishedAt: source.publishedAt, updatedAt: source.updatedAt,
        alternates,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': entry.kind === 'blogs' ? 'BlogPosting' : 'Article',
              headline: entry.title,
              description: entry.excerpt,
              inLanguage: language,
              image: [image.url],
              datePublished: source.publishedAt ? new Date(source.publishedAt).toISOString() : undefined,
              dateModified: source.updatedAt ? new Date(source.updatedAt).toISOString() : (source.publishedAt ? new Date(source.publishedAt).toISOString() : undefined),
              mainEntityOfPage: pageUrl,
              publisher: { '@type': 'Organization', name: siteName },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: siteName, item: absolute(routeFor(language, '')) },
                { '@type': 'ListItem', position: 2, name: entry.title, item: pageUrl },
              ],
            },
          ],
        },
      });
      writePage(route, html);
      sitemapMain.push({
        loc: pageUrl,
        lastmod: isoDay(source.updatedAt || source.publishedAt),
        priority: entry.kind === 'blogs' ? '0.8' : '0.8',
        alternates: language === 'en' ? alternates : [],
      });
      // Existing /post links and the legacy /article world-history overview URL.
      if (entry.kind === 'article') {
        writePage(routeFor(language, `post/${entry.slug}`), html);
        if (canonical !== `article/${entry.slug}`) writePage(routeFor(language, `article/${entry.slug}`), html);
      }
    }
  }
  // Social crawlers read the initial HTML rather than running the scripture reader.
  // Use the shared catalogue for discovery metadata and only published commentary
  // for chapter-specific copy, preserving the reader's per-language release gate.
  let scripturePages = 0;
  if (fs.existsSync(path.join(generated, 'scriptures.json'))) {
    const catalogue = scriptureCatalogue(root);
    for (const book of readJson('scriptures.json')) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(book.slug)) throw new Error(`Invalid scripture slug: ${book.slug}`);
      const metadata = catalogue.find(entry => entry.slug === book.slug);
      if (!metadata) throw new Error(`Missing scripture catalogue entry: ${book.slug}`);
      for (const language of languages) {
        const copy = language === 'en' ? {} : readJson(language + '/site.json');
        const translate = value => copy[value] || value;
        const name = translate(metadata.name);
        const description = translate(metadata.shortDescription);
        const siteName = translate(SITE_NAME);
        const image = await imageFor({
          title: name, shareImage: metadata.shareImage, imageAlt: translate(metadata.imageAlt || metadata.name),
        });
        const writeScripturePage = (canonical, title, excerpt, isBookRoot = false) => {
          const route = routeFor(language, canonical);
          const pageUrl = absolute(route);
          const alternates = languages.map(code => ({ language: code, url: absolute(routeFor(code, canonical)) }));
          writePage(route, renderHtml(template, {
            title, description: excerpt, type: 'website', language, siteName, image,
            url: pageUrl,
            alternates,
            jsonLd: {
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': isBookRoot ? 'Book' : 'WebPage',
                  name: title,
                  description: excerpt,
                  url: pageUrl,
                  inLanguage: language,
                  image: image.url,
                },
                {
                  '@type': 'BreadcrumbList',
                  itemListElement: [
                    { '@type': 'ListItem', position: 1, name: siteName, item: absolute(routeFor(language, '')) },
                    { '@type': 'ListItem', position: 2, name: translate('Scriptures'), item: absolute(routeFor(language, 'scriptures')) },
                    { '@type': 'ListItem', position: 3, name: title, item: pageUrl },
                  ],
                },
              ],
            },
          }));
          if (language === 'en') {
            sitemapScripturesEn.push({ loc: pageUrl, priority: isBookRoot ? '0.8' : '0.6' });
          } else if (isBookRoot) {
            sitemapScripturesBooks.push({ loc: pageUrl, priority: '0.7' });
          }
          scripturePages++;
        };
        writeScripturePage(`scriptures/${book.slug}`, name, description, true);
        const available = language === 'en'
          ? (book.englishCommentaryChapters ?? book.commentaryChapters) : book.commentaryChapters;
        for (const chapter of book.chapters) {
          if (!Number.isSafeInteger(chapter.number) || chapter.number < 1) throw new Error(`Invalid scripture chapter: ${chapter.number}`);
          let commentary;
          if (available.includes(chapter.number)) {
            const prefix = language === 'en' ? '' : language + '/';
            const candidate = readJson(`${prefix}scripture-commentary/${book.slug}/${chapter.number}.json`);
            if (!candidate.draft && !candidate.preview) commentary = candidate;
          }
          const chapterLabel = translate('Chapter {number}').replace('{number}', chapter.reference || new Intl.NumberFormat(language).format(chapter.number));
          writeScripturePage(`scriptures/${book.slug}/${chapter.number}`,
            commentary?.title || `${name} · ${chapterLabel}`, commentary?.excerpt || description);
        }
      }
    }
  }
  // Hub, section, book-review, and Learn Sanskrit static SEO pages (English).
  const enSiteImage = { ...defaultImage, alt: SITE_NAME };
  const hubs = [
    ['blogs', 'Blogs', 'Long-form essays and visual investigations exploring evidence, timelines, and debates across Indian history.'],
    ['books', 'Books', 'Curated reading recommendations spanning ancient, medieval, colonial, and modern Indian history.'],
    ['book-reviews', 'Book Reviews', 'In-depth reviews and notes on essential books about Indian history, civilization, and historiography.'],
    ['scriptures', 'Indian Scriptures', 'Read Sanskrit and classic Indian texts in Devanagari and IAST transliteration with chapter navigation and search.'],
    ['learn-sanskrit', 'Learn Sanskrit', 'Structured Sanskrit lessons with Devanagari reading, grammar, vocabulary, and interactive practice.'],
  ];
  for (const [route, title, description] of hubs) {
    const pageUrl = absolute(route);
    writePage(route, renderHtml(template, {
      title: `${title} | ${SITE_NAME}`, description, type: 'website', language: 'en', siteName: SITE_NAME,
      url: pageUrl, image: enSiteImage,
      jsonLd: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, url: pageUrl, inLanguage: 'en' },
    }));
    sitemapMain.push({ loc: pageUrl, priority: '0.8' });
  }
  const sections = historySections(root);
  for (const [kind, list] of [['period', sections.periods], ['polity', sections.polities], ['theme', sections.themes], ['personality', sections.personalities]]) {
    for (const item of list) {
      if (!item?.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug)) continue;
      const route = `${kind}/${item.slug}`;
      const pageUrl = absolute(route);
      const description = item.description || item.shortDescription || HOME_DESCRIPTION;
      const image = item.slug === 'journey-of-india' && fs.existsSync(path.join(output, 'assets/media/images/india-geo-tibet-himalaya-plain-modis.jpg'))
        ? await imageFor({ title: item.name, shareImage: '/assets/media/images/india-geo-tibet-himalaya-plain-modis.jpg', imageAlt: 'NASA MODIS satellite view of the Tibetan Plateau, Himalayas, and Indo-Gangetic Plain.' })
        : enSiteImage;
      writePage(route, renderHtml(template, {
        title: `${item.name} | ${SITE_NAME}`, description, type: 'website', language: 'en', siteName: SITE_NAME,
        url: pageUrl, image,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'CollectionPage', name: item.name, description, url: pageUrl, inLanguage: 'en', image: image.url },
            { '@type': 'BreadcrumbList', itemListElement: [
              { '@type': 'ListItem', position: 1, name: SITE_NAME, item: site.href },
              { '@type': 'ListItem', position: 2, name: item.name, item: pageUrl },
            ] },
          ],
        },
      }));
      sitemapMain.push({ loc: pageUrl, priority: kind === 'period' ? '0.8' : '0.7' });
    }
  }
  if (fs.existsSync(path.join(generated, 'book-reviews.json'))) {
    const reviewsData = readJson('book-reviews.json');
    const reviews = Array.isArray(reviewsData) ? reviewsData : (reviewsData.reviews || []);
    for (const review of reviews) {
      if (!review?.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(review.slug)) continue;
      const route = `book-reviews/${review.slug}`;
      const pageUrl = absolute(route);
      const description = review.excerpt || review.summary || `${review.title} review on ${SITE_NAME}.`;
      writePage(route, renderHtml(template, {
        title: review.title || review.slug, description, type: 'article', language: 'en', siteName: SITE_NAME,
        url: pageUrl, image: enSiteImage, publishedAt: review.publishedAt, updatedAt: review.updatedAt,
        jsonLd: { '@context': 'https://schema.org', '@type': 'Review', name: review.title, description, url: pageUrl, inLanguage: 'en' },
      }));
      sitemapMain.push({ loc: pageUrl, lastmod: isoDay(review.updatedAt || review.publishedAt), priority: '0.7' });
    }
  }
  if (fs.existsSync(path.join(generated, 'learn-sanskrit.json'))) {
    const course = readJson('learn-sanskrit.json');
    for (const mod of course.modules || []) {
      for (const lesson of mod.lessons || []) {
        if (!lesson?.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(lesson.slug)) continue;
        const route = `learn-sanskrit/${lesson.slug}`;
        const pageUrl = absolute(route);
        const description = lesson.summary || lesson.excerpt || `${lesson.title} — Learn Sanskrit on ${SITE_NAME}.`;
        writePage(route, renderHtml(template, {
          title: `${lesson.title} | Learn Sanskrit`, description, type: 'website', language: 'en', siteName: SITE_NAME,
          url: pageUrl, image: enSiteImage,
          jsonLd: { '@context': 'https://schema.org', '@type': 'LearningResource', name: lesson.title, description, url: pageUrl, inLanguage: 'en' },
        }));
        sitemapMain.push({ loc: pageUrl, priority: '0.7' });
      }
    }
  }

  sitemapMain.unshift({ loc: site.href, priority: '1.0' });
  const writeUrlSet = (fileName, items) => {
    const body = items.map(item => {
      const lines = [`    <loc>${escapeXml(item.loc)}</loc>`];
      if (item.lastmod) lines.push(`    <lastmod>${escapeXml(item.lastmod)}</lastmod>`);
      if (item.priority) lines.push(`    <priority>${escapeXml(item.priority)}</priority>`);
      for (const alt of item.alternates || []) {
        lines.push(`    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.language)}" href="${escapeXml(alt.url)}"/>`);
      }
      return `  <url>\n${lines.join('\n')}\n  </url>`;
    }).join('\n');
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
    fs.writeFileSync(path.join(output, fileName), xml);
  };
  const sitemaps = [];
  if (sitemapMain.length) { writeUrlSet('sitemap-main.xml', sitemapMain); sitemaps.push('sitemap-main.xml'); }
  if (sitemapScripturesEn.length) { writeUrlSet('sitemap-scriptures-en.xml', sitemapScripturesEn); sitemaps.push('sitemap-scriptures-en.xml'); }
  if (sitemapScripturesBooks.length) { writeUrlSet('sitemap-scriptures-books.xml', sitemapScripturesBooks); sitemaps.push('sitemap-scriptures-books.xml'); }
  const today = new Date().toISOString().slice(0, 10);
  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemaps.map(name => `  <sitemap>\n    <loc>${escapeXml(absolute(name))}</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>`).join('\n')}\n</sitemapindex>\n`;
  fs.writeFileSync(path.join(output, 'sitemap.xml'), indexXml);

  fs.writeFileSync(path.join(output, 'index.html'), renderHtml(template, {
    title: SITE_NAME, description: HOME_DESCRIPTION, type: 'website', url: site.href,
    image: { ...defaultImage, alt: SITE_NAME },
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: SITE_NAME,
          description: HOME_DESCRIPTION,
          url: site.href,
          inLanguage: 'en',
          potentialAction: {
            '@type': 'SearchAction',
            target: `${absolute('search')}?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
        },
        {
          '@type': 'Organization',
          name: SITE_NAME,
          url: site.href,
          logo: defaultImage.url,
        },
      ],
    },
  }));
  return { entries: entries.length, languages: languages.length, pages: pages.length, images: imageCache.size + 1, scripturePages, sitemaps: sitemaps.length };
}

module.exports = { scriptureCatalogue, historySections, escapeHtml, escapeJsonLd, firstImage, renderHtml, generateSharePages };
if (require.main === module) {
  generateSharePages().then(result => console.log(`Generated share previews: ${result.entries} entries, ${result.languages} languages, ${result.pages} routes, ${result.images} JPEG images`))
    .catch(error => { console.error(error); process.exitCode = 1; });
}
