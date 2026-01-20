import { Component } from '@angular/core';
import { LoanCalculatorService } from './services/loan-calculator.service';
import { LoanRequest } from './models/loan-request';
import { LoanResponse } from './models/loan-response';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  result: LoanResponse | null = null;
  history: LoanResponse[] = [];

  loading = false;
  historyLoading = false;
  error: string | null = null;

  constructor(private loanService: LoanCalculatorService) {}

  onCalculate(data: LoanRequest): void {
    this.result = null;
    this.error = null;
    this.loading = true;

    this.loanService.calculateLoan(data).subscribe({
      next: (apiResponse) => {
        this.result = apiResponse.data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to calculate loan';
        this.loading = false;
      }
    });
  }

  loadHistory(): void {
    this.historyLoading = true;

    this.loanService.getHistory().subscribe({
      next: (apiResponse) => {
        this.history = apiResponse.data;
        this.historyLoading = false;
      },
      error: () => {
        this.historyLoading = false;
      }
    });
  }
}
