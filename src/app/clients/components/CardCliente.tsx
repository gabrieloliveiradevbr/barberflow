"use client";

import type { Cliente } from "../../types";
import { formatPhoneBR } from "../../../utils/formatters";

export type CardClienteProps = {
  cliente: Cliente;
  onExcluir: (id: number, nome: string) => void;
  onEdit: (id: number, nome: string) => void;
};

export default function CardCliente({ cliente, onExcluir, onEdit }: CardClienteProps) {
  const telefoneFormatado = formatPhoneBR(cliente.telefone);

  return (
    <article className="group bg-[#0D131F]/90 border border-slate-800/80 hover:border-slate-700/90 p-5 rounded-2xl flex flex-col justify-between gap-5 shadow-lg shadow-black/20 hover:shadow-black/30 transition-all duration-200">
      {/* Cabeçalho do Card */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>

          <div className="min-w-0">
            <h3
              title={cliente.nome}
              className="font-bold text-base text-white tracking-tight truncate"
            >
              {cliente.nome}
            </h3>
            <span className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-xs text-slate-400 font-medium">
              <svg
                className="w-3.5 h-3.5 text-amber-400/90"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              {telefoneFormatado}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Botão de Editar */}
          <button
            type="button"
            onClick={() => onEdit(cliente.id, cliente.nome)}
            aria-label={`Editar cliente ${cliente.nome}`}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 p-2 text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 hover:border-amber-500/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/40"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>

          {/* Botão de Excluir */}
          <button
            type="button"
            onClick={() => onExcluir(cliente.id, cliente.nome)}
            aria-label={`Excluir cliente ${cliente.nome}`}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/40"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
