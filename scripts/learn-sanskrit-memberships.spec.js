const fs = require('fs');
const path = require('path');
const assert = require('assert');
const matter = require('gray-matter');
const { Injector, runInInjectionContext, signal } = require('@angular/core');
const { PeriodsService } = require('../src/app/services/periods.service.ts');
const { ArticleService } = require('../src/app/services/article.service.ts');
const { BlogService } = require('../src/app/services/blog.service.ts');
const { LocaleService } = require('../src/app/i18n/locale.service.ts');
const { DevModeService } = require('../src/app/services/dev-mode.service.ts');
const { periods, polities, themes, personalities } = require('../src/app/data/periods.ts');
const { LANGUAGES } = require('./translation-languages');
const { AVAILABLE_LANGUAGES } = require('../src/app/i18n/available-languages.generated.ts');

describe('Sanskrit section integration and existing memberships', () => {
  const root = path.resolve(__dirname, '..');
  const generated = path.join(root, 'src/assets/generated');
  const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
  const flatten = entries => entries.flatMap(entry => [entry, ...flatten(entry.children || [])]);
  const periodIds = new Set([...flatten(periods).map(entry => entry.slug), 'world-history']);
  const fields = entry => ({ period: entry.period || null, polity: entry.polity || null,
    themes: [...(entry.themes || [])].sort(), personalities: [...(entry.personalities || [])].sort(), relatedTo: entry.relatedTo || null });
  const sources = kind => fs.readdirSync(path.join(root, 'content', kind)).filter(file => file.endsWith('.md')).map(file => ({ file, ...matter.read(path.join(root, 'content', kind, file)) }))
    .filter(source => !source.data.learnSanskritLesson && !source.data.scriptureChapterFor && !source.data.personalityStoryFor && !source.data.themeStoryFor);
  const sourceEntries = (kind, language) => sources(kind).filter(source => language === 'en' || !source.data.englishOnly).map(source => {
    const local = language === 'en' ? source : matter.read(path.join(root, 'content/translations', language, kind, source.file));
    return { ...source.data, slug: source.data.slug || source.file.slice(0, -3), title: local.data.title, excerpt: local.data.excerpt, tags: local.data.tags || [] };
  });

  it('keeps every existing source membership valid and identical in all translated frontmatter', () => {
    const generic = [];
    for (const kind of ['articles', 'blogs']) for (const file of fs.readdirSync(path.join(root, 'content', kind)).filter(file => file.endsWith('.md'))) {
      const source = matter.read(path.join(root, 'content', kind, file));
      if (source.data.learnSanskritLesson || source.data.scriptureChapterFor || source.data.personalityStoryFor || source.data.themeStoryFor) continue;
      const data = source.data;
      if (data.period) assert(periodIds.has(data.period), `${file}: unknown period`);
      if (data.polity) assert(polities.some(entry => entry.slug === data.polity), `${file}: unknown polity`);
      for (const id of data.themes || []) assert(themes.some(entry => entry.slug === id), `${file}: unknown theme ${id}`);
      for (const id of data.personalities || []) assert(personalities.some(entry => entry.slug === id), `${file}: unknown personality ${id}`);
      generic.push({ slug: data.slug || file.slice(0, -3), data });
      for (const language of LANGUAGES) {
        if (data.englishOnly && !fs.existsSync(path.join(root, 'content/translations', language, kind, file))) continue;
        const local = matter.read(path.join(root, 'content/translations', language, kind, file));
        assert.deepStrictEqual(fields(local.data), fields(data), `${language}/${file}: membership identifiers changed`);
      }
    }
    for (const entry of generic) if (entry.data.relatedTo) assert(generic.some(parent => parent.slug === entry.data.relatedTo), `${entry.slug}: missing parent guide`);
    const course = read(path.join(root, 'content/data/learn-sanskrit-curriculum.json'));
    const lessonIds = course.modules.flatMap(module => module.lessons.map(([id]) => id));
    assert.equal(new Set(lessonIds).size, 80);
    if (fs.existsSync(path.join(generated, 'articles.json'))) assert(!read(path.join(generated, 'articles.json')).some(article => lessonIds.includes(article.slug) || article.slug.startsWith('learn-sanskrit-')), 'Course manuscripts leaked into historical article listings');
  });

  it('preserves article-to-section and section-to-article links and localized labels in normal and dev modes', async () => {
    for (const language of AVAILABLE_LANGUAGES) {
      const base = language === 'en' ? generated : path.join(generated, language);
      // Canonical content keeps npm test usable before the ignored assets are built.
      // When a generated catalogue exists, every advertised edition must be complete
      // and match those sources; a half-regenerated locale is an error.
      const articles = sourceEntries('articles', language);
      const blogs = sourceEntries('blogs', language);
      const copy = language === 'en' ? {} : read(path.join(root, 'content/translations', language, 'site.json'));
      if (fs.existsSync(path.join(generated, 'articles.json'))) {
        for (const [kind, entries] of [['articles', articles], ['blogs', blogs]]) {
          const file = path.join(base, kind + '.json');
          assert(fs.existsSync(file), `${language}: released edition has no generated ${kind}`);
          const compiled = read(file);
          assert.deepStrictEqual(new Set(compiled.map(entry => entry.slug)), new Set(entries.map(entry => entry.slug)), `${language}: generated ${kind} differ from published sources`);
          for (const entry of entries) {
            const output = compiled.find(item => item.slug === entry.slug);
            assert.deepStrictEqual(fields(output), fields(entry), `${language}/${entry.slug}: generated memberships changed`);
            assert.equal(output.title, entry.title, `${language}/${entry.slug}: generated title changed`);
          }
        }
      }
      const mode = signal(false);
      const injector = Injector.create({ providers: [
        { provide: ArticleService, useValue: { whenReady: async () => {}, allArticles: () => articles, getBySlug: slug => articles.find(article => article.slug === slug) } },
        { provide: BlogService, useValue: { whenReady: async () => {}, allPosts: () => blogs } },
        { provide: LocaleService, useValue: { language, translate: text => copy[text] || text, format: text => text } },
        { provide: DevModeService, useValue: { isDevMode: mode } },
      ] });
      const service = runInInjectionContext(injector, () => new PeriodsService());
      const methods = { '/period': 'getArticlesForPeriod', '/polity': 'getArticlesForPolity', '/theme': 'getArticlesForTheme', '/personality': 'getArticlesForPersonality' };
      for (const dev of [false, true]) {
        mode.set(dev);
        const linksBySlug = new Map(articles.map(article => [article.slug, service.getSectionsForArticle(article)]));
        for (const article of articles) for (const link of linksBySlug.get(article.slug)) {
          assert(link.name, `${language}/${article.slug}: empty section label`);
          const [kind, id] = link.route;
          if (methods[kind]) {
            const listed = await service[methods[kind]](id);
            assert(listed.some(entry => entry.slug === article.slug), `${language}/${article.slug}: reverse link missing for ${kind}/${id}`);
            const model = kind === '/period' ? flatten(periods).find(entry => entry.slug === id)
              : (kind === '/polity' ? polities : kind === '/theme' ? themes : personalities).find(entry => entry.slug === id);
            assert(model, `${article.slug}: section destination missing`);
            assert.equal(link.name, copy[model.name] || model.name);
            if (language !== 'en') assert(copy[model.name], `${language}: missing localized section label ${model.name}`);
          } else if (link.kindLabel === 'Article') assert(articles.some(parent => link.route.includes(parent.slug)), `${article.slug}: guide destination missing`);
        }
        const destinations = [
          ...service.getAll().map(section => ['/period', section.slug]),
          ...service.getPolities().map(section => ['/polity', section.slug]),
          ...service.getThemes().map(section => ['/theme', section.slug]),
          ...service.getPersonalities().map(section => ['/personality', section.slug]),
        ];
        for (const [kind, id] of destinations) for (const article of await service[methods[kind]](id)) {
          assert(linksBySlug.get(article.slug).some(link => link.route[0] === kind && link.route[1] === id), `${language}/${article.slug}: article navigation omitted ${kind}/${id}, including ancestors`);
        }
      }
    }
  });
});
