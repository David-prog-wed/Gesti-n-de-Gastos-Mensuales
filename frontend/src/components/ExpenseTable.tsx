import type { Expense, ExpenseSortBy, SortOrder } from "../types/expense";

interface ExpenseTableProps {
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

function SortIndicator({
  active,
  order,
}: {
  active: boolean;
  order: SortOrder;
}) {
  if (!active) return <span className="ml-1 text-slate-300">↕</span>;
  return (
    <span className="ml-1 text-indigo-600">{order === "asc" ? "↑" : "↓"}</span>
  );
}

export default function ExpenseTable({
  expenses,
  total,
  page,
  pageSize,
  sortBy,
  order,
  loading = false,
  onSort,
  onPageChange,
  onEdit,
  onDelete,
}: ExpenseTableProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-0 text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-slate-700">
              <th
                className="cursor-pointer rounded-l-xl px-4 py-3"
                onClick={() => onSort("description")}
                aria-label="Ordenar por descripción"
              >
                Descripción
                <SortIndicator
                  active={sortBy === "description"}
                  order={order}
                />
              </th>
              <th
                className="cursor-pointer px-4 py-3"
                onClick={() => onSort("amount")}
                aria-label="Ordenar por monto"
              >
                Monto
                <SortIndicator active={sortBy === "amount"} order={order} />
              </th>
              <th
                className="cursor-pointer px-4 py-3"
                onClick={() => onSort("category")}
                aria-label="Ordenar por categoría"
              >
                Categoría
                <SortIndicator active={sortBy === "category"} order={order} />
              </th>
              <th
                className="cursor-pointer px-4 py-3"
                onClick={() => onSort("created_at")}
                aria-label="Ordenar por fecha y hora"
              >
                Fecha y hora
                <SortIndicator active={sortBy === "created_at"} order={order} />
              </th>
              <th className="rounded-r-xl px-4 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {!loading && expenses.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-6 text-center text-slate-500"
                >
                  No hay gastos para mostrar.
                </td>
              </tr>
            )}

            {expenses.map((expense) => (
              <tr
                key={expense.id}
                className="border-b border-slate-100 last:border-none"
              >
                <td className="px-4 py-3 text-slate-800">
                  {expense.description}
                </td>
                <td className="px-4 py-3 font-medium text-slate-800">
                  ${expense.amount.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-slate-700">
                  {expense.category_name ?? "Sin categoría"}
                </td>
                <td className="px-4 py-3 text-slate-700">
                  {new Date(expense.created_at).toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(expense)}
                      className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1 text-amber-700 transition hover:bg-amber-100"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => void onDelete(expense)}
                      className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-1 text-rose-700 transition hover:bg-rose-100"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Mostrando página {page} de {totalPages} · Total registros: {total}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1 || loading}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Anterior
          </button>
          <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages || loading}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      </footer>
    </section>
  );
}
