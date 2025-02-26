import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ModalComponent } from '../modal/modal.component'; // Passen Sie den Pfad an


@Component({
  selector: 'app-sticky-icon',
  standalone: true,
  templateUrl: './sticky-icon.component.html',
  styleUrls: ['./sticky-icon.component.scss'],
  imports: [ModalComponent, ]
})
export class StickyIconComponent {
  // Standardwerte, können über Inputs angepasst werden
  iconSrc: string = 'assets/images/chat-icon.png';
  ariaLabel: string = 'Kontaktieren Sie uns';

  isModalVisible: boolean = false;

  constructor(private sanitizer: DomSanitizer) {}

  openModal() {
    this.isModalVisible = true;
  }

  closeModal() {
    this.isModalVisible = false;
  }
}
