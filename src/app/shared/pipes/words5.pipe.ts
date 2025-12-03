import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'words5'
})
export class Words5Pipe implements PipeTransform {

  transform(value: string,limit:number=40) {
    if(!limit){
      limit=40
    }
    return value.split(" ").slice(0, limit).join(" ") + "...";
  }

}
