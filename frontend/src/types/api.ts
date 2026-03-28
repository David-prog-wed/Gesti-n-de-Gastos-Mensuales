import type { Expense } from "./expense";

export interface ExpensesListResponse {
  total: number;
  limit: number;
  offset: number;
  items: Expense[];
}

export interface ApiErrorShape {
  detail?: string | { msg?: string }[] | null;
}
