/**
 * Formata um valor numérico para a moeda brasileira (BRL).
 * Exemplo: 50 -> "R$ 50,00"
 */
export function formatCurrencyBRL(value: number): string {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return "R$ 0,00";
  }

  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

/**
 * Formata uma data/hora para exibição no padrão brasileiro.
 * Preserva o comportamento atual de fuso horário local e trata entradas inválidas com segurança.
 * Exemplo: Date("2024-10-28T14:00:00") -> "28/10 14:00"
 */
export function formatDateTimeBR(dateInput: Date | string | number): string {
  if (!dateInput) {
    return "Data indisponível";
  }

  const dateObj = dateInput instanceof Date ? dateInput : new Date(dateInput);

  if (!Number.isFinite(dateObj.getTime())) {
    return "Data indisponível";
  }

  return dateObj.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}
