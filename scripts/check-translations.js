const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const matter = require('gray-matter');
const { marked } = require('marked');
const compiler = require('@angular/compiler');
const ts = require('typescript');
const { sections: biographySections } = require('./build-personality-profiles');
const { readSources, readTranslation, translationProblems, matchesBaseline } = require('./personality-life-translations');
const scriptures = require('./build-scriptures');
const sanskrit = require('./build-learn-sanskrit');

const ROOT = path.join(__dirname, '..');
const { LANGUAGES, IN_PROGRESS_LANGUAGES = new Set() } = require('./translation-languages');
const SOURCE_FILES = ['src/app/data/periods.ts', 'src/app/data/scriptures.ts', 'src/app/data/vedas.ts'];
const VISIBLE_FIELDS = new Set(['name', 'range', 'shortDescription', 'description', 'date', 'title', 'summary']);
const DYNAMIC_COPY = [
  'Total', 'Book reviews', 'Sanskrit lessons',
  'Learn Sanskrit', 'Lesson navigation', 'Lesson {number}', 'Your practice notes',
  'Notes and study progress are saved on this device.', 'Hide answers', 'Show answers',
  'Studied', 'Mark as studied', '{count} lessons studied', 'Continue learning',
  'Study progress records practice, not demonstrated mastery. Complete the assessments before advancing.',
  'Search lessons', 'In preparation', 'No matching lessons.',
  'This browser could not save your study progress or notes.',
  'Scriptures', 'Indian Scriptures', 'Read the texts', 'Scripture',
  'Krishna teaching Arjuna on their chariot at Kurukshetra.', 'AI-generated illustration · OpenAI',
  'Scriptures, philosophy and other Indian classics, read on this website.',
  'Sanskrit', '{count} chapters', 'Start reading', 'Chapters', 'Chapter {number}', '{count} verses',
  'Read each verse in Devanagari and Roman transliteration, with meaning and explanation as they become available.',
  'Chapter', 'Verse', 'Chapter navigation', 'Meanings and explanations are being prepared.',
  'Previous verse', 'Next verse', 'Verse {number} of {count}', 'Swipe left or right to change verse',
  'Search this scripture', 'Words, names or verse number', 'No matching verses in this chapter.',
  'Scripture search could not be loaded. Please try again.',
  'Roman transliteration (IAST)', 'Meaning', 'Explanation', 'Previous chapter', 'Next chapter',
  'Loading text…', 'The text could not be loaded. Please try again.', 'Text not found', 'Sanskrit text', 'Text edition',
  'This edition includes Arjuna’s opening question in Chapter 13 (701 numbered verses).',
  'Brahmasphutasiddhanta',
  'Brahmagupta’s 628 CE treatise on mathematical astronomy, arithmetic, algebra, and spherical geometry.',
  'Sanskrit text from Sudhākara Dvivedin’s 1902 Benares edition (24 chapters).',
  'Brahmagupta on an observatory terrace with an armillary sphere, gnomon, and astronomical diagrams.',
  'Aryabhattiyam',
  'Aryabhata’s 499 CE treatise on mathematics, astronomical constants, time-reckoning, and the celestial sphere.',
  'Sanskrit text from Sanskrit Wikisource (4 padas, 121 verses).',
  'Aryabhata on a dawn observatory terrace in Kusumapura with an armillary sphere, gnomon, and palm-leaf geometric diagrams.',
  'Reading status', 'Started', 'Not started', 'Completed', 'No scriptures match this filter.',
  'Categories', 'Religious / Spiritual', 'Vedas', 'Mathematics', 'Astronomy',
  'Fables', 'A monkey offers a jamun fruit to a crocodile.',
  'Some chapters are missing. References give the book, chapter and passage.',
  'A war elephant and two armies facing each other at Kurukshetra.',
  'Parva', 'Epic Poetry', 'King Dilipa offers grass to the cow Nandini.',
  'The reader numbers prose passages and verses together. The Sanskrit text retains the original verse numbers.',
  'The Frame Story', 'The Loss of Friends', 'Gaining Friends', 'Crows and Owls',
  'Losing What Was Gained', 'Acting Without Thinking',
  '{count} texts', 'Explore corpus', 'Saṃhitās', 'Brāhmaṇas', 'Āraṇyakas', 'Upaniṣads', 'Vedāṅgas', 'Upavedas',
  'Śikṣā · Chandas · Vyākaraṇa · Nirukta · Jyotiṣa · Kalpa',
  'Śikṣā · Pāṇini', 'Chandas · Piṅgala', 'Vyākaraṇa · Pāṇini', 'Nirukta · Yāska', 'Jyotiṣa · Lagadha',
  'Kalpa · Baudhāyana Śulbasūtra', 'Kalpa · Āpastamba Dharmasūtra', 'Kalpa · Pāraskara Gṛhyasūtra',
  'Ramayana', 'Upanishads', 'Puranas',
  'Principal and Muktika Upanishads on Brahman, Ātman, Yoga, and liberation.',
  'The Mahāpurāṇas and major Upapurāṇas on cosmology, lineages, and devotion.',
  'Sanskrit text from Sanskrit Wikisource.',
  'Classical Sanskrit Upaniṣad from the Muktika canon.',
  'Complete seven-Kāṇḍa Sanskrit text of Sage Vālmīki’s Rāmāyaṇa (Devanagari).',
  'Complete seven-Kāṇḍa Awadhi Devanagari text of Gosvāmī Tulsīdās’s Śrī Rāmacaritamānasa.',
  'Śikṣā Vedāṅga treatise on Sanskrit phonetics and Vedic pronunciation from Sanskrit Wikisource.',
  'Chandas Vedāṅga treatise on Vedic and classical prosody by Piṅgala, from Sanskrit Wikisource.',
  'Vyākaraṇa Vedāṅga foundational Sanskrit grammar in eight Adhyāyas by Pāṇini, from Sanskrit Wikisource.',
  'Nirukta Vedāṅga treatise on Vedic etymology and semantics by Yāska, from Sanskrit Wikisource.',
  'Jyotiṣa Vedāṅga astronomical calendar treatise attributed to Lagadha, from Sanskrit Wikisource.',
  'Kalpa Vedāṅga geometric treatise on Vedic fire-altar construction by Baudhāyana, from Sanskrit Wikisource.',
  'Kalpa Vedāṅga Dharmasūtra attributed to Āpastamba, from Sanskrit Wikisource.',
  'Kalpa Vedāṅga domestic ritual sūtra of the Śukla Yajurveda by Pāraskara, from Sanskrit Wikisource.',
  'Śākala & Bāṣkala (Śāṅkhāyana) Śākhās · Hotṛ tradition',
  'Śukla (Mādhyandina) & Kṛṣṇa (Taittirīya, Maitrāyaṇī, Kaṭha) Śākhās · Adhvaryu tradition',
  'Kauthuma & Jaiminīya (Talavakāra) Śākhās · Udgātṛ tradition',
  'Śaunaka & Pippalāda Śākhās · Brahman tradition',
  'Āyurveda · Dhanurveda · Gāndharvaveda · Arthaśāstra',
  'Śākala Śākhā', 'Bāṣkala (Śāṅkhāyana) Śākhā', 'Kauṣītaki Śākhā',
  'Vājasaneyi Mādhyandina Śākhā', 'Kṛṣṇa · Taittirīya Śākhā', 'Kṛṣṇa · Maitrāyaṇī Śākhā',
  'Kṛṣṇa · Kaṭha Śākhā', 'Śukla · Mādhyandina Śākhā', 'Śukla · Vājasaneyi Śākhā',
  'Kṛṣṇa · Śvetāśvatara Śākhā', 'Kauthuma Śākhā', 'Jaiminīya (Talavakāra) Śākhā',
  'Śaunaka Śākhā', 'Śaunaka & Pippalāda Śākhās', 'Pippalāda Śākhā', 'Atharvaveda',
  'Āyurveda · Rigveda / Atharvaveda', 'Āyurveda · Atharvaveda', 'Dhanurveda · Yajurveda',
  'Gāndharvaveda · Sāmaveda', 'Arthaśāstra · Atharvaveda',
  'Śākala Śākhā accented Devanagari text from Sanskrit Wikisource (10 Maṇḍalas).',
  'Rigveda (Śākala Śākhā) Brāhmaṇa text from Sanskrit Wikisource (8 Pañcikās).',
  'Rigveda (Bāṣkala / Śāṅkhāyana Śākhā) Brāhmaṇa text from Sanskrit Wikisource (30 Adhyāyas).',
  'Rigveda Āraṇyaka text from Sanskrit Wikisource (5 Āraṇyakas).',
  'Principal Upaniṣad of the Rigveda (Śākala Śākhā, Aitareya Āraṇyaka II.4–6) from Sanskrit Wikisource.',
  'Principal Upaniṣad of the Rigveda (Kauṣītaki / Śāṅkhāyana Śākhā) from Sanskrit Wikisource.',
  'Śukla Yajurveda (Vājasaneyi Mādhyandina Śākhā) Devanagari text from Sanskrit Wikisource (40 Adhyāyas).',
  'Kṛṣṇa Yajurveda (Taittirīya Śākhā) accented Devanagari text from Sanskrit Wikisource (7 Kāṇḍas).',
  'Kṛṣṇa Yajurveda (Maitrāyaṇī Śākhā) Devanagari text from Sanskrit Wikisource (4 Kāṇḍas).',
  'Kṛṣṇa Yajurveda (Kaṭha / Caraka Śākhā) Devanagari text from Sanskrit Wikisource (Sthānakas).',
  'Śukla Yajurveda (Mādhyandina Śākhā) Brāhmaṇa text from Sanskrit Wikisource (14 Kāṇḍas).',
  'Kṛṣṇa Yajurveda (Taittirīya Śākhā) accented Devanagari text from Sanskrit Wikisource (3 Aṣṭakas).',
  'Kṛṣṇa Yajurveda (Taittirīya Śākhā) accented Devanagari text from Sanskrit Wikisource (10 Prapāṭhakas).',
  'Principal Upaniṣad of the Śukla Yajurveda (Vājasaneyi Saṃhitā Adhyāya 40) from Sanskrit Wikisource.',
  'Principal Upaniṣad of the Śukla Yajurveda (Śatapatha Brāhmaṇa XIV.4–9) from Sanskrit Wikisource.',
  'Principal Upaniṣad of the Kṛṣṇa Yajurveda (Taittirīya Āraṇyaka VII–IX) from Sanskrit Wikisource.',
  'Principal Upaniṣad of the Kṛṣṇa Yajurveda (Kaṭha Śākhā) from Sanskrit Wikisource.',
  'Principal Upaniṣad of the Kṛṣṇa Yajurveda (Śvetāśvatara Śākhā) from Sanskrit Wikisource.',
  'Principal Upaniṣad of the Kṛṣṇa Yajurveda (Maitrāyaṇī Śākhā) from Sanskrit Wikisource.',
  'Sāmaveda (Kauthuma Śākhā) Devanagari text from Sanskrit Wikisource.',
  'Sāmaveda (Kauthuma Śākhā) Tāṇḍya Mahābrāhmaṇa text from Sanskrit Wikisource.',
  'Sāmaveda (Kauthuma Śākhā) Ṣaḍviṃśa Brāhmaṇa text from Sanskrit Wikisource.',
  'Sāmaveda (Kauthuma Śākhā) Sāmavidhāna Brāhmaṇa text from Sanskrit Wikisource.',
  'Principal Upaniṣad of the Sāmaveda (Kauthuma Śākhā) from Sanskrit Wikisource.',
  'Principal Upaniṣad of the Sāmaveda (Jaiminīya / Talavakāra Brāhmaṇa) from Sanskrit Wikisource.',
  'Śaunaka Śākhā accented Devanagari text from Sanskrit Wikisource (20 Kāṇḍas).',
  'Atharvaveda Gopatha Brāhmaṇa Devanagari text from Sanskrit Wikisource (Pūrva & Uttara).',
  'Principal Upaniṣad of the Atharvaveda (Śaunaka Śākhā) from Sanskrit Wikisource.',
  'Principal Upaniṣad of the Atharvaveda (Pippalāda Śākhā) from Sanskrit Wikisource.',
  'Principal Upaniṣad of the Atharvaveda from Sanskrit Wikisource.',
  'Foundational Āyurveda Upaveda treatise attributed to Agniveśa and Caraka, from Sanskrit Wikisource.',
  'Foundational Āyurveda surgical Upaveda treatise attributed to Suśruta, from Sanskrit Wikisource.',
  'Classical Dhanurveda Upaveda treatise on archery and martial arts from Sanskrit Wikisource.',
  'Gāndharvaveda Upaveda treatise on dramaturgy, music, and dance by Bharata Muni, from Sanskrit Wikisource.',
  'Arthaśāstra Upaveda treatise on statecraft and political economy by Kauṭilya, from Sanskrit Wikisource.',
  'Read deep summary', '{count} min read',
  'Saving…', 'Vote removed.',
  "Article feedback", "Blog feedback", "Thumbs up", "Thumbs down", "Thanks for your feedback.", "Could not save your vote. Please try again.",
  'Explore kingdoms', 'Explore dynasties', 'Explore subthemes', 'Dynasty', 'Dynasties', 'Explore sub-periods & topics', '{count} articles across these kingdoms', '{count} articles across these dynasties',
  'All', 'Articles', 'Periods', 'Article', 'Period', 'Empire', 'Kingdom', 'Theme', 'Personality', 'Book',
  '← Back to', '← Back to home', '← Back to Empires', '← Back to Kingdoms', '← Back to Themes',
  '← Back to Personalities', '← Back to search', 'Book by', 'by', 'pages', 'article', 'articles',
  'books', 'result(s)', 'Ancient & medieval', 'Biographies', 'Colonial & freedom struggle', 'Economic history',
  'General history', 'Hardback', 'Hardcover', 'Kindle', 'Mass Market Paperback', 'Military history',
  'Modern India', 'Paperback', 'Prehistory & environment', 'Print edition', 'Regional history',
  'Society & culture', 'World history',
  'Indian history library', 'More to explore', 'Explore the book collection', 'More history books',
  'Published', 'Updated', 'Show all', 'Show fewer', '{count} articles', '{count} results', '{count} view', '{count} views',
  'Showing {visible} of {total} books',
  'Showing {visible} of {total} books after the recommendations above',
  '{count} books · {pending} awaiting affiliate links. Red cards use regular Amazon.in links.',
  '{count} articles across this {kind}',
  '{count} articles across this {kind} and its sub-periods',
  'No articles yet for this {kind}. More articles are being added.',
  'No results for “{query}”.',
  'English preview · Translations in progress',
  'Preview · Translations in progress',
  'English draft · Awaiting approval',
  'Translated by AI.',
  'Article navigation', 'Next article', 'Previous article', 'Explore related topics',
  'Life timeline', 'Biography', 'Read in context', 'Sources', 'Image credits',
  'View image', 'Close image', 'Resized; uncropped.',
  'Selected milestones. Approximate dates are marked c.',
  'Later artwork', 'Historic site', 'Public domain', 'c.', 'BCE', 'CE',
];
const STRINGS = new Set();

