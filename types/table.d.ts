import { DataTableColumn } from "mantine-datatable";

export type PaginationTableType<T> = {
  data: Partial<PaginatedApiResponse<T>>;
  columns: DataTableColumn<any>[];
  fetchData: (query: string) => void;
  addNewData?: {
    addNewText?: React.ReactNode;
    addNewFunction: () => any;
  };
  previousQuery?: string;
  disablePagination?: boolean;
  disableSearchAndFilter?: boolean;
  showPrintButton?: boolean;
};
export type PaginatedApiResponse<T> = {
  first: number;
  prev: number | null;
  next: number | null;
  last: number;
  pages: number;
  items: number;
  data: T[];
};
