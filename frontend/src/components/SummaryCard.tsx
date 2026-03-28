interface SummaryCardProps {
  totalAmount: number;
}

export default function SummaryCard({ totalAmount }: SummaryCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">Total de gastos</p>
      <h2 className="mt-2 text-3xl font-bold text-slate-900">
        ${totalAmount.toFixed(2)}
      </h2>
      <p className="mt-1 text-xs text-slate-400">
        Calculado sobre los resultados filtrados actualmente.
      </p>
    </section>
  );
}
