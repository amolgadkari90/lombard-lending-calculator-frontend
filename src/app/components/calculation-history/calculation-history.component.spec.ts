import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculationHistoryComponent } from './calculation-history.component';

describe('CalculationHistoryComponent', () => {
  let component: CalculationHistoryComponent;
  let fixture: ComponentFixture<CalculationHistoryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CalculationHistoryComponent]
    });
    fixture = TestBed.createComponent(CalculationHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
