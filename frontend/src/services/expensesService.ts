import { api } from "./api";
import type { ExpensesListResponse } from "../types/api";
import type {
  Expense,
  ExpenseCreate,
  ExpenseSortBy,
  ExpenseUpdate,
  SortOrder,
} from "../types/expense";

export interface ListExpensesParams {
  limit: number;
  offset: number;
  sort_by: ExpenseSortBy;
  order: SortOrder;
  category_id?: number;
}

export const expensesService = {
  async list(params: ListExpensesParams): Promise<ExpensesListResponse> {
    const { data } = await api.get<ExpensesListResponse>("/expenses/", {
      params,
    });
    return data;
  },

  async create(payload: ExpenseCreate): Promise<Expense> {
    const { data } = await api.post<Expense>("/expenses/", payload);
    return data;
  },

  async getById(id: number): Promise<Expense> {
    const { data } = await api.get<Expense>(`/expenses/${id}`);
    return data;
  },

  async update(id: number, payload: ExpenseUpdate): Promise<Expense> {
    const { data } = await api.put<Expense>(`/expenses/${id}`, payload);
    return data;
  },

  async remove(id: number): Promise<void> {
    await api.delete(`/expenses/${id}`);
  },
};
