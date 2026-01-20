export interface LoanResponse {
  ltv: number;
  status: string;      // APPROVED / WARNING / MARGIN_CALL
  maxLoanAmount: number;
  portfolioValue?: number;
  loanAmount?: number;
  createdAt?: string;  // or timeStamp if that’s what you use
}
