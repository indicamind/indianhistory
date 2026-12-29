import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { LocaleService } from '../i18n/locale.service';

export const DEFAULT_SITE_URL = 'https://www.indiahistory.info/';
export const DEFAULT_DESCRIPTION =
  'Explore Indian history from deep geological time and the Stone Age through the Sindhu-Saraswati civilization, ancient empires, medieval kingdoms, colonial rule, scriptures, book reviews, and Sanskrit lessons.';

export interface SeoPageConfig {
  title: string;
  description?: string;
  canonicalPath?: string;
  type?: 'website' | 'article';
  image?: string;
  imageAlt?: string;
  publishedAt?: string;
  updatedAt?: string;
  robots?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  includeSiteName?: boolean;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly locale = inject(LocaleService);

  absoluteUrl(pathOrUrl?: string): string {
    const base = new URL(DEFAULT_SITE_URL);
    if (!pathOrUrl) return base.href;
    if (/^https:\/\//i.test(pathOrUrl)) return pathOrUrl;
    const clean = pathOrUrl.replace(/^\/+/, '');
    if (!clean) return base.href;
    return new URL(clean, base).href;
  }

  localizedCanonicalUrl(routePath: string): string {
    const clean = routePath.replace(/^\/+|\/+$/g, '');
    const prefix = this.locale.language === 'en' ? '' : `${this.locale.language}/`;
    return this.absoluteUrl(`${prefix}${clean}`);
  }

  update(config: SeoPageConfig): void {
    const siteName = this.locale.translate('India History') || 'India History';
    const fullTitle =
      config.includeSiteName === false || config.title === siteName
        ? config.title
        : `${config.title} | ${siteName}`;
    const description = (config.description || DEFAULT_DESCRIPTION).replace(/\s+/g, ' ').trim();
    const canonical = config.canonicalPath ? this.localizedCanonicalUrl(config.canonicalPath) : this.localizedCanonicalUrl('');
    const type = config.type || 'website';
    const robots = config.robots || 'index, follow';

    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: robots });

    this.meta.updateTag({ property: 'og:type', content: type });
    this.meta.updateTag({ property: 'og:site_name', content: siteName });
    this.meta.updateTag({ property: 'og:title', content: config.title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: canonical });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: config.title });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    if (config.image) {
      const imageUrl = this.absoluteUrl(config.image);
      this.meta.updateTag({ property: 'og:image', content: imageUrl });
      this.meta.updateTag({ property: 'og:image:secure_url', content: imageUrl });
      this.meta.updateTag({ name: 'twitter:image', content: imageUrl });
      if (config.imageAlt) {
        this.meta.updateTag({ property: 'og:image:alt', content: config.imageAlt });
        this.meta.updateTag({ name: 'twitter:image:alt', content: config.imageAlt });
      }
    }

    if (config.publishedAt) {
      this.meta.updateTag({ property: 'article:published_time', content: new Date(config.publishedAt).toISOString() });
    } else {
      this.meta.removeTag("property='article:published_time'");
    }
    if (config.updatedAt) {
      this.meta.updateTag({ property: 'article:modified_time', content: new Date(config.updatedAt).toISOString() });
    } else {
      this.meta.removeTag("property='article:modified_time'");
    }

    this.setCanonical(canonical);
    this.setJsonLd(config.jsonLd);
  }

  private setCanonical(href: string): void {
    const head = this.document?.head;
    if (!head) return;
    let link = head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setJsonLd(data?: Record<string, unknown> | Record<string, unknown>[]): void {
    const head = this.document?.head;
    if (!head) return;
    const existing = head.querySelector('script#seo-jsonld');
    if (!data) {
      existing?.remove();
      return;
    }
    const script = existing || this.document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('id', 'seo-jsonld');
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    if (!existing) head.appendChild(script);
  }
}
