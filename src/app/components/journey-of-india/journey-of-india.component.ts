import { Component, HostListener, Input, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleSummary } from '../../models/article.model';
import { LocaleService } from '../../i18n/locale.service';
import { articleRoute } from '../../utils/article-route';
import { JOURNEY_CHAPTERS, JOURNEY_STORY_COPY, JourneyImage } from '../../data/journey-story';

@Component({
  selector: 'app-journey-of-india',
  imports: [RouterLink],
  templateUrl: './journey-of-india.component.html',
  styleUrls: ['./journey-of-india.component.css', './journey-of-india.sections.css'],
})
export class JourneyOfIndiaComponent {
  @Input() articles: ArticleSummary[] = [];

  readonly locale = inject(LocaleService);
  readonly articleRoute = articleRoute;
  readonly copy = JOURNEY_STORY_COPY;
  readonly chapters = JOURNEY_CHAPTERS;
  readonly activeImage = signal<JourneyImage | null>(null);

  readonly articleMap = computed(() => {
    const map = new Map<string, ArticleSummary>();
    for (const article of this.articles) {
      map.set(article.slug, article);
    }
    return map;
  });

  articleBySlug(slug: string): ArticleSummary | undefined {
    return this.articleMap().get(slug);
  }

  articleLink(slug: string): string[] {
    const found = this.articleBySlug(slug);
    return found ? articleRoute(found) : ['/article', slug];
  }

  articleThumb(slug: string): string | null {
    return this.articleBySlug(slug)?.thumbnail?.src ?? null;
  }

  articleTitle(slug: string): string {
    return this.articleBySlug(slug)?.title ?? slug;
  }

  articleExcerpt(slug: string): string {
    return this.articleBySlug(slug)?.excerpt ?? '';
  }

  scrollToChapter(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  openImage(image: JourneyImage): void {
    this.activeImage.set(image);
  }

  closeImage(): void {
    this.activeImage.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.activeImage()) this.closeImage();
  }
}
