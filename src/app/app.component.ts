import { Component } from '@angular/core';
import { Iplayers } from './shared/models/players';
import { players } from './shared/consts/players';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sint consectetur a, eveniet vitae ipsa nulla laboriosam quibusdam tempora repudiandae distinctio. Quam corporis deleniti qui nihil perferendis necessitatibus nostrum deserunt reprehenderit.';
  searchedVal: string =''
  selectedOption : string = 'country'

  courseDetails = {
    course : 'mean stack',
    students : 75356788,
    price : 42000,
    rating : 4.666
  }

  playersArr : Array<Iplayers> = players
}
