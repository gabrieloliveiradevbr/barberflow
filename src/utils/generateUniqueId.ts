export function generateUniqueId(itensExistentes: { id: number }[]): number {
  let candidate = Date.now();
  const ids = new Set(itensExistentes.map((item) => item.id));

  while (ids.has(candidate)) {
    candidate += 1;
  }

  return candidate;
}
