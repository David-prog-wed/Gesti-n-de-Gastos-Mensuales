export interface Expense {
  id: number;
  description: string;
  amount: number;
  created_at: string;
  category_id: number;
  category_name: string | null;
}

export interface ExpenseCreate {
  description: string;
  amount: number;
  created_at: string;
  category_id: number;
}

export interface ExpenseUpdate {
  description?: string;
  amount?: number;
  created_at?: string;
  category_id?: number;
}

export type ExpenseSortBy =
  | "created_at"
  | "amount"
  | "description"
  | "category";
export type SortOrder = "asc" | "desc";
