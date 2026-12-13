const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { marked } = require('marked');
const { articleBookInsertionOffsets } = require('./article-book-placement');

marked.setOptions({ gfm: true });

function relativeMediaUrls(html) {
  return html.replace(/\b(src|href)="\/assets\/media\//g, '$1="assets/media/');
}

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(value));
}

function writeBookReviews(root, output) {
  const dir = path.join(root, 'content', 'books', 'reviews');
  const outDir = path.join(output, 'book-reviews');
  fs.rmSync(outDir, { recursive: true, force: true });
  const index = {};

  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
    for (const file of files) {
      const { data, content } = matter.read(path.join(dir, file));
      const isbn10 = String(data.isbn10 || path.basename(file, '.md')).trim();
      if (!/^[A-Za-z0-9]+$/.test(isbn10)) {
        throw new Error(`Invalid book review ISBN/ASIN: ${isbn10}`);
      }
      const html = relativeMediaUrls(marked.parse(content.trim()));
      const plain = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const wordCount = plain ? plain.split(' ').length : 0;
      const readingMinutes = Number(data.readingMinutes) || Math.max(1, Math.round(wordCount / 200));
      const summary = String(data.summary || '').trim();
      const title = String(data.title || '').trim();
      const author = String(data.author || '').trim();
      const bookInsertionOffsets = articleBookInsertionOffsets(html);
      index[isbn10] = { isbn10, title, author, readingMinutes, wordCount, summary };
      writeJson(path.join(outDir, `${isbn10}.json`), {
        isbn10,
        title,
        author,
        readingMinutes,
        wordCount,
        summary,
        html,
        bookInsertionOffsets,
      });
    }
  }

  writeJson(path.join(output, 'book-reviews.json'), index);
  console.log(`Built ${Object.keys(index).length} book review(s) → ${path.relative(root, output)}/`);
}

module.exports = { writeBookReviews };
