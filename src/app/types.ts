export type AgendamentoStatus = "PENDENTE" | "CONFIRMADO" | "CANCELADO" | "CONCLUIDO";

export type AgendamentoType = {
  id: number;
  cliente_id: number;
  servico_id: number;
  data_hora: Date;
  status: AgendamentoStatus;
  valor_servico: number;
};

export type Cliente = {
  id: number;
  nome: string;
  telefone: string;
};

export type FiltroStatus = AgendamentoStatus | "TODOS";

export type Servico = {
  id: number;
  nome_servico: string;
  preco: number;
  duracao_minutos: number;
};
