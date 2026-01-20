import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-loan-calculator-form',
  templateUrl: './loan-calculator-form.component.html',
  styleUrls: ['./loan-calculator-form.component.scss']
})
export class LoanCalculatorFormComponent {

  @Output()
  calculate = new EventEmitter<{ portfolioValue: number; loanAmount: number }>();

  constructor(private fb: FormBuilder) {}

  loanForm = this.fb.group({
    portfolioValue: [null, [Validators.required, Validators.min(1)]],
    loanAmount: [null, [Validators.required, Validators.min(1)]]
  });

  submit(): void {
    if (this.loanForm.invalid) {
      this.loanForm.markAllAsTouched();
      return; // 🚫 DO NOT EMIT
    }

    this.calculate.emit(this.loanForm.value as any);
  }
}
