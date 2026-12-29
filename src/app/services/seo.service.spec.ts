import { DOCUMENT } from '@angular/common';
import { Injector, runInInjectionContext } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { LocaleService } from '../i18n/locale.service';
import { SeoService } from './seo.service';

describe('SeoService', () => {
  function setup(language = 'en') {
    const elements: Record<string, any> = {};
    const headChildren: any[] = [];
    const mockHead = {
      querySelector: (selector: string) => {
        if (selector === 'link[rel="canonical"]') return elements['canonical'] || null;
        if (selector === 'script#seo-jsonld') return elements['jsonld'] || null;
        return null;
      },
      appendChild: (node: any) => {
        headChildren.push(node);
        if (node.tagName === 'link') elements['canonical'] = node;
        if (node.tagName === 'script') elements['jsonld'] = node;
      },
    };
    const mockDoc = {
      head: mockHead,
      createElement: (tag: string) => {
        const attrs: Record<string, string> = {};
        const el: any = {
          tagName: tag,
          textContent: '',
          setAttribute: (k: string, v: string) => { attrs[k] = v; },
          getAttribute: (k: string) => attrs[k],
          remove: () => {
            if (tag === 'script') delete elements['jsonld'];
          },
        };
        return el;
      },
    };
    const titles: string[] = [];
    const tags: Record<string, string> = {};
    const mockTitle = { setTitle: (t: string) => titles.push(t) };
    const mockMeta = {
      updateTag: (t: any) => { tags[t.name || t.property] = t.content; },
      removeTag: () => {},
    };
    const injector = Injector.create({
      providers: [
        { provide: Title, useValue: mockTitle },
        { provide: Meta, useValue: mockMeta },
        { provide: DOCUMENT, useValue: mockDoc },
        { provide: LocaleService, useValue: { language, translate: (s: string) => s } },
      ],
    });
    const service = runInInjectionContext(injector, () => new SeoService());
    return { service, titles, tags, elements };
  }

  it('sets canonical URL, metadata, and escaped JSON-LD for English articles', () => {
    const { service, titles, tags, elements } = setup('en');
    service.update({
      title: 'When India Crashed Into Asia',
      description: 'Tectonic drift and Himalayan collision.',
      canonicalPath: 'period/journey-of-india',
      type: 'website',
      image: 'assets/media/images/india-geo-drift-timeline.jpg',
      jsonLd: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: '</script><script>' },
    });
    expect(titles.at(-1)).toBe('When India Crashed Into Asia | India History');
    expect(tags['description']).toBe('Tectonic drift and Himalayan collision.');
    expect(tags['robots']).toBe('index, follow');
    expect(elements['canonical'].getAttribute('href')).toBe('https://www.indiahistory.info/period/journey-of-india');
    expect(tags['og:image']).toBe('https://www.indiahistory.info/assets/media/images/india-geo-drift-timeline.jpg');
    expect(elements['jsonld'].textContent).not.toContain('</script>');
    expect(elements['jsonld'].textContent).toContain('\\u003c/script>');
  });

  it('prefixes canonical URLs for non-English editions and supports noindex', () => {
    const { service, tags, elements } = setup('hi');
    service.update({
      title: 'Search',
      canonicalPath: 'search',
      robots: 'noindex, follow',
    });
    expect(elements['canonical'].getAttribute('href')).toBe('https://www.indiahistory.info/hi/search');
    expect(tags['robots']).toBe('noindex, follow');
  });
});