function collectTemplate(node) {
  if (node.constructor.name === 'Text' && node.value.trim()) STRINGS.add(node.value.trim());
  for (const attr of node.attributes || []) {
    if (['alt', 'placeholder', 'aria-label', 'title'].includes(attr.name) && attr.value.trim()) STRINGS.add(attr.value.trim());
  }
  for (const child of node.children || []) collectTemplate(child);
  for (const branch of node.branches || []) {
    for (const child of branch.children || []) collectTemplate(child);
  }
}

function collectSiteStrings() {
  const app = path.join(ROOT, 'src/app');
  function walk(directory) {
    for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
      const file = path.join(directory, item.name);
      if (item.isDirectory()) walk(file);
      else if (item.name.endsWith('.component.html')) {
        const parsed = compiler.parseTemplate(fs.readFileSync(file, 'utf8'), file);
        if (parsed.errors?.length) throw new Error(`Could not parse ${file}`);
        for (const node of parsed.nodes) collectTemplate(node);
      }
    }
  }
  walk(app);
  for (const name of SOURCE_FILES) {
    const file = path.join(ROOT, name);
    const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
    function isEnglishOnlyObject(node) {
      return ts.isObjectLiteralExpression(node) && node.properties.some(prop =>
        ts.isPropertyAssignment(prop) && prop.name.getText(source) === 'englishOnly' &&
        prop.initializer.kind === ts.SyntaxKind.TrueKeyword
      );
    }
    function visit(node) {
      if (isEnglishOnlyObject(node)) return;
      if (ts.isPropertyAssignment(node) && VISIBLE_FIELDS.has(node.name.getText(source)) &&
          (ts.isStringLiteral(node.initializer) || ts.isNoSubstitutionTemplateLiteral(node.initializer))) {
        STRINGS.add(node.initializer.text);
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  for (const name of sourceFiles('articles')) {
    const { data } = matter(fs.readFileSync(path.join(ROOT, 'content', 'articles', name), 'utf8'));
    if (data.englishOnly !== true && typeof data.eventDate === 'string') STRINGS.add(data.eventDate);
  }
  const profiles = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/data/personality-profiles.json'), 'utf8'));
  const imageCatalog = path.join(ROOT, 'content/data/personality-story-images.json');
  if (fs.existsSync(imageCatalog)) {
    for (const image of Object.values(JSON.parse(fs.readFileSync(imageCatalog, 'utf8')).images)) {
      STRINGS.add(image.kind);
      STRINGS.add(image.subject);
    }
  }
  for (const profile of Object.values(profiles)) {
    if (profile.portrait) {
      STRINGS.add(profile.portrait.alt);
      STRINGS.add(profile.portrait.kind);
    }
    for (const event of profile.events) {
      STRINGS.add(event.title);
      if (event.date) STRINGS.add(event.date);
    }
  }
  for (const value of DYNAMIC_COPY) STRINGS.add(value);
  return [...STRINGS].filter(value => /\p{L}/u.test(value));
}

function hash(data, content) {
  return crypto.createHash('sha256').update(JSON.stringify({
    title: data.title,
    excerpt: data.excerpt,
    body: content.trim(),
  })).digest('hex');
}

function urls(html) {
  return [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(match => match[1]).sort();
}

function sourceFiles(kind) {
  const directory = path.join(ROOT, 'content', kind);
  return fs.readdirSync(directory).filter(name => {
    if (!name.endsWith('.md')) return false;
    const {data} = matter.read(path.join(directory, name));
    return !data.personalityStoryFor && !data.themeStoryFor && !data.scriptureChapterFor && !data.learnSanskritLesson;
  });
}

function placeholders(value) {
  return [...String(value).matchAll(/\{([a-z]+)\}/g)].map(match => match[1]).sort().join(',');
}

function biographyOverrideStrings(language) {
  const definitions = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/data/personality-profiles.json'), 'utf8'));
  return Object.values(definitions).filter(p => p.biography?.overrideLanguages?.includes(language)).flatMap(profile => {
    const source = matter.read(path.join(ROOT, 'content/articles', profile.article + '.md'));
    const section = biographySections(marked.parse(source.content)).find(s => s.heading === profile.biography.heading);
    if (!section) throw new Error(`Missing biography source for ${profile.article}`);
    const start = profile.biography.paragraph || 0;
    return section.paragraphs.slice(start, start + (profile.biography.count || 1));
  });
}

function checkContent(kind, language) {
  const problems = [];
  for (const name of sourceFiles(kind)) {
    const source = matter(fs.readFileSync(path.join(ROOT, 'content', kind, name), 'utf8'));
    const translatedFile = path.join(ROOT, 'content', 'translations', language, kind, name);
    if (!fs.existsSync(translatedFile)) {
      if (source.data.previewOnly !== true && source.data.englishOnly !== true) problems.push(`${kind}/${name}: missing`);
      continue;
    }
    const translation = matter(fs.readFileSync(translatedFile, 'utf8'));
    if (!translation.data.title || !translation.data.excerpt || !translation.content.trim()) {
      problems.push(`${kind}/${name}: incomplete`);
    } else if (source.data.tags?.length && (!Array.isArray(translation.data.tags) || translation.data.tags.length !== source.data.tags.length || translation.data.tags.some(tag => !tag))) {
      problems.push(`${kind}/${name}: tags missing`);
    } else if (translation.data.sourceHash !== hash(source.data, source.content)) {
      problems.push(`${kind}/${name}: stale`);
    } else if (JSON.stringify(urls(marked.parse(source.content.trim()))) !== JSON.stringify(urls(marked.parse(translation.content.trim())))) {
      problems.push(`${kind}/${name}: links or images changed`);
    }
  }
  return problems;
}

module.exports = { collectSiteStrings };

if (require.main === module) {
  const siteStrings = collectSiteStrings();
  const previewFiles = sourceFiles('articles').filter(name => {
    const { data } = matter(fs.readFileSync(path.join(ROOT, 'content', 'articles', name), 'utf8'));
    return data.previewOnly === true;
  });
  let failed = false;
  const personalitySources = [...readSources(ROOT), ...readSources(ROOT, 'theme')];
  const requirePersonalityStories = process.argv.includes('--require-personality-stories');
  const scriptureBooks = scriptures.readBooks(ROOT);
  const scriptureSources = scriptures.manuscripts(ROOT);
  const sanskritSources = sanskrit.readLessons(ROOT, 'articles');
  const requireSanskrit = process.argv.includes('--require-sanskrit-translations');
  for (const language of LANGUAGES) {
    const isProgress = IN_PROGRESS_LANGUAGES.has(language);
    const personalityProblems = personalitySources.flatMap(source => {
      const local = readTranslation(ROOT, source, language);
      const problems = matchesBaseline(ROOT, source, local) ? ['missing'] : translationProblems(source, local);
      return problems.map(problem => `${source.data.themeStoryFor ? 'theme' : 'personality'}/${source.data.themeStoryFor || source.data.personalityStoryFor}: ${problem}`);
    });
    const pendingPersonalities = personalityProblems.filter(problem => problem.endsWith(': missing'));
    const scriptureProblems = scriptureSources.flatMap(source => {
      const chapter = scriptureBooks.find(b=>b.slug===source.data.scriptureChapterFor)?.chapters.find(c=>c.number===source.data.chapter);
      if (!chapter) return ['scripture: unknown chapter'];
      scriptures.compileCommentary(source,chapter);
      const file = path.join(ROOT,'content/translations',language,'articles',source.file);
      const translated = fs.existsSync(file) ? matter.read(file) : undefined;
      return scriptures.translationProblems(source,translated,chapter).map(p=>`scripture/${source.file}: ${p}`);
    });
    if (scriptureProblems.some(p=>p.endsWith(': missing'))) console.log(`${language}: scripture commentary translations pending; localized commentary remains unpublished`);
    const sanskritProblems = sanskritSources.flatMap(source => {
        const file = path.join(ROOT, 'content/translations', language, 'articles', source.file);
        return sanskrit.translationProblems(source, fs.existsSync(file) ? matter.read(file) : undefined)
          .map(problem => `learn-sanskrit/${source.file}: ${problem}`);
      });
    if (sanskritProblems.some(problem => problem.endsWith(': missing translation'))) console.log(`${language}: Sanskrit lesson translations deferred; localized course remains unpublished`);
    const contentProblems = [...checkContent('articles', language), ...checkContent('blogs', language),
      ...(requireSanskrit ? sanskritProblems : sanskritProblems.filter(problem => !problem.endsWith(': missing translation'))),
      ...scriptureProblems.filter(p=>!p.endsWith(': missing')),
      ...(requirePersonalityStories ? personalityProblems : personalityProblems.filter(problem => !problem.endsWith(': missing')))];
    if (pendingPersonalities.length) console.log(`${language}: ${pendingPersonalities.length} personality timeline translation(s) pending; incomplete updates remain unpublished`);
    const siteFile = path.join(ROOT, 'content', 'translations', language, 'site.json');
    const siteProblems = [];
    if (!fs.existsSync(siteFile)) {
      siteProblems.push(`site.json: missing ${siteStrings.length} interface and history strings`);
    } else {
      const copy = JSON.parse(fs.readFileSync(siteFile, 'utf8'));
      const missing = [...siteStrings, ...biographyOverrideStrings(language)].filter(value => typeof copy[value] !== 'string' || !copy[value]);
      if (missing.length) siteProblems.push(`site.json: missing ${missing.length} of ${siteStrings.length} strings`);
      const mismatched = siteStrings.filter(value => copy[value] && placeholders(value) !== placeholders(copy[value]));
      if (mismatched.length) siteProblems.push(`site.json: ${mismatched.length} placeholder mismatch(es)`);
    }

    if (isProgress) {
      // In-progress editions must have a complete site.json interface.
      // Missing articles/blogs are expected as English previews, but any broken or stale
      // translations that exist must be reported as errors.
      const realContentProblems = contentProblems.filter(p => !p.endsWith(': missing'));
      const allProblems = [...siteProblems, ...realContentProblems];
      const missingArticles = contentProblems.filter(p => p.startsWith('articles/') && p.endsWith(': missing')).length;
      const missingBlogs = contentProblems.filter(p => p.startsWith('blogs/') && p.endsWith(': missing')).length;
      if (allProblems.length) {
        console.log(`${language}: in-progress edition incomplete; ${allProblems.join('; ')}`);
        failed = true;
      } else {
        console.log(`${language}: in-progress edition interface complete; ${missingArticles} article preview(s), ${missingBlogs} blog preview(s)`);
      }
    } else {
      const problems = [...contentProblems, ...siteProblems];
      const previewCount = previewFiles.filter(name => !fs.existsSync(path.join(ROOT, 'content', 'translations', language, 'articles', name))).length;
      console.log(`${language}: ${problems.length ? problems.join('; ') : `released content complete; ${previewCount} English preview(s)`}`);
      if (problems.length) failed = true;
    }
  }
  if (failed) process.exitCode = 1;
}
