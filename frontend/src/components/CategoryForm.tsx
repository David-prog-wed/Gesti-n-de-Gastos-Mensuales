import { useState } from "react";

interface CategoryFormProps {
  onCreate: (name: string) => Promise<void>;
  loading?: boolean;
}

export default function CategoryForm({
  onCreate,
  loading = false,
}: CategoryFormProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("El nombre de la categoría es obligatorio.");
      return;
    }

    setError("");
    await onCreate(trimmedName);
    setName("");
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Nueva categoría</h3>
      <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="category-name"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Nombre
          </label>
          <input
            id="category-name"
            type="text"
            value={name}
            maxLength={80}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            placeholder="Ej. Comida, Transporte..."
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Guardando..." : "Guardar categoría"}
        </button>
      </form>
    </section>
  );
}
