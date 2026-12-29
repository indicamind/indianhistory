import { Component, DestroyRef, computed, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { SearchResult } from '../../models/article.model';
import { ArticleService } from '../../services/article.service';
import { PeriodsService } from '../../services/periods.service';
import { LocaleService } from '../../i18n/locale.service';
import { DevModeService } from '../../services/dev-mode.service';
import { ScriptureSearchService } from '../../services/scripture-search.service';
import { SeoService } from '../../services/seo.service';

const SEARCH_DEBOUNCE_MS = 300;

type SearchFilter = 'all' | 'article' | 'book' | 'period' | 'theme' | 'personality' | 'empire' | 'kingdom' | 'dynasty' | 'scripture';

interface SearchFilterOption {
  label: string;
  value: SearchFilter;
}

const FILTER_OPTIONS: SearchFilterOption[] = [
  { label: 'All', value: 'all' },
  { label: 'Articles', value: 'article' },
  { label: 'Books', value: 'book' },
  { label: 'Scriptures', value: 'scripture' },
  { label: 'Periods', value: 'period' },
  { label: 'Themes', value: 'theme' },
  { label: 'Personalities', value: 'personality' },
  { label: 'Empires', value: 'empire' },
  { label: 'Kingdoms', value: 'kingdom' },
  { label: 'Dynasties', value: 'dynasty' },
];

@Component({
  selector: 'app-search',
  imports: [FormsModule, RouterLink],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
})
export class SearchComponent implements OnInit {
  private readonly articles = inject(ArticleService);
  private readonly periods = inject(PeriodsService);
  private readonly scriptures = inject(ScriptureSearchService);
  readonly locale = inject(LocaleService);
  readonly devMode = inject(DevModeService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService, { optional: true });
  private readonly destroyRef = inject(DestroyRef);
  private readonly searchInput$ = new Subject<string>();

  query = this.route.snapshot.queryParamMap.get('q') ?? '';
  readonly filters = computed(() => FILTER_OPTIONS.filter(option => this.filterHasContent(option.value)).map(option => ({
    ...option,
    label: option.value === 'book' ? this.locale.navigation.books
      : option.value === 'kingdom' ? this.locale.navigation.kingdoms
      : this.locale.translate(option.label),
  })));
  readonly activeFilter = signal<SearchFilter>('all');
  readonly results = signal<SearchResult[]>([]);
  readonly filteredResults = computed(() => this.results().filter(result =>
    (this.devMode.isDevMode() || result.kind !== 'book' || !result.affiliatePending)
    && (!result.draft || (this.devMode.isDevMode() && this.locale.language==='en')) && this.matchesFilter(result)
  ));
  readonly loading = signal(true);
  readonly searched = signal(false);
  readonly searching=signal(false);
  readonly scriptureSearchFailed=signal(false);
  private searchVersion=0;

  async ngOnInit(): Promise<void> {
    const initialQueryFromUrl = this.route.snapshot.queryParamMap.get('q') ?? '';
    // Ensure the article index (and any future async data) is ready before first search
    await this.articles.whenReady();
    this.loading.set(false);
    this.seo?.update({
      title: this.locale.translate('Search'),
      description: 'Search articles, scriptures, periods, empires, kingdoms, themes, personalities, and books across India History.',
      canonicalPath: 'search',
      robots: 'noindex, follow',
    });

    this.activeFilter.set(this.toFilter(this.route.snapshot.queryParamMap.get('type')));
    this.applySearch();

    this.searchInput$
      .pipe(
        debounceTime(SEARCH_DEBOUNCE_MS),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((value) => {
        this.query = value;
        this.applySearch();
        void this.updateUrl();
      });

    let lastQueryFromUrl = initialQueryFromUrl;
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        const fromUrl = params.get('q') ?? '';
        const filterFromUrl = this.toFilter(params.get('type'));
        if (filterFromUrl !== this.activeFilter()) {
          this.activeFilter.set(filterFromUrl);
        }
        // A repeated URL emission must not replace text entered since navigation.
        if (fromUrl !== lastQueryFromUrl) {
          lastQueryFromUrl = fromUrl;
          if (fromUrl !== this.query) {
            this.query = fromUrl;
            this.applySearch();
          }
        }
      });
  }

  onQueryInput(value: string): void {
    this.query = value;
    this.searchInput$.next(value);
  }

  submit(): void {
    this.applySearch();
    void this.updateUrl();
  }

  setFilter(filter: SearchFilter): void {
    this.activeFilter.set(filter);
    void this.updateUrl();
  }

  private applySearch(): void {
    this.searched.set(this.query.trim().length > 0);
    const currentQuery = this.query;
    const version=++this.searchVersion;
    this.searching.set(!!currentQuery.trim());this.scriptureSearchFailed.set(false);
    const verses=this.scriptures.search(currentQuery).catch(()=>{
      if(version===this.searchVersion)this.scriptureSearchFailed.set(true);
      return [];
    });
    void Promise.all([this.periods.searchAll(currentQuery),verses]).then(([res,hits]) => {
      if (this.query === currentQuery && version===this.searchVersion) {
        this.results.set([...res,...hits.map(hit=>this.scriptures.result(hit))]);
        this.searching.set(false);
      }
    });
  }

  private updateUrl(): Promise<boolean> {
    return this.router.navigate(['/search'], {
      queryParams: {
        q: this.query.trim() || null,
        type: this.activeFilter() === 'all' ? null : this.activeFilter(),
      },
      replaceUrl: true,
    });
  }

  private toFilter(value: string | null): SearchFilter {
    return this.filters().some(option => option.value === value) ? (value as SearchFilter) : 'all';
  }

  private filterHasContent(value: SearchFilter): boolean {
    if (this.devMode.isDevMode()) return true;
    if (value === 'all' || value === 'book' || value === 'scripture') return true;
    if (value === 'article') return this.articles.allArticles().length > 0;
    if (value === 'period') return this.periods.getAll().some(period => this.periods.isVisiblePeriod(period.slug));
    if (value === 'theme') return this.periods.getThemes().some(theme => this.periods.isVisibleTheme(theme.slug));
    if (value === 'personality') return this.periods.getPersonalities().some(person => this.periods.isVisiblePersonality(person.slug));
    if (value === 'empire') return this.periods.getEmpires().some(polity => this.periods.isVisiblePolity(polity.slug));
    if (value === 'dynasty') return this.periods.getPolities().some(polity => polity.kind === 'dynasty' && this.periods.isVisiblePolity(polity.slug));
    return this.periods.getRegionalKingdoms().some(polity => this.periods.isVisiblePolity(polity.slug));
  }

  private matchesFilter(result: SearchResult): boolean {
    const filter = this.activeFilter();
    if (filter === 'all') return true;
    if (filter === 'empire') return result.kind === 'polity' && this.periods.getPolityBySlug(result.slug)?.kind === 'empire';
    if (filter === 'kingdom') return result.kind === 'polity' && this.periods.getPolityBySlug(result.slug)?.kind === 'regional-kingdom';
    if (filter === 'dynasty') return result.kind === 'polity' && this.periods.getPolityBySlug(result.slug)?.kind === 'dynasty';
    return result.kind === filter;
  }
}
