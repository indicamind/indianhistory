const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { marked } = require('marked');
const { articleBookInsertionOffsets } = require('./article-book-placement');
const { validateSnapshot } = require('./fetch-view-counts');

marked.setOptions({ gfm: true });

function relativeMediaUrls(html) {
  return html.replace(/\b(src|href)="\/assets\/media\//g, '$1="assets/media/');
}

function slugify(value) {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function baseReviewSlug(title) {
  const mapped = String(title || '')
    .replace(/वीरांगना/g, 'veerangana')
    .replace(/रानी/g, 'rani')
    .replace(/दुर्गावती/g, 'durgavati')
    .replace(/अमर चित्र कथा/g, 'amar-chitra-katha');
  return slugify(mapped);
}

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(value));
}

function writeBookReviews(root, output) {
  const dir = path.join(root, 'content', 'books', 'reviews');
  const outDir = path.join(output, 'book-reviews');
  const snapshotPath = path.join(root, 'content', 'data', 'page-views.json');
  const viewCounts = fs.existsSync(snapshotPath)
    ? validateSnapshot(JSON.parse(fs.readFileSync(snapshotPath, 'utf8'))).counts
    : {};
  fs.rmSync(outDir, { recursive: true, force: true });
  const index = {};

  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
    const parsed = files.map((file) => {
      const { data, content } = matter.read(path.join(dir, file));
      const isbn10 = String(data.isbn10 || path.basename(file, '.md')).trim();
      if (!/^[A-Za-z0-9]+$/.test(isbn10)) {
        throw new Error(`Invalid book review ISBN/ASIN: ${isbn10}`);
      }
      const title = String(data.title || '').trim();
      const author = String(data.author || '').trim();
      const explicitSlug = data.slug ? slugify(data.slug) : '';
      const baseSlug = explicitSlug || baseReviewSlug(title) || isbn10.toLowerCase();
      return { data, content, isbn10, title, author, explicitSlug, baseSlug };
    });

    const baseCounts = new Map();
    for (const entry of parsed) {
      baseCounts.set(entry.baseSlug, (baseCounts.get(entry.baseSlug) || 0) + 1);
    }
    const usedSlugs = new Set();

    for (const entry of parsed) {
      const { data, content, isbn10, title, author, explicitSlug, baseSlug } = entry;
      let slug = explicitSlug || ((baseCounts.get(baseSlug) || 0) > 1 && slugify(author) ? `${baseSlug}-${slugify(author)}` : baseSlug);
      if (usedSlugs.has(slug)) slug = `${slug}-${isbn10.toLowerCase()}`;
      usedSlugs.add(slug);

      const html = relativeMediaUrls(marked.parse(content.trim()));
      const plain = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const wordCount = plain ? plain.split(' ').length : 0;
      const readingMinutes = Number(data.readingMinutes) || Math.max(1, Math.round(wordCount / 200));
      const summary = String(data.summary || '').trim();
      const viewCount = viewCounts[slug] ?? 0;
      const bookInsertionOffsets = articleBookInsertionOffsets(html);
      index[isbn10] = { isbn10, slug, title, author, readingMinutes, wordCount, summary, viewCount };
      writeJson(path.join(outDir, `${slug}.json`), {
        isbn10,
        slug,
        title,
        author,
        readingMinutes,
        wordCount,
        summary,
        viewCount,
        html,
        bookInsertionOffsets,
      });
    }
  }

  writeJson(path.join(output, 'book-reviews.json'), index);
  console.log(`Built ${Object.keys(index).length} book review(s) → ${path.relative(root, output)}/`);
}

module.exports = { writeBookReviews };
