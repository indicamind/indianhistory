const fs = require('node:fs');
const path = require('node:path');

function countPublished(entries) {
  return new Set(entries.filter(entry => !entry.previewOnly && !entry.draft)
    .map(entry => entry.slug)).size;
}

// Read only the indexes that passed the publication gates for this language.
// Drafts and English fallbacks do not represent additional editions.
function publicationCounts(output, languages) {
  const read = (directory, name) =>
    JSON.parse(fs.readFileSync(path.join(directory, name + '.json'), 'utf8'));
  const scriptures = read(output, 'scriptures');
  const reviews = Object.keys(read(output, 'book-reviews')).length;
  return Object.fromEntries(languages.map(language => {
    const english = language === 'en';
    const directory = english ? output : path.join(output, language);
    const lessonsFile = path.join(directory, 'learn-sanskrit.json');
    const course = fs.existsSync(lessonsFile) && read(directory, 'learn-sanskrit');
    const lessons = course && !course.draft ? course.modules.flatMap(m => m.lessons) : [];
    // A title can have both the original and commentary in one language.
    // Localized commentary is released for all supported languages together.
    const titles = scriptures.filter(book => book.sourceLanguage === language ||
      (english ? book.englishCommentaryChapters : book.commentaryChapters).length > 0);
    const counts = {
      articles: countPublished(read(directory, 'articles')),
      blogs: countPublished(read(directory, 'blogs')),
      scriptures: countPublished(titles),
      reviews: english ? reviews : 0,
      lessons: new Set(lessons.filter(l => !l.pending).map(l => l.id)).size,
    };
    return [language, { ...counts, total: Object.values(counts).reduce((sum, n) => sum + n, 0) }];
  }));
}

module.exports = { publicationCounts };
