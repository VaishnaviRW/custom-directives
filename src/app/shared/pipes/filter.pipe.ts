import { Pipe, PipeTransform } from '@angular/core';
import { Iplayers } from '../models/players';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: Iplayers[], searchedVal : string): Iplayers[] {
    return value.filter(p => (p.country.concat(p.name).concat(p.team).concat(p.role)).toLowerCase().includes(searchedVal));
  }

}
