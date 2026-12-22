const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const assert = require('assert');
const matter = require('gray-matter');
const { marked } = require('marked');
const { LANGUAGES } = require('./translation-languages');
const { practiceHash, readPractice } = require('./learn-sanskrit-practice');
const { articleBookInsertionOffsets } = require('./article-book-placement');

const hash = source => crypto.createHash('sha256').update(JSON.stringify({
  title: source.data.title, excerpt: source.data.excerpt, body: source.content.trim(),
})).digest('hex');

function readLessons(root, kind) {
  const directory = path.join(root, 'content', kind);
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory).filter(name => name.endsWith('.md'))
    .map(file => ({ file, ...matter.read(path.join(directory, file)) }))
    .filter(source => source.data.learnSanskritLesson);
}

function validateCurriculum(curriculum) {
  assert(curriculum.id === 'learn-sanskrit' && Number.isInteger(curriculum.version), 'Invalid Sanskrit curriculum');
  const modules = new Set(), ids = new Set();
  for (const module of curriculum.modules) {
    assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(module.id) && !modules.has(module.id), 'Duplicate or invalid Sanskrit module');
    assert(module.title && module.outcome && module.lessons.length, 'Incomplete Sanskrit module');
    modules.add(module.id);
    for (const [id, title] of module.lessons) {
      assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) && !ids.has(id) && title, 'Duplicate or invalid Sanskrit lesson');
      ids.add(id);
    }
  }
  return ids;
}

