export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string; // ? = optional
  count?: number;
}

export interface ApiError {
  success: false;
  message: string;
  error?: string;
}
