import { Injector, runInInjectionContext } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { BookReviewsService } from './book-reviews.service';
import { LocaleService } from '../i18n/locale.service';

describe('BookReviewsService', () => {
  it('loads book review index and fetches individual reviews', async () => {
    const requested: string[] = [];
    const index = {
      '0349122385': {
        isbn10: '0349122385',
        slug: 'ashoka-the-search-for-india',
        title: 'Ashoka: The Search for India',
        author: 'Charles Allen',
        readingMinutes: 22,
        wordCount: 4400,
        summary: 'Summary',
        viewCount: 15,
      },
    };
    const injector = Injector.create({
      providers: [
        { provide: LocaleService, useValue: { generatedAssetsBase: '/assets/generated/' } },
        {
          provide: HttpClient,
          useValue: {
            get: (url: string) => {
              requested.push(url);
              if (url.endsWith('/book-reviews.json')) return of(index);
              return of({ ...index['0349122385'], html: '<p>Review body</p>', bookInsertionOffsets: [5, 10] });
            },
          },
        },
      ],
    });
    const service = runInInjectionContext(injector, () => new BookReviewsService());
    const review = await service.getReview('ashoka-the-search-for-india');
    const byIsbn = await service.getReview('0349122385');
    expect(review?.readingMinutes).toBe(22);
    expect(review?.viewCount).toBe(15);
    expect(byIsbn?.slug).toBe('ashoka-the-search-for-india');
    expect(review?.bookInsertionOffsets).toEqual([5, 10]);
    expect(await service.getReview('missing')).toBeUndefined();
    expect(requested).toEqual([
      '/assets/generated/book-reviews.json',
      '/assets/generated/book-reviews/ashoka-the-search-for-india.json',
    ]);
  });
});
