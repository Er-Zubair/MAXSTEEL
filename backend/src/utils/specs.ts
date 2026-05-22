/** Normalize specs from DB (Postgres string[] or SQLite Json). */
export function parseSpecs(specs: unknown): string[] {
  if (Array.isArray(specs)) {
    return specs.filter((s): s is string => typeof s === "string");
  }
  if (typeof specs === "string") {
    try {
      const parsed = JSON.parse(specs);
      return Array.isArray(parsed) ? parsed.filter((s) => typeof s === "string") : [];
    } catch {
      return [];
    }
  }
  return [];
}

export function formatProduct<T extends { specs: unknown }>(product: T): T & { specs: string[] } {
  return { ...product, specs: parseSpecs(product.specs) };
}
