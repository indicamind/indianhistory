import { LANGUAGES, LanguageCode, languageFromUrl } from './languages';

export function contentPath(pathname: string): { path: string; language?: LanguageCode } | null {
  const parts = pathname.split('/').filter(Boolean);
  const language = LANGUAGES.find(entry => entry.code === parts[0])?.code;
  const route = language ? parts.slice(1) : parts;
  const valid = (['article', 'blogs', 'post', 'worldhistory', 'book-reviews'].includes(route[0]) && route.length === 2)
    || (route[0] === 'book-reviews' && route.length === 1)
    || (route[0] === 'learn-sanskrit' && (route.length === 1 || route.length === 2))
    || (route[0] === 'scriptures' && (route.length === 1 || route.length === 2 || (route.length === 3 && /^[1-9]\d*$/.test(route[2]))))
    || (route[0] === 'worldhistory' && route.length === 3);
  return valid && route.slice(1).every(slug => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
    ? { path: '/' + route.join('/'), language } : null;
}

export function languageAtLocation(url: URL, basePath = '/'): LanguageCode {
  if (url.protocol === 'chrome-extension:') {
    const route = new URL(url.hash.slice(1) || '/', 'https://history.invalid');
    return contentPath(route.pathname)?.language
      ?? languageFromUrl(route.searchParams.get('lang') ?? url.searchParams.get('lang'));
  }
  const relative = url.pathname.startsWith(basePath) ? '/' + url.pathname.slice(basePath.length) : url.pathname;
  return contentPath(relative)?.language ?? languageFromUrl(url.searchParams.get('lang'));
}

export function localizedContentUrl(value: string, language: LanguageCode): string {
  const url = new URL(value, 'https://history.invalid');
  const route = contentPath(url.pathname);
  if (!route) return value;
  url.pathname = (language === 'en' ? '' : '/' + language) + route.path;
  url.searchParams.delete('lang');
  return url.pathname + url.search + url.hash;
}

export function localizeContentLinks(html: string, language: LanguageCode, dev = false, basePath = '/', offline = false): string {
  const links = offline ? /href="(\/(?!\/)[^"\s]*)"/g : /href="(\/(?:(?:article|blogs|worldhistory|post|scriptures|book-reviews)\/[^"\s]+|learn-sanskrit(?:[/?#][^"\s]*)?))"/g;
  return html.replace(links, (match, href: string) => {
    if (offline && !/^\/(?:article|blogs|worldhistory|post|period|polity|theme|personality|search|books|book-reviews|scriptures|learn-sanskrit)(?:[/?#]|$)/.test(href)) return match;
    const url = new URL(localizedContentUrl(href.replace(/&amp;/g, '&'), language), 'https://history.invalid');
    if (offline && !contentPath(url.pathname)) url.searchParams.set('lang', language);
    url.pathname = basePath.replace(/\/$/, '') + url.pathname;
    if (dev) url.searchParams.set('dev', 'true');
    const destination = (offline ? basePath + 'newtab.html?lang=' + language + '#' : '') + url.pathname + url.search + url.hash;
    return `href="${destination.replace(/&/g, '&amp;')}"`;
  });
}
