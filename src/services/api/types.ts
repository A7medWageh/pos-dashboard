export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
  /** Raw `body` payload the Central API returns alongside validation failures. */
  body?: unknown;
  statusCode: number;
}

/** Envelope returned by the Central API. */
export interface CentralEnvelope<T> {
  status: boolean;
  message: string;
  body: T;
  info?: string;
  custom_code?: number;
  db?: string;
}

/** Laravel paginator embedded in list responses. */
export interface Paginate {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number | null;
  to: number | null;
}

export interface PaginatedSection<T> {
  data: T[];
  paginate: Paginate;
}