function compileLesson(source, id, draft = false) {
  assert(source.data.learnSanskritLesson === id, 'Sanskrit lesson identifier changed');
  assert(source.data.title && source.data.excerpt && Array.isArray(source.data.tags), 'Incomplete Sanskrit lesson metadata');
  const body = source.content.trim();
  const sections = [...body.matchAll(/^## (.+)$/gm)];
  assert(sections.length === 6, `Sanskrit lesson ${id} needs six teaching sections`);
  if (!source.data.sourceHash) assert.deepStrictEqual(sections.map(section => section[1]),
    ['Learn', 'Worked examples', 'Practice', 'Answers', 'Mastery check', 'Sources'], 'Sanskrit lesson sections missing or out of order');
  const prose = body.slice(0, sections[5].index);
  assert(!/<\s*(?:script|iframe|object)\b/i.test(body), 'Unsafe Sanskrit lesson HTML');
  assert(!/\]\(https?:\/\//i.test(prose) && !/https?:\/\//i.test(prose), 'External Sanskrit teaching link outside Sources');
  const start = sections[3].index;
  const end = sections[4].index;
  const html = marked.parse(body.slice(0, start));
  const sectionBody = index => body.slice(sections[index].index + sections[index][0].length, sections[index + 1]?.index ?? body.length).trim();
  const exploreHtml = marked.parse(body.slice(0, sections[2].index));
  return {
    exploreHtml, exploreBookInsertionOffsets: articleBookInsertionOffsets(exploreHtml),
    practiceHtml: marked.parse(sectionBody(2)), masteryHtml: marked.parse(sectionBody(4)), sourcesHtml: marked.parse(sectionBody(5)),
    readingMinutes: Math.max(2, Math.ceil(body.split(/\s+/).length / 180)),
    id, title: source.data.title, excerpt: source.data.excerpt,
    sourceHash: source.data.sourceHash || hash(source), draft,
    html, answersHtml: marked.parse(body.slice(start, end)),
    afterHtml: marked.parse(body.slice(end)),
    // Keep shared recommendations between complete teaching blocks.
    bookInsertionOffsets: articleBookInsertionOffsets(html),
  };
}

function translationProblems(source, translated) {
  if (!translated) return ['missing translation'];
  const problems = [];
  if (translated.data.sourceHash !== hash(source)) problems.push('stale source hash');
  if (translated.data.learnSanskritLesson !== source.data.learnSanskritLesson) problems.push('lesson identifier changed');
  if (!translated.data.title || !translated.data.excerpt || !translated.content.trim()) problems.push('incomplete translation');
  if (!Array.isArray(translated.data.tags) || translated.data.tags.length !== source.data.tags.length) problems.push('incomplete tags');
  try { compileLesson(translated, source.data.learnSanskritLesson); }
  catch (error) { problems.push(error.message); }
  const urls = content => [...marked.parse(content).matchAll(/\b(?:src|href)="([^"]+)"/g)].map(m => m[1]).sort();
  if (JSON.stringify(urls(source.content)) !== JSON.stringify(urls(translated.content))) problems.push('reference targets changed');
  return problems;
}

function courseAsset(curriculum, sources, copy = {}, draft = false, enrichment = {}) {
  const translate = text => copy[text] || text;
  let number = 0;
  return {
    ui: enrichment.ui,
    version: curriculum.version, title: translate(curriculum.title), description: translate(curriculum.description), draft,
    modules: curriculum.modules.map(module => ({
      id: module.id, title: translate(module.title), outcome: translate(module.outcome),
      lessons: module.lessons.map(([id, title]) => {
        number++;
        const source = sources.get(id);
        const practice = enrichment.practice?.lessons[id];
        return source ? { number, ...compileLesson(source, id, draft), ...(practice ? { practice, practiceHash: practiceHash(practice) } : {}) } : { id, number, title, pending: true };
      }),
    })),
  };
}

function writeLearnSanskrit(root, out, { includeDrafts = true } = {}) {
  const file = path.join(root, 'content/data/learn-sanskrit-curriculum.json');
  if (!fs.existsSync(file)) return;
  const curriculum = JSON.parse(fs.readFileSync(file, 'utf8'));
  const ids = validateCurriculum(curriculum);
  const uiFile = path.join(root, 'content/data/learn-sanskrit-ui.json');
  const ui = fs.existsSync(uiFile) ? JSON.parse(fs.readFileSync(uiFile, 'utf8')) : undefined;
  const approved = new Map(), drafts = new Map();
  for (const [kind, target] of [['articles', approved], ['drafts/articles', drafts]]) {
    if (!includeDrafts && target === drafts) continue;
    for (const source of readLessons(root, kind)) {
      const id = source.data.learnSanskritLesson;
      assert(ids.has(id) && !target.has(id), `Unknown or duplicate Sanskrit lesson: ${id}`);
      compileLesson(source, id, target === drafts);
      target.set(id, source);
    }
  }
  const practice = includeDrafts || approved.size === ids.size ? readPractice(root, ids) : undefined;
  const enrichment = { ui, practice };
  fs.mkdirSync(out, { recursive: true });
  if (includeDrafts) fs.writeFileSync(path.join(out, 'learn-sanskrit-drafts.json'), JSON.stringify(courseAsset(curriculum, new Map([...approved, ...drafts]), {}, true, enrichment)));
  else fs.rmSync(path.join(out, 'learn-sanskrit-drafts.json'), { force: true });
  // The user deferred lesson translations. Complete, approved English can
  // release independently; localized editions still require every translation.
  const released = approved.size === ids.size;
  let localizedReleased = released;
  const localized = new Map();
  const courseCopy = [curriculum.title, curriculum.description, ...curriculum.modules.flatMap(m => [m.title, m.outcome]), ...Object.values(ui ?? {})];
  if (released) for (const language of LANGUAGES) {
    const sources = new Map();
    const site = path.join(root, 'content/translations', language, 'site.json');
    const copy = fs.existsSync(site) ? JSON.parse(fs.readFileSync(site, 'utf8')) : {};
    if (courseCopy.some(text => !copy[text])) localizedReleased = false;
    for (const [id, source] of approved) {
      const translation = path.join(root, 'content/translations', language, 'articles', source.file);
      const translated = fs.existsSync(translation) ? matter.read(translation) : undefined;
      if (translationProblems(source, translated).length) localizedReleased = false;
      else sources.set(id, translated);
    }
    let translatedPractice;
    if (practice) {
      try { translatedPractice = readPractice(root, ids, language); } catch { localizedReleased = false; }
      if (!translatedPractice || translatedPractice.sourceHash !== practiceHash(practice)) localizedReleased = false;
    }
    localized.set(language, { sources, copy, enrichment: {
      ui: ui ? Object.fromEntries(Object.entries(ui).map(([key, value]) => [key, copy[value]])) : undefined,
      practice: translatedPractice,
    } });
  }
  fs.writeFileSync(path.join(out, 'learn-sanskrit.json'), JSON.stringify(released ? courseAsset(curriculum, approved, {}, false, enrichment) : null));
  for (const language of LANGUAGES) {
    const directory = path.join(out, language);
    fs.mkdirSync(directory, { recursive: true });
    // Each translation preserves the six section positions and translates their
    // labels; no English heading is required in a localized lesson.
    const localizedFile = path.join(directory, 'learn-sanskrit.json');
    if (localizedReleased) {
      const { sources, copy, enrichment: translatedEnrichment } = localized.get(language);
      fs.writeFileSync(localizedFile, JSON.stringify(courseAsset(curriculum, sources, copy, false, translatedEnrichment)));
    } else fs.writeFileSync(localizedFile, 'null');
  }
  return { released, localizedReleased, drafted: drafts.size, approved: approved.size, planned: ids.size };
}

module.exports = { hash, readLessons, validateCurriculum, compileLesson, translationProblems, courseAsset, writeLearnSanskrit };
