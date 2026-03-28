import type { Category } from "../types/category";
import type { Expense } from "../types/expense";
import CategoryForm from "./CategoryForm";
import ExpenseForm from "./ExpenseForm";

interface FormularioProps {
  categories: Category[];
  editingExpense: Expense | null;
  savingCategory?: boolean;
  savingExpense?: boolean;
  onCreateCategory: (name: string) => Promise<void>;
  onCreateExpense: (payload: {
    description: string;
    amount: number;
    created_at: string;
    category_id: number;
  }) => Promise<void>;
  onUpdateExpense: (
    id: number,
    payload: {
      description: string;
      amount: number;
      created_at: string;
      category_id: number;
    },
  ) => Promise<void>;
  onCancelEditExpense: () => void;
}

export default function Formulario({
  categories,
  editingExpense,
  savingCategory = false,
  savingExpense = false,
  onCreateCategory,
  onCreateExpense,
  onUpdateExpense,
  onCancelEditExpense,
}: FormularioProps) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <CategoryForm onCreate={onCreateCategory} loading={savingCategory} />
      <ExpenseForm
        categories={categories}
        onCreate={onCreateExpense}
        onUpdate={onUpdateExpense}
        editingExpense={editingExpense}
        onCancelEdit={onCancelEditExpense}
        loading={savingExpense}
      />
    </div>
  );
}
