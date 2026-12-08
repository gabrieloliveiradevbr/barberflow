"use client";

import type { FiltroStatus } from "../types";

const FILTER_LABELS: Record<FiltroStatus, string> = {
  TODOS: "Todos",
  PENDENTE: "Pendentes",
  CONFIRMADO: "Confirmados",
  CONCLUIDO: "Concluídos",
  CANCELADO: "Cancelados",
};

export type FilterButtonProps = {
  tipo: FiltroStatus;
  active: boolean;
  onFilter: () => void;
};

export default function FilterButton({
  tipo,
  active,
  onFilter,
}: FilterButtonProps) {
  return (
    <button
      type="button"
      onClick={onFilter}
      className={`shrink-0 whitespace-nowrap px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
        active
          ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/25"
          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/80"
      }`}
    >
      {FILTER_LABELS[tipo]}
    </button>
  );
}
