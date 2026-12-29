import { Injector, runInInjectionContext } from '@angular/core';
import { JourneyOfIndiaComponent } from './journey-of-india.component';
import { LocaleService } from '../../i18n/locale.service';
import { JOURNEY_CHAPTERS, JOURNEY_STORY_COPY } from '../../data/journey-story';

describe('JourneyOfIndiaComponent', () => {
  it('links all 15 geological journey articles across its continuous visual narrative', () => {
    const referenced = new Set<string>([JOURNEY_STORY_COPY.guideSlug]);
    for (const ch of JOURNEY_CHAPTERS) {
      for (const s of ch.articleSlugs) referenced.add(s);
      for (const p of ch.paragraphs) {
        for (const seg of p) {
          if (seg.articleSlug) referenced.add(seg.articleSlug);
        }
      }
    }
    expect(referenced.size).toBe(15);
    expect(JOURNEY_CHAPTERS.length).toBe(11);
  });

  it('opens and closes the image lightbox safely', () => {
    const injector = Injector.create({
      providers: [
        { provide: LocaleService, useValue: { language: 'en', translate: (s: string) => s } },
      ],
    });
    const component = runInInjectionContext(injector, () => new JourneyOfIndiaComponent());
    expect(component.activeImage()).toBeNull();
    component.openImage(JOURNEY_CHAPTERS[0].images[0]);
    expect(component.activeImage()?.src).toBe(JOURNEY_CHAPTERS[0].images[0].src);
    component.onEscape();
    expect(component.activeImage()).toBeNull();
  });
});
