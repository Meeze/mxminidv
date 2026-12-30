import { computed, inject, Injectable } from '@angular/core';
import { LocaleService } from './locale.service';
import { createHomeContent } from './home/home.content';
import { siteConfig } from './site.config';

@Injectable({ providedIn: 'root' })
export class PagesService {
  readonly locale = inject(LocaleService);
  readonly copy = this.locale.copy;
  readonly home = computed(() => createHomeContent(siteConfig, this.copy()));
  readonly nav = computed(() => {
    const t = this.copy().nav;
    return [
      { path: '/home', label: t.home },
      { path: '/services', label: t.services },
      { path: '/projects', label: t.projects },
      { path: '/contact', label: t.contact },
    ];
  });
  readonly config = siteConfig;
}
