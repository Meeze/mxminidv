import { Component, inject } from '@angular/core';

import { PagesService } from '../pages.service';

@Component({
  selector: 'app-impress',
  standalone: true,
  imports: [],
  templateUrl: './impress.component.html',
  styleUrl: './impress.component.scss',
})
export class ImpressComponent {
  readonly page = inject(PagesService);
}
