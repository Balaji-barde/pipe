import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'summary',
})
export class SummaryPipe implements PipeTransform {
  // transform(value: string){
  //   // return 'i love js'
  //   return value.slice(0,50)+'...'
  // }

  // but we want pass the arguments for that

  // transform(value: string, limit?: number) {
  //   if (!limit) {
  //     limit = 50;
  //   }
  // }
 transform(value: string, limit:number =50) {
   return value .slice(0,limit)+"..."
 }

}
