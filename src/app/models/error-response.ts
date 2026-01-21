export interface ErrorResponse {
  success: boolean;
  status: number;
  errorCode: string;
  errorMessage: string;
  details?: string;
  path?: string;
  errors?: { [key: string]: string };
  timestamp: string;
}
