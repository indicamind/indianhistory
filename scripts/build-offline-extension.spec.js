const fs = require('fs');
const path = require('path');
const assert = require('assert');
const vm = require('vm');
const { auditPackage } = require('./build-offline-extension');

describe('Offline extension integrity', () => {
  const repo = path.resolve(__dirname, '..');
  let root;
  const write = (name, value) => {
    const file = path.join(root, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, typeof value === 'string' ? value : JSON.stringify(value));
  };
  beforeEach(() => {
    fs.mkdirSync(path.join(repo, '.codex-tmp'), { recursive: true });
    root = fs.mkdtempSync(path.join(repo, '.codex-tmp/offline-package-test-'));
    fs.copyFileSync(path.join(repo, 'chrome-extension/manifest.json'), path.join(root, 'manifest.json'));
    write('newtab.html', '<script src="main.js" type="module"></script>');
    write('main.js', 'const bundled = true;');
    write('background.js', '');
    write('assets/generated/articles.json', [{ slug: 'one' }]);
    write('assets/generated/stories/one.json', { html: '<p>A source: <a href="https://example.com/source">reference</a></p><img src="assets/media/image.jpg">' });
    write('assets/generated/blogs.json', []);
    write('assets/generated/search-index.json', [{ slug: 'one' }]);
    write('assets/media/image.jpg', 'fixture');
  });
  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  it('retains reference metadata while requiring bundled reading and image assets', () => {
    const result = auditPackage(root);
    expect(result.editions).toEqual([{ language: 'en', articles: 1, blogs: 0, search: 1 }]);
    expect(result.images).toBe(1);
    fs.rmSync(path.join(root, 'assets/media/image.jpg'));
    assert.throws(() => auditPackage(root), /Missing bundled image/);
  });
  it('rejects missing story and search files rather than packaging an incomplete reader', () => {
    fs.rmSync(path.join(root, 'assets/generated/stories/one.json'));
    assert.throws(() => auditPackage(root), /incomplete story/);
    write('assets/generated/stories/one.json', { html: '<p>One</p>' });
    write('assets/generated/search-index.json', []);
    assert.throws(() => auditPackage(root), /incomplete search/);
  });
  it('requires every chapter advertised by the bundled scripture catalogue', () => {
    write('assets/generated/scriptures.json', [{ slug: 'one', chapters: [{ number: 1, verseCount: 2 }] }]);
    assert.throws(() => auditPackage(root), /Missing bundled chapter/);
    write('assets/generated/scriptures/one/1.json', { verses: [{}] });
    assert.throws(() => auditPackage(root), /Incomplete chapter/);
    write('assets/generated/scriptures/one/1.json', { verses: [{}, {}] });
    const result = auditPackage(root);
    expect(result.scriptures).toBe(1);
    expect(result.chapters).toBe(1);
  });
  it('rejects remote images, SDKs, remote styles, and private drafts', () => {
    write('assets/generated/stories/one.json', { html: '<img src="https://example.com/image.jpg">' });
    assert.throws(() => auditPackage(root), /Remote content resource/);
    write('assets/generated/stories/one.json', { imageUrl: 'https://example.com/image.jpg' });
    assert.throws(() => auditPackage(root), /Remote image metadata/);
    write('assets/generated/stories/one.json', {});
    write('main.js', 'const sdk = "@firebase/app";');
    assert.throws(() => auditPackage(root), /Remote client/);
    write('main.js', '');
    write('styles.css', '@import "https://example.com/font.css";');
    assert.throws(() => auditPackage(root), /Remote stylesheet/);
    write('styles.css', '');
    write('assets/generated/learn-sanskrit-drafts.json', {});
    assert.throws(() => auditPackage(root), /Draft assets/);
  });
  it('rejects a remote entry point or an iframe-based reader', () => {
    write('newtab.html', '<script src="//example.com/app.js"></script>');
    assert.throws(() => auditPackage(root), /Remote entry-point/);
    write('newtab.html', '<iframe src="local.html"></iframe>');
    assert.throws(() => auditPackage(root), /bundled app content/);
  });
  it('opens the reader only in response to the toolbar event and does not override new tabs', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(repo, 'chrome-extension/manifest.json')));
    expect(manifest.chrome_url_overrides).toBeUndefined();
    let onClick;
    const opened = [];
    vm.runInNewContext(fs.readFileSync(path.join(repo, 'chrome-extension/background.js'), 'utf8'), {
      chrome: { action: { onClicked: { addListener: callback => { onClick = callback; } } },
        tabs: { create: options => opened.push(options.url) }, runtime: { getURL: name => `chrome-extension://fixture/${name}` } },
    });
    expect(opened).toEqual([]);
    assert(onClick);
    onClick();
    expect(opened).toEqual(['chrome-extension://fixture/newtab.html']);
  });
});
