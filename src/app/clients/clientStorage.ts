import type { Cliente } from "../types";

export const STORAGE_KEY = "barberflow_clients";

export const CLIENTES_INICIAIS: Cliente[] = [
  { id: 1, nome: "Gabriel", telefone: "88998649420" },
  { id: 2, nome: "Marcos", telefone: "88998244420" },
  { id: 3, nome: "Emeson", telefone: "88998644320" },
  { id: 4, nome: "Paulo", telefone: "88998642420" },
  { id: 5, nome: "Tiburcio", telefone: "88998648420" },
];

/**
 * Valida se um objeto desconhecido possui a estrutura completa e válida de um Cliente.
 */
export function isValidCliente(item: unknown): item is Cliente {
  if (!item || typeof item !== "object") return false;

  const candidate = item as Record<string, unknown>;

  const idValido =
    typeof candidate.id === "number" && Number.isFinite(candidate.id) && Number.isInteger(candidate.id) && candidate.id > 0;

  const nomeValido =
    typeof candidate.nome === "string" && candidate.nome.trim().length >= 2;

  const telefoneDigits =
    typeof candidate.telefone === "string"
      ? candidate.telefone.replace(/\D/g, "")
      : "";

  const telefoneValido =
    telefoneDigits.length >= 10 && telefoneDigits.length <= 11;

  return idValido && nomeValido && telefoneValido;
}

export function loadClientes(): Cliente[] {
  if (typeof window === "undefined") {
    return [...CLIENTES_INICIAIS];
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);


    // Regra 1: Chave não existe
    if (raw === null) {
      saveClientes([...CLIENTES_INICIAIS]);
      return [...CLIENTES_INICIAIS];
    }

    const parsed = JSON.parse(raw);

    // Regra 2: Array vazio válido
    if (Array.isArray(parsed) && parsed.length === 0) {
      return [];
    }

    // Regra 3: Validar se é array e se todos os itens são válidos
    if (Array.isArray(parsed) && parsed.every(isValidCliente)) {
      return parsed;
    }

    // Se não for array ou algum item for inválido, recupera a carga inicial
    saveClientes([...CLIENTES_INICIAIS]);
    return [...CLIENTES_INICIAIS];
  } catch {
    // Regra 3 (recuperação): Erro no JSON.parse (dados corrompidos)
    saveClientes([...CLIENTES_INICIAIS]);
    return [...CLIENTES_INICIAIS];
  }
}

/**
 * Salva a lista de clientes no localStorage.
 */
export function saveClientes(clientes: Cliente[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clientes));
}

export type ValidacaoClienteErros = {
  nome?: string;
  telefone?: string;
};

/**
 * Valida os dados de entrada do formulário de cliente.
 */
export function validateClienteInput(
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
