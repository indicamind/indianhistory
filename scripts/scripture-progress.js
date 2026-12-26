// Count reader entries, including headings, prose and source fragments.
// A draft extending a published excerpt counts only once for shared verses.
const fs = require('node:fs');
const path = require('node:path');
const {readBooks, manuscripts, compileCommentary} = require('./build-scriptures');
const {writtenForms, compileGlosses} = require('../scripture-reminders/library.cjs');

function progress(root) {
  const sources = [false, true].map(draft => new Map(manuscripts(root, draft).map(doc =>
    [doc.data.scriptureChapterFor + '/' + doc.data.chapter, doc])));
  return readBooks(root).map(book => {
    const file = path.join(root, 'scripture-reminders/glosses', book.slug + '.json');
    const glossary = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
    const row = {book:book.slug, total:0, published:0, draftOnly:0, unwritten:0,
      glossed:0, needsGlosses:0, noForms:0, nextEnglish:'', nextGlosses:''};
    for (const chapter of book.chapters) {
      const [published, draft] = sources.map((docs, i) => {
        const doc = docs.get(book.slug + '/' + chapter.number);
        return doc ? compileCommentary(doc, chapter, {draft:i === 1}).verses.length : 0;
      });
      const through = Math.max(published, draft);
      row.total += chapter.verses.length;
      row.published += published;
      row.draftOnly += through - published;
      row.unwritten += chapter.verses.length - through;
      if (!row.nextEnglish && through < chapter.verses.length) {
        row.nextEnglish = chapter.verses[through].id;
      }
      for (const verse of chapter.verses) {
        if (Object.hasOwn(glossary, verse.id)) {
          compileGlosses(verse, glossary[verse.id]);
          delete glossary[verse.id];
          row.glossed++;
        } else if (writtenForms(verse.sanskrit).length) {
          row.needsGlosses++;
          if (!row.nextGlosses) row.nextGlosses = verse.id;
        } else {
          row.noForms++;
        }
      }
    }
    if (Object.keys(glossary).length) throw Error('Unmatched verse IDs in '+file);
    return row;
  });
}

if (require.main === module) {
  const rows = progress(path.resolve(__dirname, '..'));
  const totals = {book:'TOTAL'};
  for (const key of Object.keys(rows[0])) {
    if (typeof rows[0][key] === 'number') totals[key] = rows.reduce((n, row) => n + row[key], 0);
  }
  console.log(Object.keys(rows[0]).join('\t'));
  for (const row of [...rows, totals]) console.log(Object.values(row).join('\t'));
}

module.exports = {progress};
