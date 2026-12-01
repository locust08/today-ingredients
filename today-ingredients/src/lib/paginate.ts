/** Split a list into numbered pages (1-based). Out-of-range pages are clamped. */
export function paginate<T>(list: T[], page: number, perPage: number) {
  const pages = Math.max(1, Math.ceil(list.length / perPage));
  const current = Math.min(Math.max(1, page), pages);
  const start = (current - 1) * perPage;
  return { items: list.slice(start, start + perPage), page: current, pages, total: list.length };
}

/** `?page=` value as a page number; anything that is not a positive whole number is page 1. */
export function pageFromQuery(value: string | null): number {
  return value && /^\d+$/.test(value) && Number(value) > 0 ? Number(value) : 1;
}
