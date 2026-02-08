import { Input, Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'summary'
})
export class SummaryPipe implements PipeTransform {

  transform(value: string, limit : number = 50): string {
    if(value.length === 0){
      return ''
    }
    return value.substring(0, limit) + '...';
  }

}
