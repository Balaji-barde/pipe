import { Pipe, PipeTransform } from "@angular/core";




@Pipe({
    name: "summary1"
})


export class SummaryPipe1 implements PipeTransform {
   
    transform(value: string, limit: number = 50) {
   return value.slice(0,limit)+'...'
    }
}