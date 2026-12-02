"use client";

import { useState, useCallback } from "react";
import type {
  AgendamentoType,
  Cliente,
  Servico,
  FiltroStatus,
} from "./types";
import MetricCard from "./components/MetricCard";
import Header from "./components/Header";
import FilterButton from "./components/FilterButton";
import ModalButton from "./components/ModalButton";
import CardAgendamento from "./components/CardAgendamento";
import ModalNovoAgendamento, {
  type NovoAgendamentoData,
} from "./components/modal/ModalNovoAgendamento";

const FILTROS_DISPONIVEIS: FiltroStatus[] = [
  "TODOS",
  "PENDENTE",
  "CONFIRMADO",
  "CANCELADO",
  "CONCLUIDO",
];

export default function Home() {
  const [filtro, setFiltro] = useState<FiltroStatus>("TODOS");
  const [modalAberto, setModalAberto] = useState(false);

  const clientes: Cliente[] = [
    { id: 1, nome: "João", telefone: "88999990000" },
    { id: 2, nome: "Pedro", telefone: "88988880000" },
  ];

  const servicos: Servico[] = [
    { id: 1, nome_servico: "Corte Masculino", preco: 50, duracao_minutos: 30 },
    { id: 2, nome_servico: "Barba", preco: 30, duracao_minutos: 20 },
    { id: 3, nome_servico: "Sobrancelha", preco: 15, duracao_minutos: 15 },
    { id: 4, nome_servico: "Corte e Barba", preco: 70, duracao_minutos: 50 },
  ];

  const [agendamentos, setAgendamentos] = useState<AgendamentoType[]>([
    {
      id: 1,
      cliente_id: 1,
      servico_id: 1,
      data_hora: new Date("2024-10-28T14:00:00"),
      status: "CONFIRMADO",
      valor_servico: 50,
    },
    {
      id: 2,
      cliente_id: 2,
      servico_id: 2,
      data_hora: new Date("2024-10-28T14:30:00"),
      status: "CANCELADO",
      valor_servico: 30,
    },
  ]);

  const agendamentosFiltrados = agendamentos.filter(
    (agendamento) => filtro === "TODOS" || agendamento.status === filtro
  );

  // Criação de novo agendamento com status inicial "CONFIRMADO"
  const handleCriarAgendamento = useCallback((dados: NovoAgendamentoData) => {
    const novoAgendamento: AgendamentoType = {
      id: Date.now(),
      status: "CONFIRMADO",
      ...dados,
    };

    setAgendamentos((anteriores) => [novoAgendamento, ...anteriores]);
    // Responsabilidade de fechar o modal centralizada na página pai
    setModalAberto(false);
  }, []);

  // Transição de status para CONCLUIDO
  const handleFinalizarAgendamento = useCallback((id: number) => {
    setAgendamentos((anteriores) =>
      anteriores.map((a) =>
        a.id === id ? { ...a, status: "CONCLUIDO" } : a
      )
    );
  }, []);

  // Transição de status para CANCELADO
  const handleCancelarAgendamento = useCallback((id: number) => {
    setAgendamentos((anteriores) =>
      anteriores.map((a) =>
        a.id === id ? { ...a, status: "CANCELADO" } : a
      )
    );
  }, []);

  return (
    <div className="space-y-6">
      <Header />

      {/* Cards de Métricas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Agendamentos de hoje"
          value={12}
          color="cyan"
        />
        <MetricCard
          title="Clientes cadastrados"
          value={48}
          color="amber"
        />
        <MetricCard
          title="Faturamento do dia"
          value="R$ 580,00"
          color="green"
        />
        <MetricCard
          title="Agendamentos pendentes"
          value={5}
          color="red"
        />
      </div>

      {/* Barra de Filtros e Disparador de Novo Agendamento */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
        <div className="inline-flex p-1.5 bg-[#0D131F]/90 border border-slate-800/80 rounded-2xl gap-1 overflow-x-auto shadow-inner">
          {FILTROS_DISPONIVEIS.map((tipo) => (
            <FilterButton
              key={tipo}
              tipo={tipo}
              active={filtro === tipo}
              quandoFiltrar={() => setFiltro(tipo)}
            />
          ))}
        </div>

        <div className="flex sm:justify-end">
          <ModalButton
            tipo="Novo Agendamento"
            abrirModal={() => setModalAberto((aberto) => !aberto)}
          />
        </div>
      </div>

      {/* Listagem de Agendamentos */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-bold tracking-tight text-white">
              Agendamentos de Hoje
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800/80 text-slate-300 border border-slate-700/50">
              {agendamentosFiltrados.length}
            </span>
          </div>
        </div>

        <div>
          {agendamentosFiltrados.length === 0 ? (
            /* Estado Vazio */
            <div className="text-center py-14 px-4 rounded-2xl border border-dashed border-slate-800/80 bg-[#0D131F]/40">
              <div className="w-12 h-12 rounded-2xl bg-slate-800/60 border border-slate-700/50 mx-auto flex items-center justify-center text-slate-400 mb-3">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h4 className="text-sm font-semibold text-slate-200">
                Nenhum agendamento encontrado
              </h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Não existem agendamentos para o filtro &quot;{filtro}&quot;. Escolha outro filtro acima.
              </p>
            </div>
          ) : (
            /* Lista de Cards */
            <div className="space-y-3">
              {agendamentosFiltrados.map((agendamento) => {
                const cliente = clientes.find(
                  (c) => c.id === agendamento.cliente_id
                );
                const servico = servicos.find(
                  (s) => s.id === agendamento.servico_id
                );

                return (
                  <CardAgendamento
                    key={agendamento.id}
                    agendamento={agendamento}
                    cliente={cliente}
                    servico={servico}
                    onFinalizar={handleFinalizarAgendamento}
                    onCancelar={handleCancelarAgendamento}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Modal de Cadastro (fixed fullscreen – fora do fluxo de layout) */}
      <ModalNovoAgendamento
        isOpen={modalAberto}
        clientes={clientes}
        servicos={servicos}
        onClose={() => setModalAberto(false)}
        onSave={handleCriarAgendamento}
      />
    </div>
  );
}
