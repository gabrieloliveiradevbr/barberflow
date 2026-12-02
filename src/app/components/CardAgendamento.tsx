"use client";

import type { AgendamentoType, Cliente, Servico } from "../types";
import { formatCurrencyBRL, formatDateTimeBR } from "../../utils/formatters";

const STATUS_BADGES: Record<string, { bg: string; text: string; dot: string }> = {
  CONFIRMADO: {
    bg: "bg-emerald-500/10 border-emerald-500/20",
    text: "text-emerald-400",
    dot: "bg-emerald-400",
  },
  PENDENTE: {
    bg: "bg-amber-500/10 border-amber-500/20",
    text: "text-amber-400",
    dot: "bg-amber-400",
  },
  CANCELADO: {
    bg: "bg-rose-500/10 border-rose-500/20",
    text: "text-rose-400",
    dot: "bg-rose-400",
  },
  CONCLUIDO: {
    bg: "bg-cyan-500/10 border-cyan-500/20",
    text: "text-cyan-400",
    dot: "bg-cyan-400",
  },
};

export type CardAgendamentoProps = {
  agendamento: AgendamentoType;
  cliente?: Cliente;
  servico?: Servico;
  onFinalizar: (id: number) => void;
  onCancelar: (id: number) => void;
};

export default function CardAgendamento({
  agendamento,
  cliente,
  servico,
  onFinalizar,
  onCancelar,
}: CardAgendamentoProps) {
  const podeFinalizar =
    agendamento.status === "CONFIRMADO" || agendamento.status === "PENDENTE";

  const podeCancelar =
    agendamento.status !== "CANCELADO" && agendamento.status !== "CONCLUIDO";

  const currentBadge = STATUS_BADGES[agendamento.status] || {
    bg: "bg-slate-700/20 border-slate-700",
    text: "text-slate-300",
    dot: "bg-slate-400",
  };

  const dataHoraFormatada = formatDateTimeBR(agendamento.data_hora);

  return (
    <div className="group bg-[#0D131F]/90 border border-slate-800/80 hover:border-slate-700/90 p-4 sm:p-5 rounded-2xl flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-lg shadow-black/20 hover:shadow-black/30 transition-all duration-200">
      <div className="flex items-start sm:items-center gap-4">
        {/* Avatar com inicial do cliente ou fallback */}
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/80 flex items-center justify-center font-bold text-amber-400 text-lg shadow-inner shrink-0">
          {cliente?.nome ? cliente.nome.charAt(0).toUpperCase() : "C"}
        </div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h4 className="font-bold text-base text-white tracking-tight">
              {cliente?.nome ?? "Cliente não encontrado"}
            </h4>

            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${currentBadge.bg} ${currentBadge.text}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${currentBadge.dot}`} />
              {agendamento.status}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
            {/* Data e Horário */}
            <span className="flex items-center gap-1.5 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800/80">
              <svg
                className="w-3.5 h-3.5 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {dataHoraFormatada}
            </span>

            {/* Serviço e Valor ou fallback */}
            <span className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-lg border border-emerald-500/20 font-medium">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
              {servico
                ? `${servico.nome_servico} • ${formatCurrencyBRL(servico.preco)}`
                : "Serviço não encontrado"}
            </span>

            {/* Telefone do Cliente (se houver) */}
            {cliente?.telefone && (
              <span className="hidden sm:inline-flex items-center gap-1 text-slate-500">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                {cliente.telefone}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Botões de Ação */}
      <div className="flex items-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-slate-800/60 justify-end">
        <button
          type="button"
          disabled={!podeFinalizar}
          onClick={() => onFinalizar(agendamento.id)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 border border-emerald-500/30 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-emerald-500/15 disabled:hover:text-emerald-300 active:scale-95 cursor-pointer shadow-sm"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          Finalizar
        </button>

        <button
          type="button"
          disabled={!podeCancelar}
          onClick={() => onCancelar(agendamento.id)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 bg-rose-500/15 text-rose-300 hover:bg-rose-500 hover:text-white border border-rose-500/30 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-rose-500/15 disabled:hover:text-rose-300 active:scale-95 cursor-pointer shadow-sm"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          Cancelar
        </button>
      </div>
    </div>
  );
}
