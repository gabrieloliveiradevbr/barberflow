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

export type MetricCardProps = {
  title: string;
  value: number | string;
  color: "cyan" | "amber" | "white" | "red" | "green";
};

export type FiltroStatus = AgendamentoStatus | "TODOS";

export type FilterButtonProps = {
  tipo: FiltroStatus;
  active: boolean;
  quandoFiltrar: () => void;
};

export type Servico = {
  id: number;
  nome_servico: string;
  preco: number;
  duracao_minutos: number;
};

export type ModalButtonProps = {
  tipo: string;
  abrirModal: () => void;
};
