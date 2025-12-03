import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { SummaryPipe } from './shared/pipes/summary.pipe';
import { SummaryPipe1 } from './shared/pipes/summary.pipes';
import { Summary2Pipe } from './shared/pipes/summary2.pipe';
import { Words1Pipe } from './shared/pipes/words1.pipe';
import { Words2Pipe } from './shared/pipes/words2.pipe';
import { Words3Pipe } from './shared/pipes/words3.pipe';
import { Words4Pipe } from './shared/pipes/words4.pipe';
import { Words5Pipe } from './shared/pipes/words5.pipe';

@NgModule({
  declarations: [
    AppComponent,
    SummaryPipe,
    SummaryPipe1,
    Summary2Pipe,
    Words1Pipe,
    Words2Pipe,
    Words3Pipe,
    Words4Pipe,
    Words5Pipe
    
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
