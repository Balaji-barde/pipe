import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'words4'
})
export class Words4Pipe implements PipeTransform {

  transform(value: string, limit:number=50){
    if(!limit){
      limit=50
    }
    return value.split(" ").slice(0, limit).join(" ") + "...";
  }

}
