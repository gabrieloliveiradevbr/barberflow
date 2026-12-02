import type { Cliente } from "../types";

/*
 * Gera um ID numérico garantidamente único considerando os clientes já cadastrados.
*/

export function generateUniqueClientID(clientesExistentes: Cliente[]): number {
  let candidate = Date.now();
  const ids = new Set(clientesExistentes.map((c) => c.id));

  while (ids.has(candidate)) {
    candidate += 1;
  }

  return candidate;
}
