import { Injector, runInInjectionContext, signal } from '@angular/core';
import { PeriodsService } from './periods.service';
import { ArticleService } from './article.service';
import { BlogService } from './blog.service';
import { LocaleService } from '../i18n/locale.service';
import { DevModeService } from './dev-mode.service';
import { recommendedBooks } from '../data/recommended-books';

describe('PeriodsService', () => {
  let service: PeriodsService;
  let isDevMode: ReturnType<typeof signal<boolean>>;
  let articles: any[];
  let blogs: any[];

  beforeEach(() => {
    isDevMode = signal(false);
    articles = [];
    blogs = [];
    const mockArticlesService = {
      whenReady: async () => {},
      allArticles: () => articles,
      search: async () => [],
      getBySlug: (slug: string) => articles.find(article => article.slug === slug),
    };

    const mockLocaleService = {
      language: 'en',
      translate: (s: string) => s,
      format: (s: string) => s,
    };

    const injector = Injector.create({
      providers: [
        { provide: ArticleService, useValue: mockArticlesService },
        { provide: BlogService, useValue: { whenReady: async () => {}, allPosts: () => blogs.filter(blog => !blog.draft || isDevMode()) } },
        { provide: LocaleService, useValue: mockLocaleService },
        { provide: DevModeService, useValue: { isDevMode } },
      ],
    });

    service = runInInjectionContext(injector, () => new PeriodsService());
  });

  it('should get top level periods', () => {
    const top = service.getTopLevel();
    expect(top.length).toBeGreaterThan(0);
    expect(top.some(p => p.slug === 'prehistory')).toBeTruthy();
  });

  it('finds the on-site Gita reader independently of external book recommendations', async () => {
    const result=(await service.searchAll('Gita')).find(hit=>hit.kind==='scripture');
    expect(result?.routerLink).toEqual(['/scriptures','bhagavad-gita']);
    expect(result?.externalUrl).toBeUndefined();
    expect((await service.searchAll('गीता')).some(hit=>hit.kind==='scripture')).toBeTruthy();
  });

  it('finds the Mahabharata by its Sanskrit and English titles', async () => {
    for (const query of ['Mahabharata', 'Mahābhārata', 'Mahabharat', 'महाभारतम्']) {
      const hits = await service.searchAll(query);
      expect(hits.some(hit => hit.kind === 'scripture' && hit.routerLink?.[1] === 'mahabharata')).toBeTruthy();
    }
  });

  it('finds the Panchatantra reader by its Sanskrit and English titles', async () => {
    for (const query of ['Panchatantra', 'Pañcatantra', 'पञ्चतन्त्रम्', 'पंचतंत्र']) {
      const hit = (await service.searchAll(query)).find(item => item.kind === 'scripture');
      expect(hit?.routerLink).toEqual(['/scriptures', 'panchatantra']);
    }
  });

  it('finds Raghuvamsa by its Sanskrit title and alternate romanizations', async () => {
    for (const query of ['Raghuvamsa', 'Raghuvaṃśa', 'Raghuvansham', 'रघुवंशम्', 'Raghvamsa']) {
      const hit = (await service.searchAll(query)).find(item => item.kind === 'scripture');
      expect(hit?.routerLink).toEqual(['/scriptures', 'raghuvamsa']);
    }
  });

  it('aggregates subtheme articles and blogs into their parent without duplicates or sibling memberships', async () => {
    const article = { slug: 'nazi-record', title: 'Nazi record', themes: ['antisemitism', 'national-socialist-antisemitism'], tags: [] } as any;
    const blog = { slug: 'soviet-record', themes: ['international-socialist-antisemitism'], tags: [] } as any;
    articles = [article]; blogs = [blog];
    expect((await service.getArticlesForTheme('antisemitism')).map(entry => entry.slug)).toEqual(['nazi-record']);
    expect(await service.getArticleCountForTheme('antisemitism')).toBe(1);
    expect(await service.getArticlesForTheme('christian-antisemitism')).toEqual([]);
    expect((await service.getBlogsForSection('theme', 'antisemitism')).map(entry => entry.slug)).toEqual(['soviet-record']);
    expect(service.getSectionsForArticle(article).map(link => link.route.join('/'))).toEqual([
      '/theme/antisemitism', '/theme/national-socialist-antisemitism',
    ]);
    expect(service.getSectionsForBlog(blog).map(link => link.route.join('/'))).toEqual([
      '/theme/antisemitism', '/theme/international-socialist-antisemitism',
    ]);
    expect(service.getThemeChildren('antisemitism').length).toBe(5);
    expect(service.getThemeParent('christian-antisemitism')?.slug).toBe('antisemitism');
  });

  it('uses the existing visibility gate for empty subthemes and makes a parent visible through a child blog', () => {
    expect(service.isVisibleTheme('antisemitism')).toBeFalsy();
    expect(service.isVisibleTheme('islamic-antisemitism')).toBeFalsy();
    isDevMode.set(true);
    expect(service.isVisibleTheme('antisemitism')).toBeTruthy();
    expect(service.isVisibleTheme('islamic-antisemitism')).toBeTruthy();
    isDevMode.set(false);
    blogs = [{ slug: 'record', themes: ['islamic-antisemitism'] }];
    expect(service.isVisibleTheme('antisemitism')).toBeTruthy();
    expect(service.isVisibleTheme('islamic-antisemitism')).toBeTruthy();
    expect(service.isVisibleTheme('christian-antisemitism')).toBeFalsy();
  });

  it('links an article to its actual period, polity, themes and personalities', () => {
    const article = {
      slug: 'firuz-story', period: 'medieval', polity: 'delhi-sultanate',
      themes: ['islamic-conquest-of-india'], personalities: ['firuz-shah-tughlaq'],
      tags: ['Religious freedom', 'Brahmin persecution'],
    } as any;
    articles = [article];
    expect(service.getSectionsForArticle(article).map(link => link.route.join('/'))).toEqual([
      '/period/medieval', '/polity/delhi-sultanate',
      '/theme/islamic-conquest-of-india', '/personality/firuz-shah-tughlaq',
    ]);
    article.personalities = ['ashoka', 'unknown-person'];
    expect(service.getSectionsForArticle(article).filter(link => link.kindLabel === 'Personality').map(link => link.name)).toEqual(['Ashoka the Great']);
  });

  it('includes every ancestor period and parent kingdom without adding siblings', () => {
    const stoneAge = { slug: 'tools', period: 'lower-paleolithic', themes: [], personalities: [], tags: [] } as any;
    const mewar = { slug: 'mewar-story', period: 'medieval', polity: 'mewar', themes: [], personalities: [], tags: [] } as any;
    articles = [stoneAge, mewar];
    expect(service.getSectionsForArticle(stoneAge).map(link => link.route.join('/'))).toEqual([
      '/period/prehistory', '/period/paleolithic', '/period/lower-paleolithic',
    ]);
    expect(service.getSectionsForArticle(mewar).map(link => link.route.join('/'))).toEqual([
      '/period/medieval', '/polity/rajputs', '/polity/mewar',
    ]);
  });

  it('uses legacy section membership rules and omits unknown destinations', () => {
    const legacy = { slug: 'old-story', tags: ['Mauryan'], themes: ['missing-theme'], personalities: ['missing-person'] } as any;
    articles = [legacy];
    expect(service.getSectionsForArticle(legacy).map(link => link.route.join('/'))).toEqual([
      '/period/early-historic', '/period/mauryan', '/polity/maurya',
    ]);
  });

  it('links an edict to its guide without adding themes that exclude individual edicts', () => {
    const edict = {
      slug: 'ashoka-major-rock-edict-12', title: 'Edict XII', relatedTo: 'ashoka-edicts',
      period: 'mauryan', polity: 'maurya', personalities: ['ashoka'], themes: ['rise-of-buddhism-jainism'], tags: [],
    } as any;
    articles = [edict, { slug: 'ashoka-edicts', title: 'Ashoka’s edicts', themes: [], personalities: [], tags: [] }];
    const links = service.getSectionsForArticle(edict);
    expect(links.map(link => link.route.join('/'))).toEqual([
      '/period/early-historic', '/period/mauryan', '/polity/maurya', '/personality/ashoka', '/article/ashoka-edicts',
    ]);
    expect(links[links.length - 1].name).toBe('Ashoka’s edicts');
  });

  it('links world-history stories to the timeline and event guide without following cycles', () => {
    const story = { slug: 'world-story', title: 'World story', period: 'world-history', relatedTo: 'event', themes: [], personalities: [], tags: [] } as any;
    articles = [story, { slug: 'event', title: 'World event', period: 'world-history', themes: [], personalities: [], tags: [] }];
    const links = service.getSectionsForArticle(story);
    expect(links[0]).toEqual({ name: 'World history', route: ['/'], fragment: 'world-history', kindLabel: 'Period' });
    expect(links.map(link => link.route.join('/'))).toEqual(['/', '/worldhistory/event']);
    articles[1].relatedTo = 'world-story';
    expect(service.getSectionsForArticle(story).map(link => link.route.join('/'))).toEqual(['/', '/article/event']);
  });

  it('should find periods by slug and find parent', () => {
    const period = service.getBySlug('lower-paleolithic');
    expect(period).toBeDefined();
    expect(period?.name).toBe('Lower Paleolithic');

    const parent = service.getParent('lower-paleolithic');
    expect(parent?.slug).toBe('paleolithic');
  });

  it('should filter polities into empires and regional kingdoms', () => {
    const empires = service.getEmpires();
    const kingdoms = service.getRegionalKingdoms();

    expect(empires.length).toBeGreaterThan(0);
    expect(kingdoms.length).toBeGreaterThan(0);
    expect(empires.every(e => e.kind === 'empire')).toBeTruthy();
    expect(kingdoms.every(k => k.kind === 'regional-kingdom')).toBeTruthy();
  });

  it('should retrieve polities by slug', () => {
    const maurya = service.getPolityBySlug('maurya');
    expect(maurya).toBeDefined();
    expect(maurya?.kind).toBe('empire');
  });

  it('groups individual Rajput kingdoms under their parent without duplicating homepage entries', () => {
    expect(service.getPolityChildren('rajputs').map(item => item.slug)).toEqual([
      'mewar', 'marwar', 'amber-jaipur', 'bikaner', 'jaisalmer', 'bundi', 'kota',
    ]);
    expect(service.getPolityParent('mewar')?.slug).toBe('rajputs');
    expect(service.getPolityParent('rajputs')).toBeUndefined();
    expect(service.getRegionalKingdoms().some(item => item.slug === 'rajputs')).toBeTruthy();
    expect(service.getRegionalKingdoms().some(item => item.slug === 'mewar')).toBeFalsy();
    expect(service.getPolities().some(item => item.slug === 'mewar')).toBeTruthy();
  });

  it('groups the five Delhi dynasties beneath the Sultanate without homepage duplicates', () => {
    const dynasties = service.getPolityChildren('delhi-sultanate');
    expect(dynasties.map(dynasty => dynasty.slug)).toEqual([
      'mamluk-dynasty', 'khalji-dynasty', 'tughlaq-dynasty', 'sayyid-dynasty', 'lodi-dynasty',
    ]);
    expect(dynasties.every(dynasty => dynasty.kind === 'dynasty')).toBeTruthy();
    expect(service.getPolityParent('tughlaq-dynasty')?.slug).toBe('delhi-sultanate');
    expect(service.getEmpires().some(item => item.slug === 'delhi-sultanate')).toBeTruthy();
    expect(service.getEmpires().some(item => item.parent)).toBeFalsy();
    expect(service.getRegionalKingdoms().some(item => item.kind === 'dynasty')).toBeFalsy();
  });

  it('retains Tughlaq articles in the Sultanate and links both hierarchy levels', async () => {
    const article = {
      slug: 'firuz-story', period: 'medieval', polity: 'tughlaq-dynasty',
      themes: [], personalities: ['firuz-shah-tughlaq'], tags: [],
    } as any;
    articles = [article];
    expect((await service.getArticlesForPolity('tughlaq-dynasty')).map(item => item.slug)).toEqual(['firuz-story']);
    expect((await service.getArticlesForPolity('delhi-sultanate')).map(item => item.slug)).toEqual(['firuz-story']);
    expect(service.getSectionsForArticle(article).map(link => link.route.join('/'))).toEqual([
      '/period/medieval', '/polity/delhi-sultanate', '/polity/tughlaq-dynasty', '/personality/firuz-shah-tughlaq',
    ]);
    expect(service.getSectionsForArticle(article).find(link => link.route[1] === 'tughlaq-dynasty')?.kindLabel).toBe('Dynasty');
  });

  it('hides empty Delhi dynasties in public mode and reveals them in dev mode', async () => {
    articles = [{ slug: 'firuz-story', polity: 'tughlaq-dynasty', period: 'medieval', themes: [], personalities: [], tags: [] }];
    expect(service.isVisiblePolity('tughlaq-dynasty')).toBeTruthy();
    expect(service.isVisiblePolity('delhi-sultanate')).toBeTruthy();
    expect(service.isVisiblePolity('mamluk-dynasty')).toBeFalsy();
    expect((await service.searchAll('Mamluk')).some(result => result.slug === 'mamluk-dynasty')).toBeFalsy();
    expect((await service.searchAll('Tughlaq')).find(result => result.slug === 'tughlaq-dynasty')?.kindLabel).toBe('Dynasty');
    isDevMode.set(true);
    expect(service.getPolityChildren('delhi-sultanate').every(item => service.isVisiblePolity(item.slug))).toBeTruthy();
    expect((await service.searchAll('Mamluk')).some(result => result.slug === 'mamluk-dynasty')).toBeTruthy();
  });

  it('aggregates descendant articles in the Rajputs list while keeping sibling kingdoms separate', async () => {
    articles = [
      { slug: 'mewar-story', polity: 'mewar', tags: [] },
      { slug: 'marwar-story', polity: 'marwar', tags: [] },
      { slug: 'rajput-overview', polity: 'rajputs', tags: [] },
      { slug: 'unrelated-story', polity: 'ahom', tags: [] },
    ];
    expect((await service.getArticlesForPolity('mewar')).map(article => article.slug)).toEqual(['mewar-story']);
    expect((await service.getArticlesForPolity('marwar')).map(article => article.slug)).toEqual(['marwar-story']);
    expect(await service.getArticleCountForPolity('rajputs')).toBe(3);
    expect((await service.getArticlesForPolity('rajputs')).some(article => article.slug === 'unrelated-story')).toBeFalsy();
  });

  it('hides empty kingdoms from public navigation and search, and reveals them in dev mode', async () => {
    articles = [{ slug: 'mewar-story', polity: 'mewar', tags: [], themes: [], personalities: [] }];
    expect(service.isVisiblePolity('rajputs')).toBeTruthy();
    expect(service.isVisiblePolity('mewar')).toBeTruthy();
    expect(service.isVisiblePolity('marwar')).toBeFalsy();
    expect((await service.searchAll('Marwar')).some(result => result.slug === 'marwar')).toBeFalsy();
    isDevMode.set(true);
    expect(service.isVisiblePolity('marwar')).toBeTruthy();
    expect((await service.searchAll('Marwar')).some(result => result.slug === 'marwar')).toBeTruthy();
  });

  it('should retrieve themes and personalities', () => {
    const themes = service.getThemes();
    expect(themes.length).toBeGreaterThan(0);

    const personalities = service.getPersonalities();
    expect(personalities.length).toBeGreaterThan(0);
  });

  it('makes biography profiles discoverable before related articles are available', async () => {
    expect(service.isVisiblePersonality('mahatma-gandhi')).toBeTruthy();
    expect(service.isVisiblePersonality('unknown-person')).toBeFalsy();
    expect((await service.searchAll('Gandhi')).some(result => result.slug === 'mahatma-gandhi')).toBeTruthy();
  });

  it('should return unified search results across entities when searched', async () => {
    isDevMode.set(true);
    const results = await service.searchAll('Maurya');
    expect(results.length).toBeGreaterThan(0);
    expect(results.some(r => r.title.toLowerCase().includes('maurya'))).toBeTruthy();
  });

  it('keeps empty history categories out of public search', async () => {
    const regular = await service.searchAll('Maurya');
    expect(regular.some(result => result.kind === 'period' || result.kind === 'polity')).toBeFalsy();
    isDevMode.set(true);
    const dev = await service.searchAll('Maurya');
    expect(dev.some(result => result.kind === 'period' || result.kind === 'polity')).toBeTruthy();
  });

  it('keeps books without affiliate links out of public search', async () => {
    const pending = recommendedBooks.find(book => !book.affiliateUrl)!;
    const publicResults = await service.searchAll(pending.isbn10);
    expect(publicResults.some(result => result.kind === 'book' && result.slug === pending.isbn10)).toBeFalsy();
    isDevMode.set(true);
    const devResults = await service.searchAll(pending.isbn10);
    expect(devResults.some(result => result.kind === 'book' && result.slug === pending.isbn10)).toBeTruthy();
  });

  it('hides empty categories, keeps ancestor periods, and reveals all in dev mode', () => {
    articles = [{ period: 'lower-paleolithic', polity: undefined, themes: [], personalities: [], tags: [] }];
    expect(service.isVisiblePeriod('lower-paleolithic')).toBeTruthy();
    expect(service.isVisiblePeriod('paleolithic')).toBeTruthy();
    expect(service.isVisiblePeriod('prehistory')).toBeTruthy();
    expect(service.isVisiblePeriod('medieval')).toBeFalsy();
    expect(service.isVisibleTheme(service.getThemes()[0].slug)).toBeFalsy();
    isDevMode.set(true);
    expect(service.isVisiblePeriod('medieval')).toBeTruthy();
    expect(service.isVisibleTheme(service.getThemes()[0].slug)).toBeTruthy();
  });

  it('does not show unrelated empires from a generic Empire tag', () => {
    articles = [{ period: 'medieval', polity: 'mughal', themes: [], personalities: [], tags: ['Empire'] }];
    expect(service.isVisiblePeriod('medieval')).toBeTruthy();
    expect(service.isVisiblePeriod('early-historic')).toBeFalsy();
    expect(service.isVisiblePolity('mughal')).toBeTruthy();
    expect(service.isVisiblePolity('maurya')).toBeFalsy();
  });

  it('lists Ashoka’s guide and individual edicts on his personality page', async () => {
    articles = [
      { slug: 'ashoka-major-rock-edict-10', relatedTo: 'ashoka-edicts', personalities: ['ashoka'] },
      { slug: 'unrelated-edict', relatedTo: 'other-guide', personalities: ['other'] },
      { slug: 'ashoka-major-rock-edict-2', relatedTo: 'ashoka-edicts', personalities: ['ashoka'] },
      { slug: 'ashoka-edicts', personalities: ['ashoka'] },
      { slug: 'ashoka-major-rock-edict-1', relatedTo: 'ashoka-edicts', personalities: ['ashoka'] },
    ];

    const result = await service.getArticlesForPersonality('ashoka');
    expect(result.map(article => article.slug)).toEqual([
      'ashoka-edicts',
      'ashoka-major-rock-edict-1',
      'ashoka-major-rock-edict-2',
      'ashoka-major-rock-edict-10',
    ]);
    expect(await service.getArticleCountForPersonality('ashoka')).toBe(4);
  });

  it('lists Ashoka’s guide and edicts under the Mauryan period and polity', async () => {
    articles = [
      { slug: 'ashoka-major-rock-edict-2', period: 'mauryan', polity: 'maurya', relatedTo: 'ashoka-edicts', tags: [] },
      { slug: 'unrelated', period: 'classical', polity: 'gupta', tags: [] },
      { slug: 'ashoka-edicts', period: 'mauryan', polity: 'maurya', tags: [] },
      { slug: 'ashoka-major-rock-edict-1', period: 'mauryan', polity: 'maurya', relatedTo: 'ashoka-edicts', tags: [] },
    ];
    const expected = ['ashoka-edicts', 'ashoka-major-rock-edict-1', 'ashoka-major-rock-edict-2'];

    expect((await service.getArticlesForPeriod('mauryan')).map(article => article.slug)).toEqual(expected);
    expect((await service.getArticlesForPeriod('early-historic')).map(article => article.slug)).toEqual(expected);
    expect((await service.getArticlesForPolity('maurya')).map(article => article.slug)).toEqual(expected);
    expect(await service.getArticleCount('mauryan')).toBe(3);
    expect(await service.getArticleCountForPolity('maurya')).toBe(3);
  });
  it('lists blogs in their sections and ancestors without treating them as articles', async () => {
    const blog = {
      slug: 'continuity', period: 'mature-harappan', themes: ['indigenous-aryanism-out-of-india-theory'],
      personalities: [], tags: [],
    } as any;
    blogs = [blog];
    expect((await service.getBlogsForSection('period', 'indus-valley')).map(post => post.slug)).toEqual(['continuity']);
    expect((await service.getBlogsForSection('theme', 'indigenous-aryanism-out-of-india-theory')).map(post => post.slug)).toEqual(['continuity']);
    expect(await service.getBlogCountForSection('period', 'mature-harappan')).toBe(1);
    expect(service.getSectionsForBlog(blog).map(link => link.route.join('/'))).toEqual([
      '/period/indus-valley', '/period/mature-harappan', '/theme/indigenous-aryanism-out-of-india-theory',
    ]);
    expect(await service.getArticleCount('indus-valley')).toBe(0);
    expect(service.isVisiblePeriod('indus-valley')).toBeTruthy();
    expect(service.isVisibleTheme('indigenous-aryanism-out-of-india-theory')).toBeTruthy();
    expect(await service.getBlogsForSection('period', 'prehistory')).toEqual([]);
    expect(service.isVisibleTheme('the-vedas')).toBeFalsy();
  });

  it('supports polity and personality memberships while respecting draft visibility and slug collisions', async () => {
    const article = { slug: 'shared-slug', period: 'mauryan', themes: [], personalities: [], tags: [] } as any;
    const blog = { slug: 'shared-slug', polity: 'mewar', themes: [], personalities: ['shivaji'], tags: [], draft: true } as any;
    articles = [article];
    blogs = [blog];
    expect(service.isVisiblePolity('mewar')).toBeFalsy();
    expect(await service.getBlogsForSection('polity', 'rajputs')).toEqual([]);
    isDevMode.set(true);
    expect((await service.getBlogsForSection('polity', 'rajputs')).map(post => post.slug)).toEqual(['shared-slug']);
    expect((await service.getBlogsForSection('personality', 'shivaji')).length).toBe(1);
    expect(service.getSectionsForBlog(blog).map(link => link.route.join('/'))).toEqual([
      '/polity/rajputs', '/polity/mewar', '/personality/shivaji',
    ]);
    expect(service.getSectionsForArticle(article).map(link => link.route.join('/'))).toEqual(['/period/early-historic', '/period/mauryan']);
  });

  it('shows english-only geological periods only in English dev mode until localized or populated', () => {
    expect(service.isVisiblePeriod('journey-of-india')).toBeFalsy();
    isDevMode.set(true);
    expect(service.isVisiblePeriod('journey-of-india')).toBeTruthy();
    expect(service.isVisiblePeriod('gondwana-breakup')).toBeTruthy();
    const hindiInjector = Injector.create({
      providers: [
        { provide: ArticleService, useValue: { whenReady: async () => {}, allArticles: () => [], search: async () => [], getBySlug: () => undefined } },
        { provide: BlogService, useValue: { whenReady: async () => {}, allPosts: () => [] } },
        { provide: LocaleService, useValue: { language: 'hi', translate: (s: string) => s, format: (s: string) => s } },
        { provide: DevModeService, useValue: { isDevMode } },
      ],
    });
    const hindiService = runInInjectionContext(hindiInjector, () => new PeriodsService());
    expect(hindiService.isVisiblePeriod('journey-of-india')).toBeFalsy();
    expect(hindiService.isVisiblePeriod('gondwana-breakup')).toBeFalsy();
  });

});
