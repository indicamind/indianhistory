const fs = require('fs');
const os = require('os');
const path = require('path');
const sharp = require('sharp');
const { generateSharePages, firstImage, renderHtml } = require('./generate-share-pages');
const { IN_PROGRESS_LANGUAGES } = require('./translation-languages');

describe('Build-time social previews', () => {
  let root;
  let output;
  const template = '<!doctype html><html><head><title>India History</title><base href="/"></head><body><app-root></app-root><script src="main.js"></script></body></html>';

  beforeEach(async () => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'history-share-test-'));
    output = path.join(root, 'dist');
    fs.mkdirSync(path.join(root, 'public'), { recursive: true });
    fs.writeFileSync(path.join(root, 'public/favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#9a3412"/></svg>');
    fs.mkdirSync(path.join(output, 'assets/generated/stories'), { recursive: true });
    fs.mkdirSync(path.join(output, 'assets/media'), { recursive: true });
    fs.writeFileSync(path.join(output, 'index.html'), template);
    await sharp({ create: { width: 80, height: 160, channels: 3, background: '#334455' } }).png().toFile(path.join(output, 'assets/media/photo.png'));
    await sharp({ create: { width: 160, height: 80, channels: 3, background: '#557755' } }).webp().toFile(path.join(output, 'assets/media/override.webp'));
  });

  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  function content() {
    const base = { publishedAt: '2026-10-21', updatedAt: '2026-10-21', excerpt: 'History & evidence', html: '<img src="assets/media/photo.png" alt="Greek &amp; Aramaic">' };
    const articles = [
      { ...base, slug: 'one', title: 'A & "B" <C>' },
      { ...base, slug: 'two', title: 'Override', shareImage: '/assets/media/override.webp' },
      { ...base, slug: 'event', title: 'World history', period: 'world-history', html: '<p>No image</p>' },
      { ...base, slug: 'remote', title: 'External', shareImage: 'https://cdn.example.test/share.jpg' },
      { ...base, slug: 'unreleased', title: 'Unreleased', previewOnly: true },
    ];
    const blogs = [
      { ...base, slug: 'blog', title: 'A blog' },
      { ...base, slug: 'draft', title: 'Unapproved draft', draft: true },
    ];
    fs.writeFileSync(path.join(output, 'assets/generated/articles.json'), JSON.stringify(articles));
    for (const article of articles) fs.writeFileSync(path.join(output, 'assets/generated/stories', article.slug + '.json'), JSON.stringify(article));
    fs.writeFileSync(path.join(output, 'assets/generated/blogs.json'), JSON.stringify(blogs));
  }

  async function scriptureContent() {
    const generated = path.join(output, 'assets/generated');
    const writeJson = (file, value) => {
      const destination = path.join(generated, file);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.writeFileSync(destination, JSON.stringify(value));
    };
    const catalogue = [{
      slug: 'bhagavad-gita', name: 'Bhagavad Gita',
      shortDescription: 'Krishna and Arjuna on action & liberation.',
      shareImage: 'assets/media/images/bhagavad-gita-krishna-arjuna.jpg',
      imageAlt: 'Krishna teaching Arjuna on their chariot at Kurukshetra.',
      englishChapterTitles: ['Arjuna’s Despair', 'The Yoga of Knowledge'],
    }];
    const catalogueFile = path.join(root, 'src/app/data/scriptures.ts');
    fs.mkdirSync(path.dirname(catalogueFile), { recursive: true });
    fs.writeFileSync(catalogueFile, `export const scriptureBooks = ${JSON.stringify(catalogue)} as const;`);
    const imageFile = path.join(output, catalogue[0].shareImage);
    fs.mkdirSync(path.dirname(imageFile), { recursive: true });
    await sharp(path.join(output, 'assets/media/photo.png')).jpeg().toFile(imageFile);
    const book = {
      slug: 'bhagavad-gita', originalTitle: 'श्रीमद्भगवद्गीता',
      commentaryChapters: [1], englishCommentaryChapters: [1, 2],
      chapters: [
        { book: 'bhagavad-gita', number: 1, title: 'अर्जुनविषादयोगः', verseCount: 47 },
        { book: 'bhagavad-gita', number: 2, title: 'सांख्ययोगः', verseCount: 72 },
      ],
    };
    writeJson('articles.json', []);
    writeJson('blogs.json', []);
    writeJson('scriptures.json', [book]);
    writeJson('scripture-commentary/bhagavad-gita/1.json', { title: 'Gita 1: choice & duty', excerpt: 'Approved English chapter one.' });
    writeJson('scripture-commentary/bhagavad-gita/2.json', { title: 'English-only chapter two', excerpt: 'English commentary awaiting every translation.' });
    const editions = {
      hi: {
        'India History': 'भारत का इतिहास', 'Bhagavad Gita': 'भगवद्गीता',
        [catalogue[0].shortDescription]: 'कृष्ण और अर्जुन का कर्म तथा मुक्ति पर संवाद।',
        [catalogue[0].imageAlt]: 'कुरुक्षेत्र में रथ पर अर्जुन को उपदेश देते कृष्ण।',
        'Chapter {number}': 'अध्याय {number}',
        title: 'गीता १: निर्णय और कर्तव्य', excerpt: 'पहले अध्याय का स्वीकृत हिंदी परिचय।',
      },
      ar: {
        'India History': 'تاريخ الهند', 'Bhagavad Gita': 'بهاغافاد غيتا',
        [catalogue[0].shortDescription]: 'حوار كريشنا وأرجونا حول العمل والتحرر.',
        [catalogue[0].imageAlt]: 'كريشنا يعلّم أرجونا على عربتهما في كوروكشيترا.',
        'Chapter {number}': 'الفصل {number}',
        title: 'غيتا ١: الاختيار والواجب', excerpt: 'مقدمة عربية معتمدة للفصل الأول.',
      },
      he: {
        'India History': 'ההיסטוריה של הודו', 'Bhagavad Gita': 'בהגווד גיטה',
        [catalogue[0].shortDescription]: 'קרישנה וארג׳ונה על פעולה ושחרור.',
        [catalogue[0].imageAlt]: 'קרישנה מלמד את ארג׳ונה במרכבתם בקורוקשטרה.',
        'Chapter {number}': 'פרק {number}',
        title: 'גיטה 1: בחירה וחובה', excerpt: 'מבוא מאושר בעברית לפרק הראשון.',
      },
    };
    for (const [language, { title, excerpt, ...site }] of Object.entries(editions)) {
      writeJson(`${language}/site.json`, site);
      writeJson(`${language}/articles.json`, []);
      writeJson(`${language}/blogs.json`, []);
      writeJson(`${language}/search-index.json`, []);
      writeJson(`${language}/scripture-commentary/bhagavad-gita/1.json`, { title, excerpt });
    }
    return { book, catalogue: catalogue[0], editions, writeJson };
  }

  it('writes scripture book and chapter image previews into static heads and reuses one compatible JPEG', async () => {
    await scriptureContent();
    const result = await generateSharePages({ root, output, languages: ['en'], siteUrl: 'https://example.test/history/' });
    const routes = ['scriptures/bhagavad-gita', 'scriptures/bhagavad-gita/1', 'scriptures/bhagavad-gita/2'];
    const images = [];
    for (const route of routes) {
      const html = fs.readFileSync(path.join(output, route, 'index.html'), 'utf8');
      const head = html.split('</head>')[0];
      const image = head.match(/property="og:image" content="([^"]+)"/)[1];
      images.push(image);
      expect(image.startsWith('https://example.test/history/assets/share/')).toBeTruthy();
      expect(image.endsWith('.jpg')).toBeTruthy();
      expect(head).toContain(`rel="canonical" href="https://example.test/history/${route}"`);
      expect(head).toContain(`property="og:url" content="https://example.test/history/${route}"`);
      expect(head).toContain(`name="twitter:image" content="${image}"`);
      expect(head).toContain('name="twitter:card" content="summary_large_image"');
      expect(head).toContain('property="og:image:type" content="image/jpeg"');
      expect(head).toContain('property="og:image:width" content="1200"');
      expect(head).toContain('property="og:image:height" content="630"');
      expect(head).toContain('property="og:image:alt" content="Krishna teaching Arjuna on their chariot at Kurukshetra."');
      expect(html).toContain('<base href="/">');
      expect(html).toContain('<script src="main.js"></script>');
    }
    expect(new Set(images).size).toBe(1);
    const file = images[0].replace('https://example.test/history/', '');
    const metadata = await sharp(path.join(output, file)).metadata();
    expect(metadata.format).toBe('jpeg');
    expect(metadata.width).toBe(1200);
    expect(metadata.height).toBe(630);
    expect(result.images).toBe(2); // Site mark plus the shared scripture illustration.
    const book = fs.readFileSync(path.join(output, routes[0], 'index.html'), 'utf8');
    const chapter = fs.readFileSync(path.join(output, routes[1], 'index.html'), 'utf8');
    expect(book).toContain('property="og:title" content="Bhagavad Gita"');
    expect(book).toContain('property="og:description" content="Krishna and Arjuna on action &amp; liberation."');
    expect(chapter).toContain('property="og:title" content="Gita 1: choice &amp; duty"');
    expect(chapter).toContain('name="twitter:description" content="Approved English chapter one."');
  });

  it('localizes scripture book and chapter metadata, image alt, canonical URLs and alternates', async () => {
    const { catalogue, editions, writeJson } = await scriptureContent();
    writeJson('ko/site.json', { 'India History': '인도 역사' });
    const result = await generateSharePages({ root, output, siteUrl: 'https://example.test/' });
    expect(result.languages).toBe(1 + Object.keys(editions).length);
    const english = fs.readFileSync(path.join(output, 'scriptures/bhagavad-gita/index.html'), 'utf8');
    const sharedImage = english.match(/property="og:image" content="([^"]+)"/)[1];
    for (const [language, site] of Object.entries(editions)) {
      const bookRoute = `${language}/scriptures/bhagavad-gita`;
      const book = fs.readFileSync(path.join(output, bookRoute, 'index.html'), 'utf8');
      const chapter = fs.readFileSync(path.join(output, bookRoute, '1/index.html'), 'utf8');
      expect(book).toContain(`lang="${language}" dir="${['ar', 'he'].includes(language) ? 'rtl' : 'ltr'}"`);
      expect(chapter).toContain(`lang="${language}" dir="${['ar', 'he'].includes(language) ? 'rtl' : 'ltr'}"`);
      expect(book).toContain(`property="og:title" content="${site['Bhagavad Gita']}"`);
      expect(book).toContain(`property="og:description" content="${site[catalogue.shortDescription]}"`);
      expect(book).toContain(`rel="canonical" href="https://example.test/${bookRoute}"`);
      expect(chapter).toContain(`property="og:title" content="${site.title}"`);
      expect(chapter).toContain(`property="og:description" content="${site.excerpt}"`);
      expect(chapter).toContain(`property="og:url" content="https://example.test/${bookRoute}/1"`);
      expect(chapter).toContain(`rel="canonical" href="https://example.test/${bookRoute}/1"`);
      expect(chapter).toContain(`name="twitter:title" content="${site.title}"`);
      expect(chapter).toContain(`name="twitter:description" content="${site.excerpt}"`);
      for (const html of [book, chapter]) {
        expect(html).toContain(`property="og:locale" content="${{ ar: 'ar_AR', hi: 'hi_IN', he: 'he_IL' }[language]}"`);
        expect(html).toContain(`property="og:site_name" content="${site['India History']}"`);
        expect(html).toContain(`property="og:image" content="${sharedImage}"`);
        expect(html).toContain(`property="og:image:alt" content="${site[catalogue.imageAlt]}"`);
        expect(html).toContain(`name="twitter:image:alt" content="${site[catalogue.imageAlt]}"`);
        expect(html).not.toContain('hreflang="ko"');
      }
      expect(chapter).toContain('hreflang="en" href="https://example.test/scriptures/bhagavad-gita/1"');
      expect(chapter).toContain('hreflang="hi" href="https://example.test/hi/scriptures/bhagavad-gita/1"');
      expect(chapter).toContain('hreflang="ar" href="https://example.test/ar/scriptures/bhagavad-gita/1"');
      expect(chapter).toContain('hreflang="he" href="https://example.test/he/scriptures/bhagavad-gita/1"');
    }
    expect(fs.existsSync(path.join(output, 'ko/scriptures/bhagavad-gita/index.html'))).toBeFalsy();
  });

  it('keeps English-only commentary and draft or preview prose out of localized scripture previews', async () => {
    const { book, catalogue, editions, writeJson } = await scriptureContent();
    // A stray localized file must not bypass the all-translation chapter gate.
    writeJson('hi/scripture-commentary/bhagavad-gita/2.json', { title: 'Unreleased Hindi title', excerpt: 'Unreleased Hindi description' });
    await generateSharePages({ root, output, languages: ['en', 'hi'], siteUrl: 'https://example.test/' });
    const route = path.join(output, 'hi/scriptures/bhagavad-gita/2/index.html');
    const hindi = fs.readFileSync(route, 'utf8');
    expect(hindi).toContain('property="og:title" content="भगवद्गीता · अध्याय 2"');
    expect(hindi).toContain(`property="og:description" content="${editions.hi[catalogue.shortDescription]}"`);
    expect(hindi).not.toContain('English-only chapter two');
    expect(hindi).not.toContain('English commentary awaiting every translation.');
    expect(hindi).not.toContain('Unreleased Hindi');
    const english = fs.readFileSync(path.join(output, 'scriptures/bhagavad-gita/2/index.html'), 'utf8');
    expect(english).toContain('property="og:title" content="English-only chapter two"');

    writeJson('scriptures.json', [{ ...book, commentaryChapters: [1, 2] }]);
    writeJson('scripture-commentary/bhagavad-gita/2.json', { title: 'Private English draft', excerpt: 'Private English excerpt', draft: true });
    writeJson('hi/scripture-commentary/bhagavad-gita/2.json', { title: 'Private Hindi preview', excerpt: 'Private Hindi excerpt', preview: true });
    await generateSharePages({ root, output, languages: ['en', 'hi'], siteUrl: 'https://example.test/' });
    const gatedHindi = fs.readFileSync(route, 'utf8');
    const gatedEnglish = fs.readFileSync(path.join(output, 'scriptures/bhagavad-gita/2/index.html'), 'utf8');
    expect(gatedHindi).toContain('property="og:title" content="भगवद्गीता · अध्याय 2"');
    expect(gatedHindi).not.toContain('Private Hindi');
    expect(gatedEnglish).not.toContain('Private English');
    expect(gatedEnglish).toContain('property="og:description" content="Krishna and Arjuna on action &amp; liberation."');
    expect((gatedHindi.match(/property="og:title"/g) || []).length).toBe(1);
  });

  it('writes crawler-readable metadata, compatible images and canonical aliases without JavaScript', async () => {
    content();
    const result = await generateSharePages({ root, output, languages: ['en'], siteUrl: 'https://example.test/' });
    expect(result.entries).toBe(5);
    const one = fs.readFileSync(path.join(output, 'article/one/index.html'), 'utf8');
    const blog = fs.readFileSync(path.join(output, 'blogs/blog/index.html'), 'utf8');
    const override = fs.readFileSync(path.join(output, 'article/two/index.html'), 'utf8');
    const remote = fs.readFileSync(path.join(output, 'article/remote/index.html'), 'utf8');
    const head = one.split('</head>')[0];
    expect(head).toContain('property="og:type" content="article"');
    expect(head).toContain('property="og:title" content="A &amp; &quot;B&quot; &lt;C&gt;"');
    expect(head).toContain('name="description" content="History &amp; evidence"');
    expect(head).toContain('property="og:image:alt" content="Greek &amp; Aramaic"');
    expect(head).toContain('name="twitter:card" content="summary_large_image"');
    expect(head).toContain('property="article:published_time" content="2026-10-21T00:00:00.000Z"');
    expect(one).toContain('<base href="/">');
    expect(one).toContain('<script src="main.js"></script>');
    const image = html => html.match(/property="og:image" content="([^"]+)"/)[1];
    expect(image(one)).toBe(image(blog));
    expect(image(override)).not.toBe(image(one));
    expect(image(remote)).toBe('https://cdn.example.test/share.jpg');
    expect(remote).not.toContain('property="og:image:width"');
    for (const file of fs.readdirSync(path.join(output, 'assets/share'))) {
      const metadata = await sharp(path.join(output, 'assets/share', file)).metadata();
      expect(metadata.format).toBe('jpeg');
      expect(metadata.width).toBe(1200);
      expect(metadata.height).toBe(630);
    }
    const event = fs.readFileSync(path.join(output, 'article/event/index.html'), 'utf8');
    expect(event).toContain('rel="canonical" href="https://example.test/worldhistory/event"');
    expect(fs.readFileSync(path.join(output, 'post/one/index.html'), 'utf8')).toContain('rel="canonical" href="https://example.test/article/one"');
    expect(fs.existsSync(path.join(output, 'article/unreleased/index.html'))).toBeFalsy();
    expect(fs.existsSync(path.join(output, 'blogs/draft/index.html'))).toBeFalsy();
  });

  it('respects a deployment URL prefix and stays idempotent', async () => {
    content();
    await generateSharePages({ root, output, languages: ['en'], siteUrl: 'https://example.test/history/' });
    await generateSharePages({ root, output, languages: ['en'], siteUrl: 'https://example.test/history/' });
    const html = fs.readFileSync(path.join(output, 'article/one/index.html'), 'utf8');
    expect(html).toContain('rel="canonical" href="https://example.test/history/article/one"');
    expect(html).toContain('property="og:image" content="https://example.test/history/assets/share/');
    expect((html.match(/property="og:title"/g) || []).length).toBe(1);
  });

  it('excludes configured editions without complete generated assets from share pages and alternates', async () => {
    content();
    // The content build creates empty directories for pending editions.
    fs.mkdirSync(path.join(output, 'assets/generated/ko'), { recursive: true });
    const partial = path.join(output, 'assets/generated/vi');
    fs.mkdirSync(partial, { recursive: true });
    fs.writeFileSync(path.join(partial, 'site.json'), JSON.stringify({ 'India History': 'Lịch sử Ấn Độ' }));
    const result = await generateSharePages({ root, output, siteUrl: 'https://example.test/' });
    expect(result.languages).toBe(1);
    const html = fs.readFileSync(path.join(output, 'article/one/index.html'), 'utf8');
    expect(html).not.toContain('hreflang="ko"');
    expect(html).not.toContain('hreflang="vi"');
    expect(fs.existsSync(path.join(output, 'ko/article/one/index.html'))).toBeFalsy();
    expect(fs.existsSync(path.join(output, 'vi/article/one/index.html'))).toBeFalsy();
  });

  it('extracts alt text without losing apostrophes and decodes entities', () => {
    expect(firstImage('<img data-src="wrong.jpg" src="assets/a.jpg" alt="Ashoka\'s &quot;words&quot; &#x26; stone">')).toEqual({ src: 'assets/a.jpg', alt: 'Ashoka\'s "words" & stone' });
  });

  it('generates translated metadata and canonical URLs while sharing the same JPEG assets', async () => {
    content();
    for (const [language, title, description, alt] of [
      ['hi', 'अशोक के अभिलेख', 'अशोक का संदेश', 'कंधार का अभिलेख'],
      ['ar', 'نقوش أشوكا', 'رسالة أشوكا', 'نقش قندهار'],
    ]) {
      const base = path.join(output, 'assets/generated');
      const dir = path.join(base, language);
      fs.mkdirSync(path.join(dir, 'stories'), { recursive: true });
      const articles = JSON.parse(fs.readFileSync(path.join(base, 'articles.json'))).map(entry => ({ ...entry, title, excerpt: description, html: `<img src="assets/media/photo.png" alt="${alt}">` }));
      fs.writeFileSync(path.join(dir, 'articles.json'), JSON.stringify(articles));
      for (const entry of articles) fs.writeFileSync(path.join(dir, 'stories', entry.slug + '.json'), JSON.stringify(entry));
      const blogs = JSON.parse(fs.readFileSync(path.join(base, 'blogs.json'))).map(entry => ({ ...entry, title, excerpt: description, html: `<img src="assets/media/photo.png" alt="${alt}">` }));
      fs.writeFileSync(path.join(dir, 'blogs.json'), JSON.stringify(blogs));
      fs.writeFileSync(path.join(dir, 'site.json'), JSON.stringify({ 'India History': title }));
    }
    const result = await generateSharePages({ root, output, languages: ['en', 'hi', 'ar'], siteUrl: 'https://example.test/' });
    expect(result.languages).toBe(3);
    expect(result.images).toBe(3);
    const hindi = fs.readFileSync(path.join(output, 'hi/article/one/index.html'), 'utf8');
    const arabic = fs.readFileSync(path.join(output, 'ar/blogs/blog/index.html'), 'utf8');
    expect(hindi).toContain('property="og:title" content="अशोक के अभिलेख"');
    expect(hindi).toContain('property="og:description" content="अशोक का संदेश"');
    expect(hindi).toContain('property="og:image:alt" content="कंधार का अभिलेख"');
    expect(hindi).toContain('property="og:locale" content="hi_IN"');
    expect(hindi).toContain('rel="canonical" href="https://example.test/hi/article/one"');
    expect(hindi).toContain('hreflang="ar" href="https://example.test/ar/article/one"');
    expect(arabic).toContain('lang="ar" dir="rtl"');
    expect(arabic).toContain('property="og:title" content="نقوش أشوكا"');
    expect(arabic).toContain('property="og:url" content="https://example.test/ar/blogs/blog"');
    const image = html => html.match(/property="og:image" content="([^"]+)"/)[1];
    expect(image(hindi)).toBe(image(arabic));
  });

  it('escapes metadata so text cannot inject HTML into the head', () => {
    const html = renderHtml(template, {
      title: '</title><script>bad()</script>', description: '" onload="bad()',
      url: 'https://example.test/article/one', type: 'article',
      image: { url: 'https://example.test/image.jpg', alt: '<danger>' },
    });
    expect(html).not.toContain('<script>bad()</script>');
    expect(html).toContain('&lt;/title&gt;&lt;script&gt;bad()&lt;/script&gt;');
    expect(html).toContain('content="&quot; onload=&quot;bad()"');
  });

  it('publishes English-only articles and blogs without advertising missing localized versions', async () => {
    const generated = path.join(output, 'assets/generated');
    fs.mkdirSync(path.join(generated, 'hi'));
    const write = (file, value) => fs.writeFileSync(path.join(generated, file + '.json'), JSON.stringify(value));
    const entry = { slug: 'english', title: 'English', excerpt: 'Reading', html: '<p>Text</p>', englishOnly: true };
    write('stories/english', entry);
    write('articles', [entry]);
    write('blogs', [entry]);
    write('hi/articles', []);
    write('hi/blogs', []);
    write('hi/site', {});
    await generateSharePages({ root, output, languages: ['en', 'hi'], siteUrl: 'https://example.test/' });
    for (const route of ['article/english/index.html', 'blogs/english/index.html']) {
      expect(fs.readFileSync(path.join(output, route), 'utf8')).not.toContain('hreflang="hi"');
      expect(fs.existsSync(path.join(output, 'hi', route))).toBe(false);
    }
  });

  it('requires complete Sanskrit pages unless the edition is explicitly in progress', async () => {
    content();
    const base = path.join(output, 'assets/generated');
    const dir = path.join(base, 'sa');
    fs.mkdirSync(path.join(dir, 'stories'), { recursive: true });
    const articles = JSON.parse(fs.readFileSync(path.join(base, 'articles.json')))
      .map(entry => entry.slug === 'one'
        ? { ...entry, title: 'प्रमुखस्तम्भलेखः' }
        : { ...entry, previewOnly: true });
    fs.writeFileSync(path.join(dir, 'articles.json'), JSON.stringify(articles));
    for (const entry of articles) fs.writeFileSync(path.join(dir, 'stories', entry.slug + '.json'), JSON.stringify(entry));
    const blogs = JSON.parse(fs.readFileSync(path.join(base, 'blogs.json')))
      .map(entry => ({ ...entry, previewOnly: true }));
    fs.writeFileSync(path.join(dir, 'blogs.json'), JSON.stringify(blogs));
    fs.writeFileSync(path.join(dir, 'site.json'), JSON.stringify({ 'India History': 'भारतेतिहासः' }));
    let error;
    try {
      await generateSharePages({ root, output, languages: ['en', 'sa'], siteUrl: 'https://example.test/' });
    } catch (caught) {
      error = caught;
    }
    expect(error?.message).toContain('Missing sa share translation: two');
    IN_PROGRESS_LANGUAGES.add('sa');
    try {
      await generateSharePages({ root, output, languages: ['en', 'sa'], siteUrl: 'https://example.test/' });
    } finally {
      IN_PROGRESS_LANGUAGES.delete('sa');
    }
    const sanskrit = fs.readFileSync(path.join(output, 'sa/article/one/index.html'), 'utf8');
    expect(sanskrit).toContain('lang="sa" dir="ltr"');
    expect(sanskrit).toContain('property="og:locale" content="sa_IN"');
    expect(sanskrit).toContain('property="og:title" content="प्रमुखस्तम्भलेखः"');
    expect(fs.readFileSync(path.join(output, 'article/one/index.html'), 'utf8')).toContain('hreflang="sa"');
    expect(fs.readFileSync(path.join(output, 'article/two/index.html'), 'utf8')).not.toContain('hreflang="sa"');
    expect(fs.readFileSync(path.join(output, 'blogs/blog/index.html'), 'utf8')).not.toContain('hreflang="sa"');
    expect(fs.existsSync(path.join(output, 'sa/article/two/index.html'))).toBeFalsy();
    expect(fs.existsSync(path.join(output, 'sa/blogs/blog/index.html'))).toBeFalsy();
  });

  it('generates homepage SEO metadata, escaped JSON-LD, hub pages, and valid sitemap index', async () => {
    content();
    const result = await generateSharePages({ root, output, languages: ['en'], siteUrl: 'https://example.test/' });
    expect(result.sitemaps).toBeGreaterThanOrEqual(1);
    const home = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
    expect(home).toContain('name="robots" content="index, follow"');
    expect(home).toContain('Explore Indian history from deep geological time');
    expect(home).toContain('type="application/ld+json" id="seo-jsonld"');
    expect(home).toContain('"@type":"WebSite"');
    expect(home).toContain('"@type":"SearchAction"');

    const article = fs.readFileSync(path.join(output, 'article/one/index.html'), 'utf8');
    expect(article).toContain('"@type":"Article"');
    expect(article).toContain('"@type":"BreadcrumbList"');
    expect(article).not.toContain('<C>');
    expect((article.match(/name="description"/g) || []).length).toBe(1);
    expect((article.match(/name="robots"/g) || []).length).toBe(1);
    expect((article.match(/rel="canonical"/g) || []).length).toBe(1);

    const sitemapIndex = fs.readFileSync(path.join(output, 'sitemap.xml'), 'utf8');
    expect(sitemapIndex).toContain('<sitemapindex');
    expect(sitemapIndex).toContain('https://example.test/sitemap-main.xml');

    const mainSitemap = fs.readFileSync(path.join(output, 'sitemap-main.xml'), 'utf8');
    expect(mainSitemap).toContain('<loc>https://example.test/</loc>');
    expect(mainSitemap).toContain('<loc>https://example.test/article/one</loc>');
    expect(mainSitemap).toContain('<loc>https://example.test/blogs</loc>');
    expect(mainSitemap).not.toContain('unreleased');
    expect(mainSitemap).not.toContain('blogs/draft');
  });
});
