/** Merge the CMS rows of a fixed page over its defaults. Pure, so it can be unit tested. */
import type { PageContent } from '../data/page-content';

export type PageImage = { src: string; alt: string; replaced: boolean };

const rows = (v: unknown): Record<string, unknown>[] =>
  Array.isArray(v) ? v.filter((r): r is Record<string, unknown> => !!r && typeof r === 'object') : [];

/**
 * `data` is the CMS entry's data (undefined when the collection, entry or fields do not exist).
 * `url` turns a CMS image value into an address, or '' when there is none.
 */
export function mergeContent(slug: string, defaults: PageContent, data: Record<string, unknown> | undefined, url: (value: unknown) => string) {
  const texts = new Map(rows(data?.texts).map((r) => [r.key, r.value]));
  const images = new Map(rows(data?.images).map((r) => [r.key, r.image]));

  const t = (key: string): string => {
    const base = defaults.texts.find((i) => i.key === key);
    if (!base) throw new Error(`Unknown text key "${key}" on page "${slug}"`);
    const value = texts.get(key);
    return typeof value === 'string' && value.trim() ? value.replace(/\r\n?/g, '\n').trim() : base.value;
  };

  const img = (key: string): PageImage => {
    const base = defaults.images.find((i) => i.key === key);
    if (!base) throw new Error(`Unknown image key "${key}" on page "${slug}"`);
    const value = images.get(key);
    const src = value ? url(value) : '';
    if (!src) return { src: base.src, alt: base.alt, replaced: false };
    // Decorative images (no default alt) stay decorative.
    const alt = base.alt && ((value as { alt?: string }).alt?.trim() || base.alt);
    return { src, alt, replaced: true };
  };

  const paragraphs = (key: string) => t(key).split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return { t, img, paragraphs };
}
