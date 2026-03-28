import { useMemo, useState } from "react";
import type { Category } from "../types/category";
import type { Expense } from "../types/expense";

interface ExpenseFormValues {
  description: string;
  amount: string;
  category_id: string;
}

interface ExpenseFormProps {
  categories: Category[];
  onCreate: (payload: {
    description: string;
    amount: number;
    created_at: string;
    category_id: number;
  }) => Promise<void>;
  onUpdate: (
    id: number,
    payload: {
      description: string;
      amount: number;
      created_at: string;
      category_id: number;
    },
  ) => Promise<void>;
  editingExpense: Expense | null;
  onCancelEdit: () => void;
  loading?: boolean;
}

export default function ExpenseForm({
  categories,
  onCreate,
  onUpdate,
  editingExpense,
  onCancelEdit,
  loading = false,
}: ExpenseFormProps) {
  const initialValues = useMemo<ExpenseFormValues>(
    () => ({
      description: editingExpense?.description ?? "",
      amount: editingExpense ? String(editingExpense.amount) : "",
      category_id: editingExpense ? String(editingExpense.category_id) : "",
    }),
    [editingExpense],
  );

  const [values, setValues] = useState<ExpenseFormValues>(initialValues);
  const [error, setError] = useState("");

  if (
    values.description !== initialValues.description ||
    values.amount !== initialValues.amount ||
    values.category_id !== initialValues.category_id
  ) {
    // do nothing, user already changed values
  } else if (
    editingExpense &&
    values.description === "" &&
    values.amount === "" &&
    values.category_id === ""
  ) {
    setValues(initialValues);
  }

  const setField = (key: keyof ExpenseFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const resetForm = () => {
    setValues({ description: "", amount: "", category_id: "" });
  };

  const validate = (): string | null => {
    if (!values.description.trim()) return "La descripción es obligatoria.";
    if (!values.amount.trim()) return "El monto es obligatorio.";
    const amount = Number(values.amount);
    if (Number.isNaN(amount) || amount <= 0)
      return "El monto debe ser mayor a 0.";
    if (!values.category_id) return "La categoría es obligatoria.";
    return null;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validate();
    if (validation) {
      setError(validation);
      return;
    }

    setError("");
    const payload = {
      description: values.description.trim(),
      amount: Number(values.amount),
      created_at: editingExpense?.created_at ?? new Date().toISOString(),
      category_id: Number(values.category_id),
    };

    if (editingExpense) {
      await onUpdate(editingExpense.id, payload);
    } else {
      await onCreate(payload);
    }

    resetForm();
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">
        {editingExpense ? "Editar gasto" : "Nuevo gasto"}
      </h3>
      <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="expense-description"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Descripción
          </label>
          <input
            id="expense-description"
            type="text"
            value={values.description}
            maxLength={140}
            onChange={(e) => setField("description", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            placeholder="Ej. Almuerzo de trabajo"
          />
        </div>

        <div>
          <label
            htmlFor="expense-amount"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Monto
          </label>
          <input
            id="expense-amount"
            type="number"
            min="0.01"
            step="0.01"
            value={values.amount}
            onChange={(e) => setField("amount", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            placeholder="0.00"
          />
        </div>

        <div>
          <label
            htmlFor="expense-category"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Categoría
          </label>
          <select
            id="expense-category"
            value={values.category_id}
            onChange={(e) => setField("category_id", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          >
            <option value="">Selecciona una categoría</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Guardando..."
              : editingExpense
                ? "Actualizar gasto"
                : "Guardar gasto"}
          </button>

          {editingExpense && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="rounded-xl border border-slate-300 px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Cancelar edición
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
