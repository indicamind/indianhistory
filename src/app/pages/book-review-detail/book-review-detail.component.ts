import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { recommendedBooks } from '../../data/recommended-books';
import { RecommendedBook } from '../../models/book.model';
import { LocaleService } from '../../i18n/locale.service';
import { BookReview, BookReviewsService } from '../../services/book-reviews.service';
import { DevModeService } from '../../services/dev-mode.service';
import { PageViewService } from '../../services/page-view.service';
import { WebpPipe } from '../../pipes/webp.pipe';
import { WebpFallbackDirective } from '../../directives/webp-fallback.directive';
import { AssociatedBooksComponent } from '../../components/associated-books/associated-books.component';

@Component({
  selector: 'app-book-review-detail',
  imports: [RouterLink, WebpPipe, WebpFallbackDirective, AssociatedBooksComponent],
  templateUrl: './book-review-detail.component.html',
  styleUrl: './book-review-detail.component.css',
})
export class BookReviewDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly reviews = inject(BookReviewsService);
  private readonly pageViews = inject(PageViewService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  readonly locale = inject(LocaleService);
  readonly devMode = inject(DevModeService);
  private lastCountedSlug: string | null = null;

  readonly loading = signal(true);
  readonly notFound = signal(false);
  readonly book = signal<RecommendedBook | null>(null);
  readonly review = signal<BookReview | null>(null);

  readonly sections = computed(() => {
    const r = this.review();
    if (!r) return { part1: '', part2: '', part3: '' };
    const [first, second] = r.bookInsertionOffsets ?? [r.html.length, r.html.length];
    const safeFirst = Math.max(0, Math.min(first, r.html.length));
    const safeSecond = Math.max(safeFirst, Math.min(second, r.html.length));
    return {
      part1: r.html.slice(0, safeFirst),
      part2: r.html.slice(safeFirst, safeSecond),
      part3: r.html.slice(safeSecond),
    };
  });

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug') ?? '';
      void this.load(slug);
    });
  }

  private async load(slugOrIsbn: string): Promise<void> {
    this.loading.set(true);
    this.notFound.set(false);
    try {
      const review = await this.reviews.getReview(slugOrIsbn);
      const foundBook = review ? (recommendedBooks.find((b) => b.isbn10 === review.isbn10) ?? null) : null;
      this.book.set(foundBook);
      if (!foundBook || !review) {
        this.review.set(null);
        this.notFound.set(true);
        return;
      }
      if (slugOrIsbn !== review.slug) {
        await this.router.navigate(['/book-reviews', review.slug], {
          replaceUrl: true,
          queryParamsHandling: 'preserve',
        });
        return;
      }
      this.review.set(review);
      if (review.slug !== this.lastCountedSlug) {
        this.lastCountedSlug = review.slug;
        this.pageViews.record(review.slug);
      }
      this.title.setTitle(`${foundBook.title} — ${this.locale.navigation.books} | ${this.locale.translate('Indian and World History')}`);
      this.meta.updateTag({ name: 'description', content: review.summary || foundBook.description });
    } catch {
      this.notFound.set(true);
    } finally {
      this.loading.set(false);
    }
  }
}
