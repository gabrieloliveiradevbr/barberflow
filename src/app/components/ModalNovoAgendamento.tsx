"use client";

import { useState, useEffect, useCallback, type FormEvent } from "react";
import type { Cliente, Servico } from "../types";
import { formatCurrencyBRL } from "../../utils/formatters";

export const HORARIOS_DISPONIVEIS = [
  "08:00", "08:30",
  "09:00", "09:30",
  "10:00", "10:30",
  "11:00", "11:30",
  "12:00", "12:30",
  "13:00", "13:30",
  "14:00", "14:30",
  "15:00", "15:30",
  "16:00", "16:30",
  "17:00", "17:30",
  "18:00", "18:30",
  "19:00",
];

export type NovoAgendamentoData = {
  cliente_id: number;
  servico_id: number;
  data_hora: Date;
  valor_servico: number;
};

export type ModalNovoAgendamentoProps = {
  isOpen: boolean;
  clientes: Cliente[];
  servicos: Servico[];
  onClose: () => void;
  onSave: (dados: NovoAgendamentoData) => void;
};

export default function ModalNovoAgendamento({
  isOpen,
  clientes,
  servicos,
  onClose,
  onSave,
}: ModalNovoAgendamentoProps) {
  const [clienteId, setClienteId] = useState("");
  const [servicoId, setServicoId] = useState("");
  const [data, setData] = useState("");
  const [horario, setHorario] = useState("");
  const [errors, setErrors] = useState<{
    cliente?: string;
    servico?: string;
    data?: string;
    horario?: string;
  }>({});

  // Limpa os dados do formulário
  const handleReset = useCallback(() => {
    setClienteId("");
    setServicoId("");
    setData("");
    setHorario("");
    setErrors({});
  }, []);

  const handleClose = useCallback(() => {
    handleReset();
    onClose();
  }, [handleReset, onClose]);

  // Fecha ao pressionar ESC
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) {
    return null;
  }

  // Fecha ao clicar no backdrop (fora do container)
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) handleClose();
  };

  // Preço reativo baseado no serviço atualmente selecionado
  const servicoSelecionado = servicos.find((s) => s.id === Number(servicoId));
  const valorFormatado = servicoSelecionado
    ? formatCurrencyBRL(servicoSelecionado.preco)
    : "R$ 0,00";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const novosErros: typeof errors = {};

    if (!clienteId) {
      novosErros.cliente = "Selecione um cliente.";
    }
    if (!servicoId) {
      novosErros.servico = "Selecione um serviço.";
    }
    if (!data) {
      novosErros.data = "Informe a data do agendamento.";
    }
    if (!horario) {
      novosErros.horario = "Selecione um horário.";
    }

    if (Object.keys(novosErros).length > 0) {
      setErrors(novosErros);
      return;
    }

    const clienteNum = Number(clienteId);
    const servicoNum = Number(servicoId);
    const servicoEncontrado = servicos.find((s) => s.id === servicoNum);
    const dataHoraObj = new Date(`${data}T${horario}:00`);

    // Dispara apenas onSave(dados). O fechamento é delegado ao componente pai
    onSave({
      cliente_id: clienteNum,
      servico_id: servicoNum,
      data_hora: dataHoraObj,
      valor_servico: servicoEncontrado ? servicoEncontrado.preco : 0,
    });

    // Limpa o formulário após a submissão válida
    handleReset();
  };

  return (
    /* Overlay fullscreen com backdrop escuro */
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-titulo"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      {/* Container do modal */}
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#0D131F] p-5 sm:p-7 shadow-2xl shadow-black/40 space-y-6 overflow-y-auto max-h-[90vh]">
      {/* Cabeçalho */}
      <div className="flex items-start justify-between border-b border-slate-800 pb-5">
        <div>
          <h2 id="modal-titulo" className="text-xl font-bold tracking-tight text-white">
            Novo agendamento
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Preencha os dados para reservar um horário.
          </p>
        </div>

        <button
          type="button"
          onClick={handleClose}
          aria-label="Fechar formulário"
          className="rounded-xl border border-slate-700 bg-slate-800/70 p-2 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Cliente e serviço */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label
              htmlFor="cliente"
              className="block text-sm font-medium text-slate-200"
            >
              Cliente <span className="text-emerald-400">*</span>
            </label>

            <select
              id="cliente"
              value={clienteId}
              onChange={(e) => {
                setClienteId(e.target.value);
                if (errors.cliente) setErrors((prev) => ({ ...prev, cliente: undefined }));
              }}
              className={`w-full rounded-xl border bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:ring-2 ${
                errors.cliente
                  ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-slate-700 focus:border-emerald-500 focus:ring-emerald-500/20"
              }`}
            >
              <option value="" disabled>
                Selecione um cliente
              </option>

              {clientes.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nome}
                </option>
              ))}
            </select>
            {errors.cliente && (
              <p className="text-xs text-rose-400 font-medium">{errors.cliente}</p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="servico"
              className="block text-sm font-medium text-slate-200"
            >
              Serviço <span className="text-emerald-400">*</span>
            </label>

            <select
              id="servico"
              value={servicoId}
              onChange={(e) => {
                setServicoId(e.target.value);
                if (errors.servico) setErrors((prev) => ({ ...prev, servico: undefined }));
              }}
              className={`w-full rounded-xl border bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:ring-2 ${
                errors.servico
                  ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-slate-700 focus:border-emerald-500 focus:ring-emerald-500/20"
              }`}
            >
              <option value="" disabled>
                Selecione um serviço
              </option>

              {servicos.map((servico) => (
                <option key={servico.id} value={servico.id}>
                  {servico.nome_servico} — {formatCurrencyBRL(servico.preco)}
                </option>
              ))}
            </select>
            {errors.servico && (
              <p className="text-xs text-rose-400 font-medium">{errors.servico}</p>
            )}
          </div>
        </div>

        {/* Data e horário */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-200">
            Data e horário
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label
                htmlFor="data"
                className="block text-xs font-medium text-slate-400"
              >
                Data do agendamento <span className="text-emerald-400">*</span>
              </label>

              <input
                id="data"
                type="date"
                value={data}
                onChange={(e) => {
                  setData(e.target.value);
                  if (errors.data) setErrors((prev) => ({ ...prev, data: undefined }));
                }}
                className={`w-full min-w-0 rounded-xl border bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:ring-2 ${
                  errors.data
                    ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                    : "border-slate-700 focus:border-emerald-500 focus:ring-emerald-500/20"
                }`}
              />
              {errors.data && (
                <p className="text-xs text-rose-400 font-medium">{errors.data}</p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="horario"
                className="block text-xs font-medium text-slate-400"
              >
                Horário <span className="text-emerald-400">*</span>
              </label>

              <select
                id="horario"
                value={horario}
                onChange={(e) => {
                  setHorario(e.target.value);
                  if (errors.horario) setErrors((prev) => ({ ...prev, horario: undefined }));
                }}
                className={`w-full rounded-xl border bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:ring-2 ${
                  errors.horario
                    ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                    : "border-slate-700 focus:border-emerald-500 focus:ring-emerald-500/20"
                }`}
              >
                <option value="" disabled>
                  Selecione um horário
                </option>

                {HORARIOS_DISPONIVEIS.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
              {errors.horario && (
                <p className="text-xs text-rose-400 font-medium">{errors.horario}</p>
              )}
            </div>
          </div>
        </div>

        {/* Valor do serviço */}
        <div className="flex items-center justify-between gap-4 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4">
          <div>
            <p className="text-sm font-medium text-slate-200">
              Valor do serviço
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Definido pelo serviço selecionado
            </p>
          </div>

          <span className="text-xl font-bold tracking-tight text-emerald-400">
            {valorFormatado}
          </span>
        </div>

        {/* Ações */}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 border-t border-slate-800 pt-5">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl border border-slate-700 bg-slate-800/70 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-700 hover:text-white"
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/15 transition hover:from-emerald-400 hover:to-teal-500 active:scale-[0.98] cursor-pointer"
          >
            Cadastrar agendamento
          </button>
        </div>
      </form>
      </div>
    </div>
  );
}
