import { DatePipe } from '@angular/common';
import { Component, DestroyRef, computed, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArticleSummary } from '../../models/article.model';
import { BlogPost } from '../../models/blog.model';
import { ArticleService } from '../../services/article.service';
import { PeriodsService } from '../../services/periods.service';
import { Period, Personality, Polity, Theme } from '../../data/periods';
import { LocaleService } from '../../i18n/locale.service';
import { articleRoute } from '../../utils/article-route';
import { ArticleSectionLinksComponent } from '../../components/article-section-links/article-section-links.component';
import { PersonalityProfileComponent } from '../../components/personality-profile/personality-profile.component';
import { PersonalityProfile } from '../../services/personality-profiles.service';
import { ThemeStoriesService } from '../../services/theme-stories.service';
import { JourneyOfIndiaComponent } from '../../components/journey-of-india/journey-of-india.component';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-period-detail',
  imports: [RouterLink, DatePipe, ArticleSectionLinksComponent, PersonalityProfileComponent, JourneyOfIndiaComponent],
  templateUrl: './period-detail.component.html',
  styleUrl: './period-detail.component.css',
})
export class PeriodDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly periodsService = inject(PeriodsService);
  private readonly articlesService = inject(ArticleService);
  private readonly themeStories = inject(ThemeStoriesService);
  private readonly seo = inject(SeoService, { optional: true });
  readonly locale = inject(LocaleService);
  readonly articleRoute = articleRoute;
  private readonly destroyRef = inject(DestroyRef);

  readonly period = signal<Period | null>(null);
  readonly polity = signal<Polity | null>(null);
  readonly theme = signal<Theme | null>(null);
  readonly themeProfile = signal<PersonalityProfile | null>(null);
  readonly personality = signal<Personality | null>(null);
  readonly parent = signal<Period | null>(null);
  readonly children = signal<(Period | Polity | Theme)[]>([]);
  readonly hasDynasties = computed(() => this.children().some(child => 'kind' in child && child.kind === 'dynasty'));
  readonly visibleChildren = computed(() => this.children().filter(child => this.isPolity()
    ? this.periodsService.isVisiblePolity(child.slug) : this.isTheme()
      ? this.periodsService.isVisibleTheme(child.slug) : this.periodsService.isVisiblePeriod(child.slug)));
  readonly articles = signal<ArticleSummary[]>([]);
  readonly blogs = signal<BlogPost[]>([]);
  readonly childCounts = signal<Record<string, number>>({});
  readonly childBlogCounts = signal<Record<string, number>>({});
  readonly loading = signal(true);
  readonly notFound = signal(false);
  readonly isPolity = signal(false);
  readonly isTheme = signal(false);
  readonly isPersonality = signal(false);
  readonly visible = computed(() => {
    const period = this.period();
    if (period) return this.periodsService.isVisiblePeriod(period.slug);
    const polity = this.polity();
    if (polity) return this.periodsService.isVisiblePolity(polity.slug);
    const theme = this.theme();
    if (theme) return !!this.themeProfile()?.story || this.periodsService.isVisibleTheme(theme.slug);
    const personality = this.personality();
    return personality ? this.periodsService.isVisiblePersonality(personality.slug) : false;
  });

  readonly backRoute = signal<any>(['/']);
  readonly backFragment = signal<string | undefined>(undefined);
  readonly backText = signal<string>(this.locale.translate('← Back to home'));
  readonly blogQueryParams = computed(() => ({
    lang: this.locale.language,
    ...(this.theme() ? { fromTheme: this.theme()!.slug }
      : this.polity() ? { fromPolity: this.polity()!.slug }
      : this.personality() ? { fromPersonality: this.personality()!.slug }
      : this.period() ? { fromPeriod: this.period()!.slug } : {}),
  }));

  kindLabel(): string {
    const source = this.isPolity()
      ? (this.polity()?.kind === 'dynasty' ? 'Dynasty' : this.polity()?.kind === 'empire' ? 'Empire' : 'Kingdom')
      : this.isTheme() ? 'Theme' : this.isPersonality() ? 'Personality' : 'Period';
    const label = this.locale.translate(source);
    return this.locale.language === 'en' ? label.toLowerCase() : label;
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(async (params) => {
      const slug = params.get('slug') ?? '';
      await this.loadPeriod(slug);
    });
  }

  private async loadPeriod(slug: string): Promise<void> {
    this.loading.set(true);
    this.notFound.set(false);
    this.isPolity.set(false);
    this.isTheme.set(false);
    this.isPersonality.set(false);
    this.period.set(null);
    this.polity.set(null);
    this.theme.set(null);
    this.themeProfile.set(null);
    this.personality.set(null);
    this.children.set([]);
    this.childCounts.set({});
    this.childBlogCounts.set({});
    this.articles.set([]);
    this.blogs.set([]);

    await this.articlesService.whenReady();

    // Check if we arrived here directly from the search page
    const fromSearch = !!this.route.snapshot.queryParamMap.get('fromSearch');

    // Try as broad period first
    let p = this.periodsService.getBySlug(slug);
    if (p) {
      this.period.set(p);
      this.children.set(p.children ?? []);
      this.isPolity.set(false);

      const arts = await this.periodsService.getArticlesForPeriod(slug);
      this.articles.set(arts);

      const counts: Record<string, number> = {};
      for (const child of p.children ?? []) {
        counts[child.slug] = await this.periodsService.getArticleCount(child.slug);
      }
      this.childCounts.set(counts);

      const parentPeriod = this.periodsService.getParent(slug);
      if (parentPeriod) {
        this.backRoute.set(['/period', parentPeriod.slug]);
        this.backFragment.set(undefined);
        this.backText.set(`${this.locale.translate('← Back to')} ${parentPeriod.name}`);
      } else {
        this.backRoute.set(['/']);
        this.backFragment.set(undefined);
        this.backText.set(this.locale.translate('← Back to home'));
      }
    } else {
      // Try as specific polity / empire / kingdom
      const pol = this.periodsService.getPolityBySlug(slug);
      if (pol) {
        this.polity.set(pol);
        this.isPolity.set(true);
        this.isTheme.set(false);
        const children = this.periodsService.getPolityChildren(slug);
        this.children.set(children);

        const arts = await this.periodsService.getArticlesForPolity(slug);
        this.articles.set(arts);
        const counts = await Promise.all(children.map(async child =>
          [child.slug, await this.periodsService.getArticleCountForPolity(child.slug)] as const));
        this.childCounts.set(Object.fromEntries(counts));

        // Context-aware up-navigation: back to the correct section on the home page
        // (not a broad period view, and not always the old combined "Empires & Kingdoms").
        const parent = this.periodsService.getPolityParent(slug);
        if (parent) {
          this.backRoute.set(['/polity', parent.slug]);
          this.backFragment.set(undefined);
          this.backText.set(`${this.locale.translate('← Back to')} ${parent.name}`);
        } else if (pol.kind === 'empire') {
          this.backRoute.set(['/']);
          this.backFragment.set('empires');
          this.backText.set(this.locale.translate('← Back to Empires'));
        } else {
          this.backRoute.set(['/']);
          this.backFragment.set('regional-kingdoms');
          this.backText.set(this.locale.translate('← Back to Kingdoms'));
        }
      } else {
        // Try as a cross-period theme
        const theme = this.periodsService.getThemeBySlug(slug);
        if (theme) {
          this.theme.set(theme);
          this.isTheme.set(true);
          const children = this.periodsService.getThemeChildren(slug);
          this.children.set(children);

          const [arts, profile] = await Promise.all([
            this.periodsService.getArticlesForTheme(slug), this.themeStories.get(slug),
          ]);
          if (!this.isTheme() || this.theme()?.slug !== slug) return;
          this.articles.set(arts);
          this.themeProfile.set(profile || null);
          const counts = await Promise.all(children.map(async child =>
            [child.slug, await this.periodsService.getArticleCountForTheme(child.slug)] as const));
          this.childCounts.set(Object.fromEntries(counts));

          const parent = this.periodsService.getThemeParent(slug);
          this.backRoute.set(parent ? ['/theme', parent.slug] : ['/']);
          this.backFragment.set(parent ? undefined : 'themes');
          this.backText.set(parent ? `${this.locale.translate('← Back to')} ${parent.name}` : this.locale.translate('← Back to Themes'));
        } else {
          // Try as a historical personality
          const personality = this.periodsService.getPersonalityBySlug(slug);
          if (personality) {
            this.personality.set(personality);
            this.isPersonality.set(true);
            this.children.set([]);

            const arts = await this.periodsService.getArticlesForPersonality(slug);
            this.articles.set(arts);
            this.childCounts.set({});

            this.backRoute.set(['/']);
            this.backFragment.set('personalities');
            this.backText.set(this.locale.translate('← Back to Personalities'));
          } else {
            this.notFound.set(true);
          }
        }
      }
    }

    if (!this.notFound()) {
      const kind = this.isPolity() ? 'polity' : this.isTheme() ? 'theme' : this.isPersonality() ? 'personality' : 'period';
      const blogs = await this.periodsService.getBlogsForSection(kind, slug);
      const entity = this.period() || this.polity() || this.theme() || this.personality();
      if (entity?.slug !== slug) return;
      this.blogs.set(blogs);
      const childKind = this.isPolity() ? 'polity' : this.isTheme() ? 'theme' : 'period';
      const counts = await Promise.all(this.children().map(async child =>
        [child.slug, await this.periodsService.getBlogCountForSection(childKind, child.slug)] as const));
      if (entity !== (this.period() || this.polity() || this.theme() || this.personality())) return;
      this.childBlogCounts.set(Object.fromEntries(counts));
    }

    // If the user came via search, prefer "back to search" over the normal hierarchy back
    if (fromSearch) {
      this.backRoute.set(['/search']);
      this.backFragment.set(undefined);
      this.backText.set(this.locale.translate('← Back to search'));
    }

    this.loading.set(false);
    const ent = this.period() || this.polity() || this.theme() || this.personality();
    if (!this.notFound() && this.visible() && ent) {
      const kind = this.isPolity() ? 'polity' : this.isTheme() ? 'theme' : this.isPersonality() ? 'personality' : 'period';
      const canonical = `${kind}/${ent.slug}`;
      const canonicalUrl = this.seo?.localizedCanonicalUrl(canonical);
      this.seo?.update({
        title: ent.name,
        description: ent.description || ent.shortDescription,
        canonicalPath: canonical,
        type: 'website',
        image: ent.slug === 'journey-of-india' ? 'assets/media/images/india-geo-tibet-himalaya-plain-modis.jpg' : undefined,
        imageAlt: ent.slug === 'journey-of-india' ? 'NASA MODIS satellite view of the Tibetan Plateau, Himalayas, and Indo-Gangetic Plain.' : undefined,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              name: ent.name,
              description: ent.description || ent.shortDescription,
              url: canonicalUrl,
              inLanguage: this.locale.language,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: this.locale.translate('India History'), item: this.seo?.localizedCanonicalUrl('') },
                { '@type': 'ListItem', position: 2, name: ent.name, item: canonicalUrl },
              ],
            },
          ],
        },
      });
    } else if (this.notFound()) {
      this.seo?.update({ title: 'Period not found', canonicalPath: `period/${slug}`, robots: 'noindex, follow' });
    }
  }
}
