// Paginated response returned by list endpoints when `page` or `size` is sent.
export interface PageResponse<T> {
  content: T[];
  page: number; // 0-based
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

export interface PageParams {
  page: number; // 0-based
  size: number; // 1..100
}

export const STATS_PAGE_SIZE = 10;
