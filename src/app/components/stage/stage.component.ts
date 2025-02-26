import { Component } from '@angular/core';
import {NgForOf} from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';


@Component({
  selector: 'app-stage',
  imports: [
    NgForOf,
    TranslateModule,
  ],
  standalone: true,
  templateUrl: './stage.component.html',
  styleUrl: './stage.component.scss'
})
export class StageComponent {
  buttons  =[
    {label: "Get Started", url: "services"},
    {label: "Contact us", url: "contact"}
  ];

}
