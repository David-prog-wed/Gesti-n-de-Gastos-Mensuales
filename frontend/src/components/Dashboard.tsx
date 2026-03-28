import { useEffect, useMemo, useState } from "react";
import type { Category } from "../types/category";
import type { Expense, ExpenseSortBy, SortOrder } from "../types/expense";
import { categoriesService } from "../services/categoriesService";
import { expensesService } from "../services/expensesService";
import { getApiErrorMessage } from "../services/api";
import SummaryCard from "./SummaryCard";
import Formulario from "./Formulario";
import SearchBar from "./SearchBar";
import TablaGastos from "./TablaGastos";

const PAGE_SIZE = 10;

export default function Dashboard() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [total, setTotal] = useState(0);

  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<ExpenseSortBy>("created_at");
  const [order, setOrder] = useState<SortOrder>("desc");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null,
  );

  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const [loadingData, setLoadingData] = useState(false);
  const [savingCategory, setSavingCategory] = useState(false);
  const [savingExpense, setSavingExpense] = useState(false);
  const [deletingCategoryId, setDeletingCategoryId] = useState<number | null>(
    null,
  );
  const [globalError, setGlobalError] = useState("");

  const totalAmount = useMemo(
    () => expenses.reduce((sum, item) => sum + item.amount, 0),
    [expenses],
  );

  const loadAll = async () => {
    setLoadingData(true);
    setGlobalError("");

    try {
      const [categoriesResult, expensesResult] = await Promise.all([
        categoriesService.list(),
        expensesService.list({
          limit: PAGE_SIZE,
          offset: (page - 1) * PAGE_SIZE,
          sort_by: sortBy,
          order,
          category_id: selectedCategoryId ?? undefined,
        }),
      ]);

      setCategories(categoriesResult);
      setExpenses(expensesResult.items);
      setTotal(expensesResult.total);
    } catch (error) {
      setGlobalError(getApiErrorMessage(error));
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    void loadAll();
  }, [page, sortBy, order, selectedCategoryId]);

  const handleCreateCategory = async (name: string) => {
    setSavingCategory(true);
    setGlobalError("");
    try {
      await categoriesService.create({ name });
      await loadAll();
    } catch (error) {
      setGlobalError(getApiErrorMessage(error));
    } finally {
      setSavingCategory(false);
    }
  };

  const handleCreateExpense = async (payload: {
    description: string;
    amount: number;
    created_at: string;
    category_id: number;
  }) => {
    setSavingExpense(true);
    setGlobalError("");
    try {
      await expensesService.create(payload);
      setPage(1);
      await loadAll();
    } catch (error) {
      setGlobalError(getApiErrorMessage(error));
    } finally {
      setSavingExpense(false);
    }
  };

  const handleUpdateExpense = async (
    id: number,
    payload: {
      description: string;
      amount: number;
      created_at: string;
      category_id: number;
    },
  ) => {
    setSavingExpense(true);
    setGlobalError("");
    try {
      await expensesService.update(id, payload);
      setEditingExpense(null);
      await loadAll();
    } catch (error) {
      setGlobalError(getApiErrorMessage(error));
    } finally {
      setSavingExpense(false);
    }
  };

  const handleDeleteExpense = async (expense: Expense) => {
    const confirmed = window.confirm(
      `¿Eliminar gasto "${expense.description}"?`,
    );
    if (!confirmed) return;

    setGlobalError("");
    try {
      await expensesService.remove(expense.id);
      if (expenses.length === 1 && page > 1) setPage((prev) => prev - 1);
      await loadAll();
    } catch (error) {
      setGlobalError(getApiErrorMessage(error));
    }
  };

  const handleDeleteCategory = async (category: Category) => {
    const confirmed = window.confirm(`¿Eliminar categoría "${category.name}"?`);
    if (!confirmed) return;

    setGlobalError("");
    setDeletingCategoryId(category.id);

    try {
      await categoriesService.remove(category.id);

      if (selectedCategoryId === category.id) {
        setSelectedCategoryId(null);
        setPage(1);
      }

      await loadAll();
    } catch (error) {
      setGlobalError(getApiErrorMessage(error));
    } finally {
      setDeletingCategoryId(null);
    }
  };

  const handleSort = (column: ExpenseSortBy) => {
    setPage(1);
    if (sortBy === column) {
      setOrder((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }
    setSortBy(column);
    setOrder("asc");
  };

  return (
    <main className="min-h-screen bg-slate-50 py-8">
      <div className="mx-auto w-full max-w-7xl space-y-5 px-4">
        <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Dashboard de gastos
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Gestiona categorías y gastos mensuales con filtros, ordenamiento y
            paginación.
          </p>
        </header>

        {globalError && (
          <section className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {globalError}
            <button
              type="button"
              onClick={() => void loadAll()}
              className="ml-3 rounded-md border border-red-300 px-2 py-1 text-xs hover:bg-red-100"
            >
              Reintentar
            </button>
          </section>
        )}

        <SummaryCard totalAmount={totalAmount} />

        <Formulario
          categories={categories}
          editingExpense={editingExpense}
          savingCategory={savingCategory}
          savingExpense={savingExpense}
          onCreateCategory={handleCreateCategory}
          onCreateExpense={handleCreateExpense}
          onUpdateExpense={handleUpdateExpense}
          onCancelEditExpense={() => setEditingExpense(null)}
        />

        <SearchBar
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          deletingCategoryId={deletingCategoryId}
          onDeleteCategory={handleDeleteCategory}
          onChangeCategory={(categoryId) => {
            setSelectedCategoryId(categoryId);
            setPage(1);
          }}
        />

        <TablaGastos
          expenses={expenses}
          total={total}
          page={page}
          pageSize={PAGE_SIZE}
          sortBy={sortBy}
          order={order}
          loading={loadingData}
          onSort={handleSort}
          onPageChange={setPage}
          onEdit={(expense) => setEditingExpense(expense)}
          onDelete={handleDeleteExpense}
        />
      </div>
    </main>
  );
}
