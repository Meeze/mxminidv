import { LocationStrategy } from '@angular/common';
import { Provider } from '@angular/core';

export const standaloneFile =
  typeof document !== 'undefined' && document.documentElement.hasAttribute('data-preview');

// Sandboxed viewers can disallow pushState even for fragment-only navigation.
class EmbeddedLocation implements LocationStrategy {
  private url = '/home';
  private state: unknown = null;
  path() {
    return this.url;
  }
  prepareExternalUrl(url: string) {
    return '#' + url;
  }
  getBaseHref() {
    return '';
  }
  getState() {
    return this.state;
  }
  pushState(state: unknown, title: string, url: string, query: string) {
    this.url = url + (query ? '?' + query : '');
    this.state = state;
  }
  replaceState(state: unknown, title: string, url: string, query: string) {
    this.pushState(state, title, url, query);
  }
  onPopState() {}
  forward() {}
  back() {}
}
export const embeddedNavigation: Provider[] =
  standaloneFile &&
  (window.top !== window || ['data:', 'about:', 'blob:'].includes(location.protocol))
    ? [{ provide: LocationStrategy, useClass: EmbeddedLocation }]
    : [];
