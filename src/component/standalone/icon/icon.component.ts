import { Component, input } from '@angular/core';
export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'chevron-down'
  | 'check'
  | 'globe'
  | 'menu'
  | 'x'
  | 'message-circle'
  | 'play'
  | 'package'
  | 'cassette-tape'
  | 'cloud-download'
  | 'video'
  | 'usb'
  | 'send'
  | 'mail'
  | 'files'
  | 'film'
  | 'download'
  | 'circle-help';

@Component({
  selector: 'app-icon',
  standalone: true,
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
})
export class IconComponent {
  readonly name = input.required<IconName>();
}
