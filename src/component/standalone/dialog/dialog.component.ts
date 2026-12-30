import { Component, input, ElementRef, viewChild } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss',
})
export class DialogComponent {
  readonly title = input.required<string>();
  readonly closeLabel = input.required<string>();
  private readonly element = viewChild.required<ElementRef<HTMLDialogElement>>('panel');
  open() {
    this.element().nativeElement.showModal();
  }
  close() {
    this.element().nativeElement.close();
  }
}
