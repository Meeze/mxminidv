import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../component/standalone/icon/icon.component';
import { PagesService } from '../pages.service';
import { StepsComponent } from '../../component/sections/steps/steps.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [StepsComponent, RouterLink, IconComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  readonly page = inject(PagesService);
}
