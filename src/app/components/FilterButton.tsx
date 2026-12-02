"use client";

import type { FilterButtonProps } from "../types";

export default function FilterButton({ tipo, active, quandoFiltrar }: FilterButtonProps) {
  return (
    <button
      type="button"
      onClick={quandoFiltrar}
      className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
        active
          ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/25 scale-100"
          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 active:scale-95"
      }`}
    >
      {tipo}
    </button>
  );
}
