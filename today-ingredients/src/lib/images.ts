/** `src` / `srcset` / `sizes` so phones download a smaller copy of an image. */
import widths from '../data/image-widths.json';

export function responsive(src: string, sizes: string): { src: string; srcset?: string; sizes?: string } {
  let entries: [string, number][] | undefined;
  const own = (widths as Record<string, number[]>)[src];
  if (own) entries = own.map((w, i) => [i === own.length - 1 ? src : src.replace(/\.webp$/, `-${w}.webp`), w]);
  else if (src.startsWith('/_image?') && src.includes('&w=1600&')) entries = [640, 1200, 1600].map((w) => [src.replace('&w=1600&', `&w=${w}&`), w]);
  return entries ? { src, srcset: entries.map(([u, w]) => `${u} ${w}w`).join(', '), sizes } : { src };
}
