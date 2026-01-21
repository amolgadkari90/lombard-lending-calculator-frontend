import { Component } from '@angular/core';
import { LoanCalculatorService } from './services/loan-calculator.service';
import { LoanRequest } from './models/loan-request';
import { LoanResponse } from './models/loan-response';
import { ErrorResponse } from './models/error-response';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  // 🔹 Calculation result
  result: LoanResponse | null = null;

  // 🔹 History data
  history: LoanResponse[] = [];

  // 🔹 UI states
  loading = false;
  historyLoading = false;

  // 🔹 Backend-driven error message
  errorMessage: string | null = null;

  constructor(private loanService: LoanCalculatorService) {}

  // 🔹 Calculate loan (called from form)
  onCalculate(data: LoanRequest): void {
    // Reset state before new calculation
    this.result = null;
    this.errorMessage = null;
    this.loading = true;

    this.loanService.calculateLoan(data).subscribe({
      next: (apiResponse) => {
        this.result = apiResponse.data;
        this.loading = false;
      },
      error: (err) => {
        const backendError: ErrorResponse = err?.error;

        this.errorMessage =
          backendError?.errorMessage ||
          'Something went wrong. Please try again.';

        this.loading = false;
      }
    });
  }

  // 🔹 Load calculation history (called from button)
  loadHistory(): void {
    this.historyLoading = true;

    this.loanService.getHistory().subscribe({
      next: (apiResponse) => {
        this.history = apiResponse.data;
        this.historyLoading = false;
      },
      error: () => {
        // History failure should not break main flow
        this.historyLoading = false;
      }
    });
  }
}
