import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { recommendedBooks } from '../../data/recommended-books';
import { RecommendedBook } from '../../models/book.model';
import { LocaleService } from '../../i18n/locale.service';
import { BookReview, BookReviewsService } from '../../services/book-reviews.service';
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
  private readonly reviews = inject(BookReviewsService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  readonly locale = inject(LocaleService);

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
      const isbn = params.get('isbn') ?? '';
      void this.load(isbn);
    });
  }

  private async load(isbn: string): Promise<void> {
    this.loading.set(true);
    this.notFound.set(false);
    const foundBook = recommendedBooks.find((b) => b.isbn10 === isbn) ?? null;
    this.book.set(foundBook);
    try {
      const review = await this.reviews.getReview(isbn);
      if (!foundBook || !review) {
        this.review.set(null);
        this.notFound.set(true);
        return;
      }
      this.review.set(review);
      this.title.setTitle(`${foundBook.title} — ${this.locale.navigation.books} | ${this.locale.translate('Indian and World History')}`);
      this.meta.updateTag({ name: 'description', content: review.summary || foundBook.description });
    } catch {
      this.notFound.set(true);
    } finally {
      this.loading.set(false);
    }
  }
}
