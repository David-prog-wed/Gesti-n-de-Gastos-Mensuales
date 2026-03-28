import { useMemo, useState } from "react";
import type { Category } from "../types/category";

interface SearchBarProps {
  categories: Category[];
  selectedCategoryId: number | null;
  deletingCategoryId?: number | null;
  onChangeCategory: (categoryId: number | null) => void;
  onDeleteCategory: (category: Category) => Promise<void>;
}

export default function SearchBar({
  categories,
  selectedCategoryId,
  deletingCategoryId = null,
  onChangeCategory,
  onDeleteCategory,
}: SearchBarProps) {
  const [open, setOpen] = useState(false);

  const selectedLabel = useMemo(() => {
    if (selectedCategoryId == null) return "Todas las categorías";
    return (
      categories.find((category) => category.id === selectedCategoryId)?.name ??
      "Todas las categorías"
    );
  }, [categories, selectedCategoryId]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Filtrar por categoría
          </h3>
          <p className="text-xs text-slate-500">
            Muestra solo gastos de la categoría seleccionada.
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="flex w-full items-center justify-between rounded-xl border border-slate-300 px-3 py-2 text-left outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          >
            <span>{selectedLabel}</span>
            <span aria-hidden>▾</span>
          </button>

          {open && (
            <div className="absolute right-0 z-20 mt-2 w-full rounded-xl border border-slate-200 bg-white shadow-lg">
              <button
                type="button"
                onClick={() => {
                  onChangeCategory(null);
                  setOpen(false);
                }}
                className="block w-full bg-slate-100 px-3 py-2 text-left font-medium hover:bg-slate-200"
              >
                Todas las categorías
              </button>

              <ul className="max-h-72 overflow-auto py-1">
                {categories.map((category) => {
                  const isDeleting = deletingCategoryId === category.id;
                  return (
                    <li
                      key={category.id}
                      className="flex items-center justify-between gap-2 px-3 py-2 hover:bg-slate-50"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onChangeCategory(category.id);
                          setOpen(false);
                        }}
                        className="truncate text-left"
                      >
                        {category.name}
                      </button>

                      <button
                        type="button"
                        onClick={() => void onDeleteCategory(category)}
                        disabled={isDeleting}
                        className="rounded-md border border-red-300 px-2 py-1 text-xs text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isDeleting ? "..." : "Eliminar"}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
