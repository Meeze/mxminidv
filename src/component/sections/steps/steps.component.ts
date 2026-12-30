import { Component, input } from '@angular/core';
import { IconComponent } from '../../standalone/icon/icon.component';
import type { Step } from '../../content';

@Component({
  selector: 'app-steps',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './steps.component.html',
  styleUrl: './steps.component.scss',
})
export class StepsComponent {
  readonly title = input.required<string>();
  readonly items = input.required<readonly Step[]>();
}
