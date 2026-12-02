import { Servico } from "../types";

export const STORAGE_KEY = "barberflow_services";

export const SERVICOS_INICIAIS: Servico[] = [
  { id: 1, nome_servico: "Corte Masculino", preco: 50, duracao_minutos: 30 },
  { id: 2, nome_servico: "Barba", preco: 30, duracao_minutos: 20 },
  { id: 3, nome_servico: "Sobrancelha", preco: 15, duracao_minutos: 15 },
  { id: 4, nome_servico: "Corte e Barba", preco: 70, duracao_minutos: 50 },
  { id: 5, nome_servico: "Pezinho", preco: 5, duracao_minutos: 15 }
];

/**
 * Valida se um objeto desconhecido possui a estrutura completa e válida de um Servico.
 */
export function isValidServico(item: unknown): item is Servico {
  if (!item || typeof item !== "object") return false;

  const candidate = item as Record<string, unknown>;

  const idValido =
    typeof candidate.id === "number" &&
    Number.isFinite(candidate.id);

  const nomeValido =
    typeof candidate.nome_servico === "string" &&
    candidate.nome_servico.trim().length >= 2;

  const precoValido =
    typeof candidate.preco === "number" &&
    Number.isFinite(candidate.preco) &&
    candidate.preco > 0;

  const duracaoValida =
    typeof candidate.duracao_minutos === "number" &&
    Number.isFinite(candidate.duracao_minutos) &&
    Number.isInteger(candidate.duracao_minutos) &&
    candidate.duracao_minutos > 0;

  return idValido && nomeValido && precoValido && duracaoValida;
}

/**
 * Carrega a lista de serviços do localStorage seguindo as regras de negócio:
 * 1. Se a chave não existir (null): carrega os 4 serviços iniciais e salva no storage.
 * 2. Se for um array vazio ([]): respeita a lista vazia (não recarrega os iniciais).
 * 3. Se os dados estiverem corrompidos ou forem inválidos: recupera a carga inicial e atualiza o storage.
 */
export function loadServicos(): Servico[] {
  if (typeof window === "undefined") {
    return SERVICOS_INICIAIS;
  }

  const raw = localStorage.getItem(STORAGE_KEY);

  // Regra 1: Chave não existe
  if (raw === null) {
    saveServicos(SERVICOS_INICIAIS);
    return SERVICOS_INICIAIS;
  }

  try {
    const parsed = JSON.parse(raw);

    // Regra 2: Array vazio válido
    if (Array.isArray(parsed) && parsed.length === 0) {
      return [];
    }

    // Regra 3: Validar se é array e se todos os itens são válidos
    if (Array.isArray(parsed) && parsed.every(isValidServico)) {
      return parsed;
    }

    // Se não for array ou algum item for inválido, recupera a carga inicial
    saveServicos(SERVICOS_INICIAIS);
    return SERVICOS_INICIAIS;
  } catch {
    // Regra 3 (recuperação): Erro no JSON.parse (dados corrompidos)
    saveServicos(SERVICOS_INICIAIS);
    return SERVICOS_INICIAIS;
  }
}

/**
 * Salva a lista de serviços no localStorage.
 */
export function saveServicos(servicos: Servico[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(servicos));
}

/**
 * Gera um ID numérico garantidamente único considerando os serviços já cadastrados.
 */
export function generateUniqueId(servicosExistentes: Servico[]): number {
  let candidate = Date.now();
  const ids = new Set(servicosExistentes.map((s) => s.id));

  while (ids.has(candidate)) {
    candidate += 1;
  }

  return candidate;
}

export type ValidacaoServicoErros = {
  nome?: string;
  preco?: string;
  duracao?: string;
};

/**
 * Valida os dados de entrada do formulário aplicando trim() e checagens obrigatórias.
 */
export function validateServicoInput(
  nome: string,
  precoStr: string,
  duracaoStr: string
): { isValid: boolean; errors: ValidacaoServicoErros; dadosValidados?: Omit<Servico, "id"> } {
  const errors: ValidacaoServicoErros = {};
  const nomeTrimmed = nome.trim();

  if (nomeTrimmed.length < 2) {
    errors.nome = "O nome do serviço deve ter pelo menos 2 caracteres.";
  }

  let precoValidoNum: number | undefined;
  const precoTrimmed = precoStr.trim();
  const precoRegex = /^\d+([.,]\d+)?$/;

  if (!precoTrimmed || !precoRegex.test(precoTrimmed)) {
    errors.preco = "O preço deve ser um valor numérico válido (ex: 50 ou 50,00).";
  } else {
    const precoNum = Number(precoTrimmed.replace(",", "."));
    if (!Number.isFinite(precoNum) || precoNum <= 0) {
      errors.preco = "O preço deve ser um valor maior que zero.";
    } else {
      precoValidoNum = precoNum;
    }
  }

  let duracaoValidaNum: number | undefined;
  const duracaoTrimmed = duracaoStr.trim();
  const duracaoRegex = /^\d+$/;

  if (!duracaoTrimmed || !duracaoRegex.test(duracaoTrimmed)) {
    errors.duracao = "A duração deve ser um número inteiro de minutos maior que zero.";
  } else {
    const duracaoNum = Number(duracaoTrimmed);
    if (!Number.isFinite(duracaoNum) || !Number.isInteger(duracaoNum) || duracaoNum <= 0) {
      errors.duracao = "A duração deve ser um número inteiro de minutos maior que zero.";
    } else {
      duracaoValidaNum = duracaoNum;
    }
  }

  const isValid = Object.keys(errors).length === 0;

  return {
    isValid,
    errors,
    dadosValidados:
      isValid && precoValidoNum !== undefined && duracaoValidaNum !== undefined
        ? {
            nome_servico: nomeTrimmed,
            preco: precoValidoNum,
            duracao_minutos: duracaoValidaNum,
          }
        : undefined,
  };
}
