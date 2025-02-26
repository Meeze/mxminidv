import { Component } from '@angular/core';
import {SocialsComponent} from '../components/socials/socials.component';
import {ContactFormComponent} from '../components/contact-form/contact-form.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  imports: [
    SocialsComponent,
    ContactFormComponent
  ],
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {

}
