import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'words3'
})
export class Words3Pipe implements PipeTransform {

  transform(value: string, limit:number=20) {
    if(!limit){
      limit=20
    }
    return value.split(" ").slice(0, limit).join(" ") + "...";


  }

}
