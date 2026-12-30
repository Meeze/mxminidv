import { computed, inject, Injectable, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Language } from '../component/content';
import de from './locales/de.json';
import en from './locales/en.json';

export type Copy = typeof de;
const translations: Readonly<Record<Language, Copy>> = { de, en };

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly document = inject(DOCUMENT);
  private readonly selected = signal<Language>('de');
  readonly language = this.selected.asReadonly();
  readonly copy = computed(() => translations[this.selected()]);
  constructor() {
    let initial: Language = 'de';
    try {
      if (this.document.defaultView?.localStorage.getItem('mx.language') === 'en') initial = 'en';
    } catch {
      /* Storage may be disabled in previews. */
    }
    this.apply(initial);
  }
  select(language: Language) {
    this.apply(language);
    try {
      this.document.defaultView?.localStorage.setItem('mx.language', language);
    } catch {
      /* Session only. */
    }
  }
  private apply(language: Language) {
    this.selected.set(language);
    this.document.documentElement.lang = language;
  }
}
