import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Profile, Link } from '../../content';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
  readonly brand = input.required<string>();
  readonly links = input.required<readonly Link[]>();
  readonly profiles = input.required<readonly Profile[]>();
  readonly email = input<string | null>(null);
}
