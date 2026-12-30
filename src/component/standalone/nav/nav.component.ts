import {
  afterNextRender,
  inject,
  Injector,
  Component,
  input,
  signal,
  output,
  ElementRef,
  viewChild,
} from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { RouterLink, RouterLinkActive } from '@angular/router';
import type { Language, Link } from '../../content';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [IconComponent, RouterLink, RouterLinkActive],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss',
  host: {
    '(document:keydown.escape)': 'closeMenu()',
    '(document:click)': 'dismissOutside($event)',
    '(document:focusin)': 'dismissOutside($event)',
  },
})
export class NavComponent {
  readonly links = input.required<readonly Link[]>();
  readonly action = input.required<Link>();
  readonly brand = input.required<string>();
  readonly logo = input.required<string>();
  readonly lang = input.required<Language>();
  readonly labels = input.required<{
    menu: string;
    main: string;
    language: string;
    close: string;
  }>();
  readonly languageChange = output<Language>();
  readonly expanded = signal(false);
  readonly toggle = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');
  private readonly firstLink = viewChild<ElementRef<HTMLAnchorElement>>('navLink');
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly injector = inject(Injector);

  toggleMenu() {
    this.expanded.update((value) => !value);
    if (this.expanded()) {
      afterNextRender(
        () => {
          if (this.expanded()) this.firstLink()?.nativeElement.focus();
        },
        { injector: this.injector },
      );
    }
  }

  dismissOutside(event: Event) {
    if (this.expanded() && !event.composedPath().includes(this.host.nativeElement))
      this.expanded.set(false);
  }

  closeMenu() {
    if (this.expanded()) {
      this.expanded.set(false);
      this.toggle().nativeElement.focus();
    }
  }
}
