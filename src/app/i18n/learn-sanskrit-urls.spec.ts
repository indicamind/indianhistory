import { contentPath, localizedContentUrl, localizeContentLinks } from './content-urls';
import { LocalizedUrlSerializer } from './localized-url-serializer';

describe('Learn Sanskrit localized website routes', () => {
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
  it('localizes both root and lesson links', () => {
    expect(localizeContentLinks('<a href="/learn-sanskrit#sounds">Course</a>', 'fr')).toContain('href="/fr/learn-sanskrit#sounds"');
    expect(localizeContentLinks('<a href="/learn-sanskrit/vowels">Lesson</a>', 'hi', true)).toContain('href="/hi/learn-sanskrit/vowels?dev=true"');
  });
});
