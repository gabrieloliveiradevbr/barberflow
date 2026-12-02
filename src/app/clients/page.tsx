"use client";

import { useState, useCallback } from "react";
import type { Cliente } from "../types";
import { generateUniqueClientID } from "./clientStorage";
import ModalCadastrarCliente from "./components/ModalCadastrarCliente";

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [modalAberto, setModalAberto] = useState(false);

  const handleSalvarCliente = useCallback(
    (dados: Omit<Cliente, "id">) => {
      setClientes((anteriores) => [
        {
          id: generateUniqueClientID(anteriores),
          ...dados,
        },
        ...anteriores,
      ]);
    },
    []
  );

  return (
    <div className="space-y-8">
      {/* Cabeçalho da Página */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Clientes
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800/80 text-amber-300 border border-slate-700/50">
              {clientes.length} {clientes.length === 1 ? "cliente" : "clientes"}
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Gerencie os clientes da sua barbearia
          </p>
        </div>

        {/* Botão de Cliente */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setModalAberto(true)}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v16m8-8H4"
              />
            </svg>
            <span>Cadastrar Cliente</span>
          </button>
        </div>
      </header>

      {/* Área Principal de Conteúdo */}
      <main>
        {clientes.length === 0 ? (
          <p className="text-sm text-slate-400">
            Nenhum cliente cadastrado ainda.
          </p>
        ) : (
          <ul className="space-y-2">
            {clientes.map((cliente) => (
              <li
                key={cliente.id}
                className="rounded-xl border border-slate-800 bg-[#0D131F] px-4 py-3 text-sm text-slate-200 flex items-center justify-between"
              >
                <span className="font-medium text-white">{cliente.nome}</span>
                <span className="text-slate-400">{cliente.telefone}</span>
              </li>
            ))}
          </ul>
        )}
      </main>

      <ModalCadastrarCliente
        isOpen={modalAberto}
        onClose={() => setModalAberto(false)}
        onSave={handleSalvarCliente}
      />
    </div>
  );
}
