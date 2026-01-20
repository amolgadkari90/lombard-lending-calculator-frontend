import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { LoanCalculatorFormComponent } from './components/loan-calculator-form/loan-calculator-form.component';
import { LoanResultComponent } from './components/loan-result/loan-result.component';
import { CalculationHistoryComponent } from './components/calculation-history/calculation-history.component';

@NgModule({
  declarations: [
    AppComponent,
    LoanCalculatorFormComponent,
    LoanResultComponent,
    CalculationHistoryComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
