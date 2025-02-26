import { Component } from '@angular/core';
import {StageComponent} from '../components/stage/stage.component';
import {ProjectsComponent} from '../projects/projects.component';


@Component({
  selector: 'app-home',
  imports: [
    StageComponent,
    ProjectsComponent,

  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
