"use client";

import { useState, useCallback, useEffect } from "react";
import type { Servico } from "@/app/types";
import {
  loadServicos,
  saveServicos
} from "./servicesStorage";
import CardServico from "./components/CardServico";
import ModalNovoServico from "./components/ModalNovoServico";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import CardGridSkeleton from "@/components/ui/CardGridSkeleton";
import { generateUniqueId } from "@/utils/generateUniqueId";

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
      setServicos((anteriores) => {
        const listaAtualizada = [
          {
            id: generateUniqueId(anteriores),
            ...dados
          },
          ...anteriores
        ];

        saveServicos(listaAtualizada);
        return listaAtualizada;
      });
    },
    []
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
      <PageHeader
        title="Serviços"
        subtitle="Gerencie o catálogo de serviços, preços e durações da sua barbearia"
        badgeText={
          isMounted
            ? `${servicos.length} ${servicos.length === 1 ? "serviço" : "serviços"}`
            : undefined
        }
        buttonLabel="Novo Serviço"
        onAction={() => setModalAberto(true)}
      />

      {/* Área Principal de Conteúdo */}
      <section>
        {!isMounted ? (
          <CardGridSkeleton count={3} heightClass="h-36" />
        ) : servicos.length === 0 ? (
          <EmptyState
            title="Nenhum serviço cadastrado"
            description="Você ainda não possui serviços disponíveis no catálogo. Adicione o seu primeiro serviço para começar."
            actionLabel="+ Cadastrar Primeiro Serviço"
            onAction={() => setModalAberto(true)}
            icon={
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
            }
          />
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
      </section>

      {/* Modal de Cadastro */}
      <ModalNovoServico
        isOpen={modalAberto}
        onClose={() => setModalAberto(false)}
        onSave={handleSalvarServico}
      />
    </div>
  );
}
