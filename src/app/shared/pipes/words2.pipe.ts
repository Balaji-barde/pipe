import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'words2'
})
export class Words2Pipe implements PipeTransform {

  transform(value: string, limit: number = 50) {
    if (!limit) {
      limit = 50

    }
    return (value.split(" ").slice(0, limit).join(" ") + "....")
  }

}
