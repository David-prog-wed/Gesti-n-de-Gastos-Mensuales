import type { Expense, ExpenseSortBy, SortOrder } from "../types/expense";
import ExpenseTable from "./ExpenseTable";

interface TablaGastosProps {
  expenses: Expense[];
  total: number;
  page: number;
  pageSize: number;
  sortBy: ExpenseSortBy;
  order: SortOrder;
  loading?: boolean;
  onSort: (column: ExpenseSortBy) => void;
  onPageChange: (page: number) => void;
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => Promise<void>;
}

export default function TablaGastos(props: TablaGastosProps) {
  return <ExpenseTable {...props} />;
}
