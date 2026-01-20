import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loan-result',
  templateUrl: './loan-result.component.html',
  styleUrls: ['./loan-result.component.scss']
})
export class LoanResultComponent {
  @Input() result: any;
}
