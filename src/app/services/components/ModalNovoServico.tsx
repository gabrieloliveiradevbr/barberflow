"use client";

import { useEffect, useState, useCallback, type FormEvent } from "react";
import type { Servico } from "@/app/types";
import {
  validateServicoInput,
  type ValidacaoServicoErros,
} from "../servicesStorage";

export type ModalNovoServicoProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (servicoData: Omit<Servico, "id">) => void;
};

export default function ModalNovoServico({
  isOpen,
  onClose,
  onSave,
}: ModalNovoServicoProps) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [duracao, setDuracao] = useState("");
  const [errors, setErrors] = useState<ValidacaoServicoErros>({});

  // Limpa o formulário e erros
  const handleReset = useCallback(() => {
    setNome("");
    setPreco("");
    setDuracao("");
    setErrors({});
  }, []);

  // Fecha o modal garantindo limpeza dos campos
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

  // Se o modal não estiver aberto, não renderiza nada
  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const resultado = validateServicoInput(nome, preco, duracao);

    if (!resultado.isValid || !resultado.dadosValidados) {
      setErrors(resultado.errors);
      return;
    }

    // Salva o novo serviço através da callback recebida
    onSave(resultado.dadosValidados);

    // Regra 6: Limpa o formulário e fecha o modal após o sucesso
    handleClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-servico-titulo"
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#0D131F] p-6 sm:p-7 shadow-2xl shadow-black/60 space-y-6"
      >
        {/* Cabeçalho */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-5">
          <div>
            <h2
              id="modal-servico-titulo"
              className="text-xl font-bold tracking-tight text-white"
            >
              Novo Serviço
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Cadastre um novo serviço para sua barbearia.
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

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Nome do Serviço */}
          <div className="space-y-2">
            <label
              htmlFor="nome_servico"
              className="block text-sm font-medium text-slate-200"
            >
              Nome do Serviço <span className="text-amber-400">*</span>
            </label>
            <input
              id="nome_servico"
              type="text"
              value={nome}
              aria-invalid={Boolean(errors.nome)}
              aria-describedby={errors.nome ? "erro-nome-servico" : undefined}
              onChange={(e) => {
                setNome(e.target.value);
                if (errors.nome) setErrors((prev) => ({ ...prev, nome: undefined }));
              }}
              placeholder="Ex: Corte Masculino Premium"
              className={`w-full rounded-xl border bg-slate-900 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:ring-2 ${
                errors.nome
                  ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-slate-700 focus:border-amber-500 focus:ring-amber-500/20"
              }`}
            />
            {errors.nome && (
              <p id="erro-nome-servico" className="text-xs text-rose-400 font-medium">
                {errors.nome}
              </p>
            )}
          </div>

          {/* Preço e Duração em duas colunas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Preço */}
            <div className="space-y-2">
              <label
                htmlFor="preco_servico"
                className="block text-sm font-medium text-slate-200"
              >
                Preço (R$) <span className="text-amber-400">*</span>
              </label>
              <input
                id="preco_servico"
                type="text"
                inputMode="decimal"
                value={preco}
                aria-invalid={Boolean(errors.preco)}
                aria-describedby={errors.preco ? "erro-preco-servico" : undefined}
                onChange={(e) => {
                  setPreco(e.target.value);
                  if (errors.preco) setErrors((prev) => ({ ...prev, preco: undefined }));
                }}
                placeholder="Ex: 50,00"
                className={`w-full rounded-xl border bg-slate-900 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:ring-2 ${
                  errors.preco
                    ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                    : "border-slate-700 focus:border-amber-500 focus:ring-amber-500/20"
                }`}
              />
              {errors.preco && (
                <p id="erro-preco-servico" className="text-xs text-rose-400 font-medium">
                  {errors.preco}
                </p>
              )}
            </div>

            {/* Duração em minutos */}
            <div className="space-y-2">
              <label
                htmlFor="duracao_servico"
                className="block text-sm font-medium text-slate-200"
              >
                Duração (minutos) <span className="text-amber-400">*</span>
              </label>
              <input
                id="duracao_servico"
                type="number"
                min="1"
                step="1"
                value={duracao}
                aria-invalid={Boolean(errors.duracao)}
                aria-describedby={errors.duracao ? "erro-duracao-servico" : undefined}
                onChange={(e) => {
                  setDuracao(e.target.value);
                  if (errors.duracao) setErrors((prev) => ({ ...prev, duracao: undefined }));
                }}
                placeholder="Ex: 30"
                className={`w-full rounded-xl border bg-slate-900 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:ring-2 ${
                  errors.duracao
                    ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                    : "border-slate-700 focus:border-amber-500 focus:ring-amber-500/20"
                }`}
              />
              {errors.duracao && (
                <p id="erro-duracao-servico" className="text-xs text-rose-400 font-medium">
                  {errors.duracao}
                </p>
              )}
            </div>
          </div>

          {/* Ações do Formulário */}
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
              className="rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-400 hover:to-amber-500 active:scale-[0.98]"
            >
              Cadastrar Serviço
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
