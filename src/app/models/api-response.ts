export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  path: string;
  statusCode: number;
  timeStamp: string; // OffsetDateTime → ISO string
}
