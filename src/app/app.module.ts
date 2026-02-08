import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CssHighlighter } from './shared/directives/cssHighlighter.directive';
import { AdvanceHighlighterDirective } from './shared/directives/advance-highlighter.directive';
import { LowerCaseDirective } from './shared/directives/lower-case.directive';
import { CreditcardDirective } from './shared/directives/creditcard.directive';
import { SummaryPipe } from './shared/pipes/summary.pipe';
import { FilterPipe } from './shared/pipes/filter.pipe';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    CssHighlighter,
    AdvanceHighlighterDirective,
    LowerCaseDirective,
    CreditcardDirective,
    SummaryPipe,
    FilterPipe
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
