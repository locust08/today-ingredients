/** At most four related products: the editor's picks, else the first four others. */
export function pickRelated<T extends { slug: string }>(current: string, all: T[], picked: T[] = []): T[] {
  const others = (list: T[]) => list.filter((p) => p.slug !== current).slice(0, 4);
  return others(picked).length ? others(picked) : others(all);
}
