import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NavComponent } from './nav.component';
describe('NavComponent', () => {
  it('dismisses the mobile menu on Escape', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(NavComponent);
    for (const [key, value] of Object.entries({
      links: [],
      action: { path: '/contact', label: 'Contact' },
      brand: 'Test',
      logo: 'mx.svg',
      lang: 'de',
      labels: { menu: 'Menu', close: 'Close', main: 'Main', language: 'Language' },
    })) {
      fixture.componentRef.setInput(key, value);
    }
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.toggle').click();
    expect(fixture.componentInstance.expanded()).toBeTrue();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(fixture.componentInstance.expanded()).toBeFalse();
  });
});
