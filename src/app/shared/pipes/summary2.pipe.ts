import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'summary2'
})
export class Summary2Pipe implements PipeTransform {

  transform(value: string, limit: number = 30) {
    return value.slice(0, limit) + '.....'
  }

}
