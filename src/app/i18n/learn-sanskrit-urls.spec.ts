import { contentPath, languageAtLocation, localizedContentUrl, localizeContentLinks } from './content-urls';
import { LocalizedUrlSerializer } from './localized-url-serializer';

describe('Learn Sanskrit localized website and bundled routes', () => {
  it('recognizes both the course and lesson while rejecting extra path components', () => {
    expect(contentPath('/hi/learn-sanskrit')).toEqual({ path: '/learn-sanskrit', language: 'hi' });
    expect(contentPath('/fr/learn-sanskrit/vowels')).toEqual({ path: '/learn-sanskrit/vowels', language: 'fr' });
    expect(contentPath('/learn-sanskrit/vowels/extra')).toBeNull();
    expect(localizedContentUrl('/learn-sanskrit/vowels?dev=true&lang=en', 'hi')).toBe('/hi/learn-sanskrit/vowels?dev=true');
  });
  it('keeps the selected language and fragments through router serialization', () => {
    const serializer = new LocalizedUrlSerializer();
    const tree = serializer.parse('/fr/learn-sanskrit/vowels?dev=true#practice');
    expect(tree.queryParams['lang']).toBe('fr');
    expect(serializer.serialize(tree)).toBe('/fr/learn-sanskrit/vowels?dev=true#practice');
  });
  it('localizes both root and lesson links and builds extension-local hash destinations', () => {
    expect(localizeContentLinks('<a href="/learn-sanskrit#sounds">Course</a>', 'fr')).toContain('href="/fr/learn-sanskrit#sounds"');
    expect(localizeContentLinks('<a href="/learn-sanskrit/vowels">Lesson</a>', 'hi', true)).toContain('href="/hi/learn-sanskrit/vowels?dev=true"');
    const html = localizeContentLinks('<a href="/learn-sanskrit/vowels">Lesson</a>', 'hi', false, '/', true);
    expect(html).toContain('href="/newtab.html?lang=hi#/hi/learn-sanskrit/vowels"');
    expect(languageAtLocation(new URL('chrome-extension://reader/newtab.html?lang=en#/hi/learn-sanskrit/vowels'))).toBe('hi');
  });
});
