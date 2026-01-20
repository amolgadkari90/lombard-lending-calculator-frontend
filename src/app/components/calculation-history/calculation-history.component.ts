import { Component, Input } from '@angular/core';
import { LoanResponse } from '../../models/loan-response';

@Component({
  selector: 'app-calculation-history',
  templateUrl: './calculation-history.component.html',
  styleUrls: ['./calculation-history.component.scss']
})
export class CalculationHistoryComponent {
  @Input() history: LoanResponse[] = [];
}
