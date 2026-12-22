import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from '../app/app.component';
import { createAppConfig } from '../app/app.config';
import { AVAILABLE_LANGUAGES } from '../app/i18n/available-languages.generated';
import { languageAtLocation } from '../app/i18n/content-urls';

const url = new URL(location.href);
if (!url.searchParams.has('lang') && !url.hash) {
  try {
    const saved = localStorage.getItem('ih_extension_language');
    if (saved && AVAILABLE_LANGUAGES.includes(saved)) url.searchParams.set('lang', saved);
  } catch { /* Keep URL/default language when storage is unavailable. */ }
}
const requested = languageAtLocation(url);
const language = AVAILABLE_LANGUAGES.includes(requested) ? requested : 'en';
url.searchParams.set('lang', language);
url.searchParams.delete('dev');
// The router reads the inner hash URL; retain the language there on its first navigation.
const route = new URL(url.hash.slice(1) || '/', 'https://history.invalid');
route.searchParams.set('lang', language);
route.searchParams.delete('dev');
url.hash = route.pathname + route.search + route.hash;
history.replaceState(history.state, '', url);

// Keep reference URLs as metadata; outbound navigation has no role in the bundled reader.
function disableReferenceLinks(): void {
  for (const anchor of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
    const destination = new URL(anchor.href, document.baseURI);
    if (destination.protocol === location.protocol && destination.host === location.host) continue;
    anchor.dataset['referenceUrl'] = destination.href;
    anchor.removeAttribute('href');
    anchor.removeAttribute('target');
    anchor.setAttribute('aria-disabled', 'true');
  }
}
new MutationObserver(disableReferenceLinks).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
document.addEventListener('click', event => {
  const anchor = event.target instanceof Element ? event.target.closest('a') : null;
  if (!anchor?.hasAttribute('href')) return;
  const destination = new URL((anchor as HTMLAnchorElement).href, document.baseURI);
  if (destination.protocol !== location.protocol || destination.host !== location.host) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);
disableReferenceLinks();

bootstrapApplication(AppComponent, createAppConfig(true)).catch(error => console.error(error));
