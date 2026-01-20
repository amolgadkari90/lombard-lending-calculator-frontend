import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/api-response';
import { LoanRequest } from '../models/loan-request';
import { LoanResponse } from '../models/loan-response';

@Injectable({
  providedIn: 'root'
})
export class LoanCalculatorService {

  private readonly BASE_URL = 'http://localhost:8081/api/loans';

  constructor(private http: HttpClient) {}

  calculateLoan(
    payload: LoanRequest
  ): Observable<ApiResponse<LoanResponse>> {
    return this.http.post<ApiResponse<LoanResponse>>(
      `${this.BASE_URL}/calculate`,
      payload
    );
  }

  getHistory(): Observable<ApiResponse<LoanResponse[]>> {
    return this.http.get<ApiResponse<LoanResponse[]>>(
      `${this.BASE_URL}/history`
    );
  }
}
