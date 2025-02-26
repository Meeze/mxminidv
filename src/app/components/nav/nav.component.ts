import { Component } from '@angular/core';
import {RouterModule} from '@angular/router';
import {LanguageSelectorComponent} from '../language-selector/language-selector.component';
import {CommonModule} from '@angular/common';



@Component({
  selector: 'app-nav',
  imports: [CommonModule, RouterModule, LanguageSelectorComponent, ],
  standalone: true,
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss'
})
export class NavComponent {
  navLinks = [
    { label: 'Home', path: '/home' },
    { label: 'Services', path: '/services' },
    { label: 'About us', path: '/projects' },
    { label: 'Contact', path: '/contact' },
    { label: 'Impress', path: '/impress' },
  ];
}
