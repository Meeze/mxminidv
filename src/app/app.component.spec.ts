import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { LocaleService } from './locale.service';
import { createHomeContent } from './home/home.content';
import { siteConfig } from './site.config';
import de from './locales/de.json';
import en from './locales/en.json';

function keys(value: object): string[] {
  return Object.entries(value)
    .flatMap(([key, item]) =>
      typeof item === 'object' ? keys(item).map((name) => key + '.' + name) : [key],
    )
    .sort();
}
describe('Application shell', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
    TestBed.inject(LocaleService).select('de');
  });
  afterEach(() => TestBed.inject(LocaleService).select('de'));
  async function visit(path: string) {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl(path);
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture;
  }
  for (const [path, selector] of [
    ['/', 'app-home'],
    ['/projects', 'app-projects'],
    ['/contact', 'app-contact'],
    ['/services', 'app-services'],
    ['/impress', 'app-impress'],
    ['/attention', 'app-alina-banner'],
    ['/missing', 'app-not-found'],
  ]) {
    it('renders ' + path + ' with one main heading', async () => {
      const fixture = await visit(path);
      expect(fixture.nativeElement.querySelector('main ' + selector)).toBeTruthy();
      expect(fixture.nativeElement.querySelectorAll('main h1').length).toBe(1);
    });
  }
  it('redirects only the empty path to /home', async () => {
    await visit('/');
    expect(TestBed.inject(Router).url).toBe('/home');
  });
  it('keeps the active locale while navigating', async () => {
    const fixture = await visit('/home');
    TestBed.inject(LocaleService).select('en');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain(en.stage.headline);
    await TestBed.inject(Router).navigateByUrl('/services');
    fixture.detectChanges();
    expect(document.documentElement.lang).toBe('en');
    expect(fixture.nativeElement.querySelector('h1').textContent).toBe(en.services.title);
  });
  it('uses the same keys in both locales', () => expect(keys(en)).toEqual(keys(de)));
  it('connects the inquiry and process actions', () => {
    const content = createHomeContent(siteConfig, de);
    expect(content.stage.primary.path).toBe('/contact');
    expect(content.steps.length).toBe(3);
    expect(content.stage.secondary.fragment).toBe('ablauf');
  });
  it('opens the quick inquiry and returns focus on close', async () => {
    const fixture = await visit('/home');
    const button = fixture.nativeElement.querySelector('button.chat');
    button.focus();
    button.click();
    const panel = fixture.nativeElement.querySelector('dialog');
    expect(panel.open).toBeTrue();
    panel.querySelector('button').click();
    expect(panel.open).toBeFalse();
    expect(document.activeElement).toBe(button);
  });
  it('prefills the format from the service page', async () => {
    const fixture = await visit('/contact?format=vhs');
    expect(fixture.nativeElement.querySelector('main select').value).toBe('vhs');
    expect(fixture.nativeElement.querySelector('.chat')).toBeNull();
  });
  it('handles unknown format codes', async () => {
    const fixture = await visit('/contact?format=unknown');
    expect(fixture.nativeElement.querySelector('main select').value).toBe('minidv');
  });
  it('reserves the cassette artwork and readable headline in both languages', async () => {
    const fixture = await visit('/home');
    const art = fixture.nativeElement.querySelector('.viewfinder img');
    const width = art.getBoundingClientRect().width;
    expect(width).toBeGreaterThan(0);
    for (const language of ['en', 'de'] as const) {
      TestBed.inject(LocaleService).select(language);
      fixture.detectChanges();
      const heading = fixture.nativeElement.querySelector('h1');
      expect(parseFloat(getComputedStyle(heading).lineHeight)).toBeGreaterThan(0);
      expect(art.getBoundingClientRect().width).toBeCloseTo(width);
      expect(heading.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        fixture.nativeElement.querySelector('.intro').getBoundingClientRect().top,
      );
    }
  });
  it('shows no invented accounts or sample provider details', async () => {
    const fixture = await visit('/impress');
    expect(fixture.nativeElement.textContent).not.toContain('Example Company');
    expect(fixture.nativeElement.querySelector('a[href*="yourprofile"]')).toBeNull();
  });
});
