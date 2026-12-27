const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { publicationCounts } = require('./publication-counts');

describe('Published totals by language', () => {
  it('counts distinct published works without adding other languages, chapters or previews', () => {
    const tmp = path.join(__dirname, '..', '.codex-tmp');
    fs.mkdirSync(tmp, { recursive: true });
    const root = fs.mkdtempSync(path.join(tmp, 'counts-'));
    const write = (name, value) => fs.writeFileSync(path.join(root, name + '.json'), JSON.stringify(value));
    try {
      write('scriptures', [
        { slug: 'shared', sourceLanguage: 'sa', englishCommentaryChapters: [1, 2], commentaryChapters: [1, 2] },
        { slug: 'original', sourceLanguage: 'sa', englishCommentaryChapters: [], commentaryChapters: [] },
        { slug: 'awadhi', sourceLanguage: 'awa', englishCommentaryChapters: [1], commentaryChapters: [] },
      ]);
      write('book-reviews', { isbn: { slug: 'review' } });
      for (const dir of ['', 'hi/', 'sa/']) {
        fs.mkdirSync(path.join(root, dir), { recursive: true });
        write(dir + 'articles', [{ slug: 'a' }, { slug: 'a' }, { slug: 'b', previewOnly: !!dir }]);
        write(dir + 'blogs', [{ slug: 'new', draft: true }, { slug: 'post', previewOnly: dir === 'hi/' }]);
        write(dir + 'learn-sanskrit', dir ? null : { modules: [{ lessons: [
          { id: 'one' }, { id: 'two', pending: true }, { id: 'one' },
        ] }] });
      }
      assert.deepEqual(publicationCounts(root, ['en', 'hi', 'sa']), {
        en: { articles: 2, blogs: 1, scriptures: 2, reviews: 1, lessons: 1, total: 7 },
        hi: { articles: 1, blogs: 0, scriptures: 1, reviews: 0, lessons: 0, total: 2 },
        sa: { articles: 1, blogs: 1, scriptures: 2, reviews: 0, lessons: 0, total: 4 },
      });
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });
});
