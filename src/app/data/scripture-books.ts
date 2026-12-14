import { RecommendedBook } from '../models/book.model';

/** Affiliate short links rotated across Bhagavad Gita chapters and verse intervals. */
export const gitaAffiliateUrls = [
  'https://link.amazon/B0jcYVPdJ',
  'https://link.amazon/B0f5YAMZw',
  'https://link.amazon/B00cGx6Wl',
  'https://link.amazon/B0bOEw6Up',
  'https://link.amazon/B0aNdVXKq',
] as const;

export const SCRIPTURE_BOOK_VERSE_INTERVAL = 25;
export const GITA_BOOK_VERSE_INTERVAL = SCRIPTURE_BOOK_VERSE_INTERVAL;

const gitaBookCatalog: RecommendedBook[] = [
  {
    title: 'Bhagavad Gita As It Is',
    author: 'A. C. Bhaktivedanta Swami Prabhupada',
    description: 'An English translation and commentary on the Bhagavad Gita by A. C. Bhaktivedanta Swami Prabhupada.',
    amazonUrl: 'https://www.amazon.in/dp/B0D8BMZFSW',
    affiliateUrl: gitaAffiliateUrls[0],
    sourceUrl: 'https://www.bbt.org/book/en-bg',
    linkVerifiedOn: '2026-11-27',
    linkVerification: 'amazon',
    imageUrl: 'assets/media/books/bhagavad-gita-as-it-is.jpg',
    imageAlt: 'Cover of Bhagavad Gita As It Is by A. C. Bhaktivedanta Swami Prabhupada',
    format: 'Hardcover',
    isbn10: 'B0D8BMZFSW',
  },
  {
    title: 'Gita Sadhak Sanjivani',
    author: 'Swami Ramsukhdas Ji',
    description: 'Gita Press Gorakhpur’s detailed Hindi commentary on the Bhagavad Gita by Swami Ramsukhdas Ji.',
    amazonUrl: 'https://www.amazon.in/dp/B01GVF6KE2',
    affiliateUrl: gitaAffiliateUrls[1],
    linkVerifiedOn: '2026-12-14',
    linkVerification: 'amazon',
    imageUrl: 'assets/media/books/gita-sadhak-sanjivani.jpg',
    imageAlt: 'Cover of Gita Sadhak Sanjivani by Swami Ramsukhdas Ji',
    format: 'Hardcover',
    isbn10: 'B01GVF6KE2',
  },
  {
    title: 'The Bhagavad Gita',
    author: 'Eknath Easwaran',
    description: 'Eknath Easwaran’s classic English translation with chapter introductions and spiritual commentary.',
    amazonUrl: 'https://www.amazon.in/dp/818495090X',
    affiliateUrl: gitaAffiliateUrls[2],
    linkVerifiedOn: '2026-12-14',
    linkVerification: 'amazon',
    imageUrl: 'assets/media/books/bhagavad-gita-eknath-easwaran.jpg',
    imageAlt: 'Cover of The Bhagavad Gita by Eknath Easwaran',
    format: 'Paperback',
    isbn10: '818495090X',
  },
  {
    title: 'The Gita for Gen Z: Clarity in Chaos',
    author: 'Rania Sen',
    description: 'Timeless wisdom from the Bhagavad Gita presented for modern readers seeking clarity and purpose.',
    amazonUrl: 'https://www.amazon.in/dp/0143482386',
    affiliateUrl: gitaAffiliateUrls[3],
    linkVerifiedOn: '2026-12-14',
    linkVerification: 'amazon',
    imageUrl: 'assets/media/books/the-gita-for-gen-z.jpg',
    imageAlt: 'Cover of The Gita for Gen Z: Clarity in Chaos by Rania Sen',
    format: 'Paperback',
    isbn10: '0143482386',
  },
  {
    title: 'Bhagavad Gita for Children',
    author: 'Sudha Gupta',
    description: 'An accessible retelling of the Bhagavad Gita’s core teachings for young readers.',
    amazonUrl: 'https://www.amazon.in/dp/8131942473',
    affiliateUrl: gitaAffiliateUrls[4],
    linkVerifiedOn: '2026-12-14',
    linkVerification: 'amazon',
    imageUrl: 'assets/media/books/bhagavad-gita-for-children.jpg',
    imageAlt: 'Cover of Bhagavad Gita for Children by Sudha Gupta',
    format: 'Paperback',
    isbn10: '8131942473',
  },
];

/** Returns the Gita book card for the given chapter/verse slot. */
export function gitaBooksForSlot(slot: number): RecommendedBook[] {
  const index = ((Math.trunc(slot) % gitaBookCatalog.length) + gitaBookCatalog.length) % gitaBookCatalog.length;
  return [gitaBookCatalog[index]];
}

/** Returns only the books directly associated with the given scripture slug. */
export function scriptureBookPool(slug: string): RecommendedBook[] {
  if (slug === 'bhagavad-gita') {
    return gitaBookCatalog;
  }
  return [];
}

/** Book selected for the Scriptures library and Bhagavad Gita overview. */
export const gitaBooks: RecommendedBook[] = gitaBooksForSlot(0);
