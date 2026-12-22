import { Injector, runInInjectionContext, signal } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { NavigationStart, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { ArticleService } from './services/article.service';
import { DevModeService } from './services/dev-mode.service';
import { LocaleService } from './i18n/locale.service';
import { PeriodsService } from './services/periods.service';
import { BlogService } from './services/blog.service';
import { recommendedBooks } from './data/recommended-books';
import { BookRecommendationsService } from './services/book-recommendations.service';
import { LearnSanskritService } from './services/learn-sanskrit.service';

describe('AppComponent', () => {
  let component: AppComponent;
  let isDevMode: ReturnType<typeof signal<boolean>>;
  let mockArticles: any;
  let mockBlogs: any;

  beforeEach(() => {
    isDevMode = signal(false);
    const mockViewportScroller = {
      setOffset: () => {},
    };
    const mockRouter = {
      url: '/',
      navigated: true,
      events: {
        subscribe: () => ({ unsubscribe: () => {} }),
      },
    };
    mockArticles = {
      whenReady: async () => {},
      getBySlug: () => null,
      hasWorldHistoryStories: () => false,
    };
    mockBlogs = { allPosts: () => [], whenReady: async () => {}, getBySlug: () => null };
    const mockDevMode = {
      isDevMode,
    };
    const mockLocale = {
      language: 'en',
      translate: (s: string) => s,
      translateDocument: () => {},
    };

    const injector = Injector.create({
      providers: [
        { provide: ViewportScroller, useValue: mockViewportScroller },
        { provide: Router, useValue: mockRouter },
        { provide: ArticleService, useValue: mockArticles },
        BookRecommendationsService,
        { provide: DevModeService, useValue: mockDevMode },
        { provide: LocaleService, useValue: mockLocale },
        { provide: PeriodsService, useValue: {} },
        { provide: BlogService, useValue: mockBlogs },
        { provide: LearnSanskritService, useValue: { available: () => false, course: () => null } },
      ],
    });

    component = runInInjectionContext(injector, () => new AppComponent());
  });

  it('should initialize with menu closed', () => {
    expect(component.menuOpen()).toBeFalsy();
  });

  it('keeps scripture navigation instant, including after smooth home-section navigation',()=>{
    const router=(component as any).router;
    router.url='/';
    (component as any).setSectionScrollBehavior(new NavigationStart(1,'/#themes'));
    expect(document.documentElement.classList.contains('smooth-section-navigation')).toBeTruthy();
    router.url='/te/scriptures/bhagavad-gita/1?dev=true';
    (component as any).setSectionScrollBehavior(new NavigationStart(2,'/te/scriptures/bhagavad-gita/1?dev=true#verse-1-2'));
    expect(document.documentElement.classList.contains('smooth-section-navigation')).toBeFalsy();
    (component as any).setSectionScrollBehavior(new NavigationStart(3,'/te/scriptures/bhagavad-gita/2#verse-2-1'));
    expect(document.documentElement.classList.contains('smooth-section-navigation')).toBeFalsy();
    (component as any).setSectionScrollBehavior(new NavigationStart(4,'/te/scriptures/bhagavad-gita/1#verse-1-1','popstate'));
    expect(document.documentElement.classList.contains('smooth-section-navigation')).toBeFalsy();
  });

  it('keeps scripture reading in the full-width reader without unrelated book placements', async () => {
    await (component as any).updateBookPlacement('/te/scriptures/bhagavad-gita/1#verse-1-1');
    expect(component.isScripturePage()).toBeTruthy();
    expect(component.highlightedBook()).toBeNull();
    await (component as any).updateBookPlacement('/article/example');
    expect(component.isScripturePage()).toBeFalsy();
  });

  it('keeps course navigation and lessons in the full-width reader', async () => {
    await (component as any).updateBookPlacement('/learn-sanskrit/vowels?dev=true&lang=en');
    expect(component.isSanskritCoursePage()).toBeTruthy();
    expect(component.highlightedBook()).toBeNull();
    await (component as any).updateBookPlacement('/learn-sanskrit');
    expect(component.isSanskritCoursePage()).toBeTruthy();
    await (component as any).updateBookPlacement('/article/example');
    expect(component.isSanskritCoursePage()).toBeFalsy();
  });

  it('uses the full-width layout on localized personality routes and restores the sidebar for articles', async () => {
    await (component as any).updateBookPlacement('/personality/rani-durgavati?lang=ar');
    expect(component.isPersonalityPage()).toBeTruthy();
    await (component as any).updateBookPlacement('/ar/article/rani-durgavati-queen-of-garha-katanga?lang=ar');
    expect(component.isPersonalityPage()).toBeFalsy();
  });

  it('hides World History navigation when there are no articles, including in dev mode', () => {
    isDevMode.set(true);
    expect(component.showWorldHistory()).toBeFalsy();
  });

  it('should toggle menu open and closed', () => {
    component.toggleMenu();
    expect(component.menuOpen()).toBeTruthy();

    component.toggleMenu();
    expect(component.menuOpen()).toBeFalsy();
  });

  it('should explicitly close menu when closeMenu is called', () => {
    component.toggleMenu();
    expect(component.menuOpen()).toBeTruthy();

    component.closeMenu();
    expect(component.menuOpen()).toBeFalsy();
  });

  it('replaces a pending sidebar book when dev mode is switched off', () => {
    const pending = recommendedBooks.find(book => !book.affiliateUrl)!;
    isDevMode.set(true);
    component.highlightedBook.set(pending);
    expect(component.displayedBook()?.isbn10).toBe(pending.isbn10);
    isDevMode.set(false);
    expect(component.displayedBook()?.affiliateUrl).toBeDefined();
    expect(component.excludedBookIsbns()).toContain(component.displayedBook()?.isbn10);
  });

  it('features an assigned Ashoka book and keeps three distinct placements', async () => {
    const books = ['0349122385', '935699322X', '0143330802'];
    mockArticles.getBySlug = (slug: string) => ({ slug, books });

    for (const slug of ['ashoka-edicts', 'ashoka-major-rock-edict-1']) {
      await (component as any).updateBookPlacement(`/hi/article/${slug}?fromPeriod=mauryan`);
      expect(books).toContain(component.displayedBook()?.isbn10);
      expect(component.displayedBook()?.affiliateUrl).toContain('tag=indiahistor01-21');
      expect([...component.excludedBookIsbns()].sort()).toEqual([...books].sort());
    }
  });

  it('features an associated book on localized blog routes and excludes the other two from general recommendations', async () => {
    const books = ['0349122385', '935699322X', '0143330802'];
    mockBlogs.getBySlug = () => ({ slug: 'ashoka-in-stone', books });
    await (component as any).updateBookPlacement('/hi/blogs/ashoka-in-stone?dev=false');
    expect(books).toContain(component.displayedBook()?.isbn10);
    expect([...component.excludedBookIsbns()].sort()).toEqual([...books].sort());
  });
});
