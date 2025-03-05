import { Component } from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-language-selector',
  standalone: true,
  imports: [],
  templateUrl: './language-selector.component.html',
  styleUrls: ['./language-selector.component.scss']
})
export class LanguageSelectorComponent {
  selectedLanguage: 'en' | 'de' = 'de';

  constructor( private translate: TranslateService) {
    this.switchLanguage(this.selectedLanguage);
  }

  switchLanguage(lang: 'de'|'en') {
    this.selectedLanguage = lang;
    this.translate.use(lang);
  }
}
