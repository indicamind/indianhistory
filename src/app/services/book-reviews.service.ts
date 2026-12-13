import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LocaleService } from '../i18n/locale.service';

export interface BookReviewSummary {
  isbn10: string;
  title: string;
  author: string;
  readingMinutes: number;
  wordCount: number;
  summary: string;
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

  async getReview(isbn10: string): Promise<BookReview | undefined> {
    const index = await this.getIndex();
    if (!index[isbn10]) return undefined;
    let request = this.reviewCache.get(isbn10);
    if (!request) {
      request = firstValueFrom(
        this.http.get<BookReview>(this.locale.generatedAssetsBase + 'book-reviews/' + isbn10 + '.json')
      ).catch((error) => {
        this.reviewCache.delete(isbn10);
        throw error;
      });
      this.reviewCache.set(isbn10, request);
    }
    return request;
  }
}
