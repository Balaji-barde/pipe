import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'words1'
})
export class Words1Pipe implements PipeTransform {

  transform(value:string,limit:number=50) {
    if(!limit){
      limit=50
    }
 
// let word= value.split(" ")
// return word.slice(0,limit).join(" ")+'...'
  return value.split(" ").slice(0, limit).join(" ") + "...";

  }

}
