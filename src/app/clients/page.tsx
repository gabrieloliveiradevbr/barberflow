"use client";

import { useState, useCallback, useEffect } from "react";
import type { Cliente } from "@/app/types";
import { generateUniqueId } from "@/utils/generateUniqueId";
import CardCliente from "./components/CardCliente";
import ModalCliente from "./components/ModalCliente";
import { loadClientes, saveClientes } from "./clientStorage";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import CardGridSkeleton from "@/components/ui/CardGridSkeleton";

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [modalAberto, setModalAberto] = useState(false);
  const [clienteSelecionado, setClienteSelecionado] = useState<Cliente | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setClientes(loadClientes())
      setIsMounted(true)
    }, 0)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isMounted) return;
    saveClientes(clientes)
  }, [clientes, isMounted])

  const handleSalvarCliente = useCallback(
    (dados: Omit<Cliente, "id">) => {
      setClientes((anteriores) => {
        if (clienteSelecionado) {
          return anteriores.map((cliente) => {
            if (cliente.id === clienteSelecionado.id) {
              return { ...cliente, ...dados };
            }

            return cliente;
          });
        }

        return [
          {
            id: generateUniqueId(anteriores),
            ...dados,
          },
          ...anteriores,
        ];
      });

      setClienteSelecionado(null);
    },
    [clienteSelecionado]
  );

  const handleExcluirCliente = useCallback((id: number) => {
    setClientes((anteriores) => anteriores.filter((c) => c.id !== id));
  }, []);

  const handleEditarCliente = useCallback(
    (id: number) => {
      const clienteEdit = clientes.find((c) => c.id === id);
      if (!clienteEdit) return;

      setClienteSelecionado(clienteEdit);
      setModalAberto(true);
    },
    [clientes]
  );

  return (
    <div className="space-y-8">
      <PageHeader
        title="Clientes"
        subtitle="Gerencie os clientes da sua barbearia"
        badgeText={
          isMounted
            ? `${clientes.length} ${clientes.length === 1 ? "cliente" : "clientes"}`
            : undefined
        }
        buttonLabel="Novo Cliente"
        onAction={() => setModalAberto(true)}
      />

      {/* Área Principal de Conteúdo */}
      <section>
        {!isMounted ? (
          <CardGridSkeleton count={3} heightClass="h-24" />
        ) : clientes.length === 0 ? (
          <EmptyState
            title="Nenhum cliente cadastrado"
            description="Adicione seu primeiro cliente para agilizar os agendamentos da barbearia."
            actionLabel="+ Cadastrar primeiro cliente"
            onAction={() => setModalAberto(true)}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {clientes.map((cliente) => (
              <CardCliente
                key={cliente.id}
                cliente={cliente}
                onExcluir={handleExcluirCliente}
                onEdit={handleEditarCliente}
              />
            ))}
          </div>
        )}
      </section>

      <ModalCliente
        isOpen={modalAberto}
        onClose={() => { setModalAberto(false); setClienteSelecionado(null); }}
        onSave={handleSalvarCliente}
        cliente={clienteSelecionado}
      />
    </div>
  );
}
