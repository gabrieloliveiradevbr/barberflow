"use client";

import { useEffect, useState, useCallback, type FormEvent } from "react";
import type { Cliente } from "../../types";

export type ModalCadastrarClienteProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (clienteData: Omit<Cliente, "id">) => void;
};

type ValidacaoClienteErros = {
  nome?: string;
  telefone?: string;
};

function validateClienteInput(
  nome: string,
  telefone: string
): {
  isValid: boolean;
  errors: ValidacaoClienteErros;
  dadosValidados?: Omit<Cliente, "id">;
} {
  const errors: ValidacaoClienteErros = {};
  const nomeTrimmed = nome.trim();
  const telefoneDigits = telefone.replace(/\D/g, "");

  if (nomeTrimmed.length < 2) {
    errors.nome = "O nome do cliente deve ter pelo menos 2 caracteres.";
  }

  if (telefoneDigits.length < 10 || telefoneDigits.length > 11) {
    errors.telefone = "Informe um telefone válido com DDD (10 ou 11 dígitos).";
  }

  const isValid = Object.keys(errors).length === 0;

  return {
    isValid,
    errors,
    dadosValidados: isValid
      ? {
          nome: nomeTrimmed,
          telefone: telefoneDigits,
        }
      : undefined,
  };
}

export default function ModalCadastrarCliente({
  isOpen,
  onClose,
  onSave,
}: ModalCadastrarClienteProps) {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [errors, setErrors] = useState<ValidacaoClienteErros>({});

  const handleReset = useCallback(() => {
    setNome("");
    setTelefone("");
    setErrors({});
  }, []);

  const handleClose = useCallback(() => {
    handleReset();
    onClose();
  }, [handleReset, onClose]);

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const resultado = validateClienteInput(nome, telefone);

    if (!resultado.isValid || !resultado.dadosValidados) {
      setErrors(resultado.errors);
      return;
    }

    onSave(resultado.dadosValidados);
    handleClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-cliente-titulo"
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
              id="modal-cliente-titulo"
              className="text-xl font-bold tracking-tight text-white"
            >
              Novo Cliente
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Cadastre um novo cliente para sua barbearia.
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
          {/* Nome do Cliente */}
          <div className="space-y-2">
            <label
              htmlFor="nome_cliente"
              className="block text-sm font-medium text-slate-200"
            >
              Nome do Cliente <span className="text-amber-400">*</span>
            </label>
            <input
              id="nome_cliente"
              type="text"
              value={nome}
              aria-invalid={Boolean(errors.nome)}
              aria-describedby={errors.nome ? "erro-nome-cliente" : undefined}
              onChange={(e) => {
                setNome(e.target.value);
                if (errors.nome) {
                  setErrors((prev) => ({ ...prev, nome: undefined }));
                }
              }}
              placeholder="Ex: João Silva"
              className={`w-full rounded-xl border bg-slate-900 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:ring-2 ${
                errors.nome
                  ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-slate-700 focus:border-amber-500 focus:ring-amber-500/20"
              }`}
            />
            {errors.nome && (
              <p id="erro-nome-cliente" className="text-xs text-rose-400 font-medium">
                {errors.nome}
              </p>
            )}
          </div>

          {/* Telefone */}
          <div className="space-y-2">
            <label
              htmlFor="telefone_cliente"
              className="block text-sm font-medium text-slate-200"
            >
              Telefone / WhatsApp <span className="text-amber-400">*</span>
            </label>
            <input
              id="telefone_cliente"
              type="tel"
              inputMode="tel"
              value={telefone}
              aria-invalid={Boolean(errors.telefone)}
              aria-describedby={errors.telefone ? "erro-telefone-cliente" : undefined}
              onChange={(e) => {
                setTelefone(e.target.value);
                if (errors.telefone) {
                  setErrors((prev) => ({ ...prev, telefone: undefined }));
                }
              }}
              placeholder="Ex: (88) 99999-0000"
              className={`w-full rounded-xl border bg-slate-900 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:ring-2 ${
                errors.telefone
                  ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                  : "border-slate-700 focus:border-amber-500 focus:ring-amber-500/20"
              }`}
            />
            {errors.telefone && (
              <p id="erro-telefone-cliente" className="text-xs text-rose-400 font-medium">
                {errors.telefone}
              </p>
            )}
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
              Cadastrar Cliente
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
