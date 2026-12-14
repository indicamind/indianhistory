import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LocaleService } from '../i18n/locale.service';

export interface BookReviewSummary {
  isbn10: string;
  slug: string;
  title: string;
  author: string;
  readingMinutes: number;
  wordCount: number;
  summary: string;
  viewCount?: number;
}

export interface BookReview extends BookReviewSummary {
  html: string;
  bookInsertionOffsets?: [number, number];
}

@Injectable({ providedIn: 'root' })
export class BookReviewsService {
  private readonly http = inject(HttpClient);
  private readonly locale = inject(LocaleService);
  private indexPromise?: Promise<Record<string, BookReviewSummary>>;
  private readonly reviewCache = new Map<string, Promise<BookReview>>();

  getIndex(): Promise<Record<string, BookReviewSummary>> {
    this.indexPromise ??= firstValueFrom(
      this.http.get<Record<string, BookReviewSummary>>(this.locale.generatedAssetsBase + 'book-reviews.json')
    ).catch((error) => {
      this.indexPromise = undefined;
      throw error;
    });
    return this.indexPromise;
  }

  async getReview(slugOrIsbn: string): Promise<BookReview | undefined> {
    const index = await this.getIndex();
    const summary = index[slugOrIsbn] ?? Object.values(index).find((item) => item.slug === slugOrIsbn);
    if (!summary) return undefined;
    let request = this.reviewCache.get(summary.slug);
    if (!request) {
      request = firstValueFrom(
        this.http.get<BookReview>(this.locale.generatedAssetsBase + 'book-reviews/' + summary.slug + '.json')
      ).catch((error) => {
        this.reviewCache.delete(summary.slug);
        throw error;
      });
      this.reviewCache.set(summary.slug, request);
    }
    return request;
  }
}
