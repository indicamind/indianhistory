const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { execFileSync } = require('child_process');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const BUILD = path.join(ROOT, 'chrome-extension/.build');
const OUTPUT = path.join(ROOT, 'chrome-extension/dist/india-history-new-tab');

function files(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? files(file) : [file];
  });
}

function auditPackage(directory) {
  const manifest = JSON.parse(fs.readFileSync(path.join(directory, 'manifest.json'), 'utf8'));
  assert(!manifest.chrome_url_overrides, 'The reader must preserve the normal new-tab page');
  assert(!manifest.host_permissions?.length, 'Offline reader must not request remote hosts');
  assert(manifest.action && manifest.background?.service_worker, 'Toolbar entry point missing');
  const packaged = files(directory);
  assert(!packaged.some(file => /(?:^|[/-])draft(?:s)?(?:[/.\-]|$)/i.test(path.relative(directory, file))), 'Draft assets in offline package');
  const entry = fs.readFileSync(path.join(directory, 'newtab.html'), 'utf8');
  assert(!/<(?:script|link|iframe)\b[^>]*(?:src|href)=["'](?:https?:)?\/\//i.test(entry), 'Remote entry-point resource');
  assert(!/<iframe\b/i.test(entry), 'The reader must use bundled app content');
  for (const file of packaged.filter(file => /\.(?:js|css)$/.test(file))) {
    const source = fs.readFileSync(file, 'utf8');
    assert(!/googlesyndication|fonts\.googleapis|firebaseapp\.com|initializeAppCheck|httpsCallable|@firebase\//.test(source), `Remote client in ${path.basename(file)}`);
    if (file.endsWith('.css')) assert(!/(?:url\(\s*["']?|@import\s*["'])(?:https?:)?\/\//i.test(source), 'Remote stylesheet resource');
  }
  // Check resource paths in every released content asset, including HTML strings.
  const resources = new Set();
  const inspect = value => {
    if (typeof value === 'string') {
      for (const match of value.matchAll(/(?:\/?assets\/(?:media|images)\/[\w./%+-]+\.(?:png|jpe?g|webp|gif|svg|avif))/gi)) resources.add(match[0]);
      assert(!/<(?:img|source|iframe|script)\b[^>]*(?:src|srcset)=["'](?:https?:)?\/\//i.test(value), 'Remote content resource in offline asset');
    } else if (Array.isArray(value)) value.forEach(inspect);
    else if (value && typeof value === 'object') for (const [key, item] of Object.entries(value)) {
      if (/^(?:src|srcset|imageUrl|coverUrl)$/i.test(key) && typeof item === 'string') assert(!/^(?:https?:)?\/\//i.test(item), 'Remote image metadata in offline asset');
      inspect(item);
    }
  };
  for (const file of packaged.filter(file => file.endsWith('.json') && file.includes(`${path.sep}generated${path.sep}`))) inspect(JSON.parse(fs.readFileSync(file, 'utf8')));
  for (const file of packaged.filter(file => /\.(?:js|css)$/.test(file))) inspect(fs.readFileSync(file, 'utf8'));
  for (const resource of resources) assert(fs.existsSync(path.join(directory, decodeURIComponent(resource.replace(/^\//, '')))), `Missing bundled image: ${resource}`);
  const assets = path.join(directory, 'assets/generated');
  const languages = ['en', ...fs.readdirSync(assets).filter(name => /^[a-z]{2,3}$/.test(name) && fs.existsSync(path.join(assets, name, 'site.json')))];
  const inventory = languages.map(language => {
    const base = language === 'en' ? assets : path.join(assets, language);
    const articles = JSON.parse(fs.readFileSync(path.join(base, 'articles.json'), 'utf8'));
    const blogs = JSON.parse(fs.readFileSync(path.join(base, 'blogs.json'), 'utf8'));
    const search = JSON.parse(fs.readFileSync(path.join(base, 'search-index.json'), 'utf8'));
    assert(articles.every(article => fs.existsSync(path.join(base, 'stories', article.slug + '.json'))), `${language}: incomplete story files`);
    assert(articles.every(article => search.some(entry => entry.slug === article.slug)), `${language}: incomplete search index`);
    return { language, articles: articles.length, blogs: blogs.length, search: search.length };
  });
  const scripturesFile = path.join(assets, 'scriptures.json');
  let scriptureCount = 0, chapterCount = 0;
  if (fs.existsSync(scripturesFile)) for (const book of JSON.parse(fs.readFileSync(scripturesFile, 'utf8'))) {
    scriptureCount++;
    for (const chapter of book.chapters) {
      const file = path.join(assets, 'scriptures', book.slug, chapter.number + '.json');
      assert(fs.existsSync(file), `Missing bundled chapter: ${book.slug}/${chapter.number}`);
      assert.equal(JSON.parse(fs.readFileSync(file, 'utf8')).verses.length, chapter.verseCount, `Incomplete chapter: ${book.slug}/${chapter.number}`);
      chapterCount++;
    }
  }
  return { editions: inventory, scriptures: scriptureCount, chapters: chapterCount, images: resources.size, files: packaged.length };
}

async function buildOfflineExtension() {
  fs.mkdirSync(BUILD, { recursive: true });
  // Generate published content independently of unfinished private review inputs.
  execFileSync(process.execPath, [path.join(__dirname, 'build-content.js'), '--published-only', '--output=chrome-extension/.build/generated'], { cwd: ROOT, stdio: 'inherit' });
  execFileSync(process.execPath, [path.join(ROOT, 'node_modules/@angular/cli/bin/ng.js'), 'build', '--configuration', 'offline'], { cwd: ROOT, stdio: 'inherit' });
  fs.rmSync(OUTPUT, { recursive: true, force: true });
  fs.cpSync(path.join(BUILD, 'app/browser'), OUTPUT, { recursive: true });
  // Defense in depth: the Angular asset selection excludes these as well.
  for (const file of files(OUTPUT)) if (/draft/i.test(path.relative(OUTPUT, file))) fs.rmSync(file);
  for (const name of ['manifest.json', 'background.js']) fs.copyFileSync(path.join(ROOT, 'chrome-extension', name), path.join(OUTPUT, name));
  fs.mkdirSync(path.join(OUTPUT, 'icons'), { recursive: true });
  for (const size of [16, 32, 48, 128]) await sharp(path.join(ROOT, 'public/favicon.svg')).resize(size, size).png().toFile(path.join(OUTPUT, 'icons', `${size}.png`));
  const inventory = auditPackage(OUTPUT);
  fs.writeFileSync(path.join(OUTPUT, 'offline-inventory.json'), JSON.stringify(inventory, null, 2) + '\n');
  const zip = path.join(path.dirname(OUTPUT), 'india-history-new-tab.zip');
  fs.rmSync(zip, { force: true });
  execFileSync('zip', ['-q', '-r', zip, path.basename(OUTPUT)], { cwd: path.dirname(OUTPUT), stdio: 'inherit' });
  console.log(`Packaged offline reader: ${inventory.editions.length} editions, ${inventory.images} referenced images → ${zip}`);
}

if (require.main === module) buildOfflineExtension().catch(error => { console.error(error); process.exitCode = 1; });
module.exports = { auditPackage, buildOfflineExtension };
