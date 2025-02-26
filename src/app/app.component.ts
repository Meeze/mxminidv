import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {NavComponent} from './components/nav/nav.component';
import {FooterComponent} from './components/footer/footer.component';
import {StickyIconComponent} from './components/sticky-icon/sticky-icon.component';
import { TranslateService } from '@ngx-translate/core';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavComponent, FooterComponent, StickyIconComponent,
  ],
  providers: [
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'mxmedia';

  constructor( private translate: TranslateService) {
    // Set the default language
    this.translate.setDefaultLang('en');
  }


}
