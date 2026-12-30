import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../component/standalone/icon/icon.component';
import { PagesService } from '../pages.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink, IconComponent],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesComponent {
  readonly page = inject(PagesService);
}
