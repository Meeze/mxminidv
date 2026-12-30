import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../component/standalone/icon/icon.component';
import { PagesService } from '../pages.service';
import { StageComponent } from '../../component/sections/stage/stage.component';
import { StepsComponent } from '../../component/sections/steps/steps.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [StageComponent, StepsComponent, RouterLink, IconComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly page = inject(PagesService);
}
