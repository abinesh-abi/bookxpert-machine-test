import { DataTableColumn } from "mantine-datatable";

export type PaginationTableType = {
  data: PaginatedApiResponse;
  columns: DataTableColumn<any>[];
  fetchData: (query: string) => void;
  addNewData?: {
    addNewText?: React.ReactNode;
    addNewFunction: () => any;
  };
  previousQuery?: string;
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
