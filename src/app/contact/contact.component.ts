import { Component, inject, computed } from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { InquiryComponent } from '../../component/sections/inquiry/inquiry.component';
import { PagesService } from '../pages.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [InquiryComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  readonly page = inject(PagesService);
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap);
  readonly medium = computed(
    () =>
      this.page.config.media.find((m) => m === this.query()?.get('format')) ??
      this.page.config.media[0],
  );
}
