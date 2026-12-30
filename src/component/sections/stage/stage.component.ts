import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../standalone/icon/icon.component';
import type { Stage } from '../../content';

@Component({
  selector: 'app-stage',
  standalone: true,
  imports: [RouterLink, IconComponent],
  templateUrl: './stage.component.html',
  styleUrl: './stage.component.scss',
})
export class StageComponent {
  readonly content = input.required<Stage>();
}
