"use client";

import { useState, useCallback, useEffect } from "react";
import type { Servico } from "../types";
import {
  loadServicos,
  saveServicos,
  generateUniqueId,
} from "./servicesStorage";
import CardServico from "./components/CardServico";
import ModalNovoServico from "./components/ModalNovoServico";

export default function ServicesPage() {
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [modalAberto, setModalAberto] = useState(false);

  useEffect(() => {
    // Carrega os dados no cliente de forma assíncrona após a montagem
    const timer = setTimeout(() => {
      setServicos(loadServicos());
      setIsMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Cadastro de novo serviço
  const handleSalvarServico = useCallback(
    (dados: Omit<Servico, "id">) => {
      const novoServico: Servico = {
        id: generateUniqueId(servicos),
        ...dados,
      };
      const listaAtualizada = [novoServico, ...servicos];

      setServicos(listaAtualizada);
      saveServicos(listaAtualizada);
    },
    [servicos]
  );

  // Exclusão de serviço com confirmação
  const handleExcluirServico = useCallback(
    (id: number, nome: string) => {
      const confirmou = window.confirm(
        `Deseja realmente excluir o serviço "${nome}"?`
      );

      if (!confirmou) return;

      const listaAtualizada = servicos.filter((s) => s.id !== id);

      setServicos(listaAtualizada);
      saveServicos(listaAtualizada);
    },
    [servicos]
  );

  return (
    <div className="space-y-8">
      {/* Cabeçalho da Página */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Serviços
            </h1>
            {isMounted && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800/80 text-amber-300 border border-slate-700/50">
                {servicos.length} {servicos.length === 1 ? "serviço" : "serviços"}
              </span>
            )}
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Gerencie o catálogo de serviços, preços e durações da sua barbearia
          </p>
        </div>

        {/* Botão de Ação: Novo Serviço */}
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
            <span>Novo Serviço</span>
          </button>
        </div>
      </header>

      {/* Área Principal de Conteúdo */}
      <main>
        {!isMounted ? (
          /* Esqueleto de carregamento enquanto o cliente inicializa o localStorage */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse">
            {[1, 2, 3].map((placeholder) => (
              <div
                key={placeholder}
                className="h-36 rounded-2xl border border-slate-800/60 bg-[#0D131F]/50"
              />
            ))}
          </div>
        ) : servicos.length === 0 ? (
          /* Estado Vazio (Empty State) */
          <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-slate-800/80 bg-[#0D131F]/40 flex flex-col items-center justify-center">
            <div className="w-14 h-14 rounded-2xl bg-slate-800/60 border border-slate-700/50 flex items-center justify-center text-slate-400 mb-4 shadow-inner">
              <svg
                className="w-7 h-7 text-amber-400/80"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879a3 3 0 11-4.242-4.242L10.757 10.757m0 0l-2.878-2.878a3 3 0 114.242-4.242L15 6.5"
                />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-white">
              Nenhum serviço cadastrado
            </h3>
            <p className="text-sm text-slate-400 mt-1 max-w-sm">
              Você ainda não possui serviços disponíveis no catálogo. Adicione o seu primeiro serviço para começar.
            </p>
            <button
              type="button"
              onClick={() => setModalAberto(true)}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 border border-slate-800 hover:border-slate-700 text-xs font-semibold transition"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>Cadastrar Primeiro Serviço</span>
            </button>
          </div>
        ) : (
          /* Grid de Cards dos Serviços */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {servicos.map((servico) => (
              <CardServico
                key={servico.id}
                servico={servico}
                onExcluir={handleExcluirServico}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal de Cadastro */}
      <ModalNovoServico
        isOpen={modalAberto}
        onClose={() => setModalAberto(false)}
        onSave={handleSalvarServico}
      />
    </div>
  );
}
