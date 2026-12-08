"use client";

import type { Servico } from "@/app/types";
import { formatCurrencyBRL } from "@/utils/formatters";

export type CardServicoProps = {
  servico: Servico;
  onExcluir: (id: number, nome: string) => void;
};

export default function CardServico({ servico, onExcluir }: CardServicoProps) {
  const precoFormatado = formatCurrencyBRL(servico.preco);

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
                d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879a3 3 0 11-4.242-4.242L10.757 10.757m0 0l-2.878-2.878a3 3 0 114.242-4.242L15 6.5"
              />
            </svg>
          </div>

          <div className="min-w-0">
            <h3
              title={servico.nome_servico}
              className="font-bold text-base text-white tracking-tight truncate"
            >
              {servico.nome_servico}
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
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {servico.duracao_minutos} min
            </span>
          </div>
        </div>

        {/* Botão de Excluir */}
        <button
          type="button"
          onClick={() => onExcluir(servico.id, servico.nome_servico)}
          aria-label={`Excluir serviço ${servico.nome_servico}`}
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

      {/* Rodapé do Card com Preço */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          Valor
        </span>
        <span className="text-xl font-extrabold tracking-tight text-amber-400">
          {precoFormatado}
        </span>
      </div>
    </article>
  );
}
