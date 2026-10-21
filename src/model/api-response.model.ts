export interface ApiResponse<T> {
  status: number;
  title: string;
  timestamp: number;
  data: T;
}
export interface Pagination {
  page: number;
  size: number;
  total: number;
  totalPages: number;
}

export interface ApiPageResponse<T> {
  status: number;
  title: string;
  timestamp: number;
  pagination: Pagination;
  data: T;
}