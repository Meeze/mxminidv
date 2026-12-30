import { Component, inject, signal, computed, ElementRef, viewChild } from '@angular/core';
import { IconComponent } from '../component/standalone/icon/icon.component';
import { PagesService } from './pages.service';
import { NavComponent } from '../component/standalone/nav/nav.component';
import { FooterComponent } from '../component/standalone/footer/footer.component';
import { DialogComponent } from '../component/standalone/dialog/dialog.component';
import { InquiryComponent } from '../component/sections/inquiry/inquiry.component';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavComponent,
    FooterComponent,
    IconComponent,
    DialogComponent,
    InquiryComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  readonly page = inject(PagesService);
  readonly content = this.page.copy;
  readonly footer = computed(() => [
    { path: '/contact', label: this.content().nav.contact },
    { path: '/impress', label: this.content().nav.impress },
  ]);
  readonly isContact = signal(false);
  readonly main = viewChild.required<ElementRef<HTMLElement>>('main');
  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.isContact.set(event.urlAfterRedirects.split(/[?#]/)[0] === '/contact');
        if (!event.urlAfterRedirects.includes('#')) this.focusContent();
      });
  }
  focusContent() {
    this.main().nativeElement.focus({ preventScroll: true });
  }
}
