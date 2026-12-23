/** `src`, size and `srcset` / `sizes` so phones download a smaller copy of an image. */
import sizes_ from '../data/image-sizes.json';

type Info = { w: number; h: number; copies?: number[]; phone?: boolean };
const known = sizes_ as Record<string, Info>;

export function responsive(src: string, sizes: string): { src: string; width?: number; height?: number; srcset?: string; sizes?: string } {
  const info = known[src];
  if (info) {
    const size = { width: info.w, height: info.h };
    if (!info.copies) return { src, ...size };
    const srcset = [...info.copies.map((w) => `${src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`), `${src} ${info.w}w`].join(', ');
    return { src, ...size, srcset, sizes };
  }
  if (src.startsWith('/_image?') && src.includes('&w=1600&')) {
    return { src, srcset: [640, 1200, 1600].map((w) => `${src.replace('&w=1600&', `&w=${w}&`)} ${w}w`).join(', '), sizes };
  }
  return { src };
}

/** The tall crop of a banner for phones, if there is one. */
export const phoneBanner = (src: string) => (known[src]?.phone ? src.replace(/\.webp$/, '-phone.webp') : undefined);
