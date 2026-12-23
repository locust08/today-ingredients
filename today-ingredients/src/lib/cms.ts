/**
 * EmDash CMS queries. All pages are server-rendered, so these run per request.
 *
 * Each CMS entry is merged over the matching default in src/data/ (by slug): an empty CMS
 * field falls back to the design value. That keeps the Figma-matched layered images until an
 * editor uploads a replacement, and keeps the site working on an empty database.
 */
import { getEmDashCollection } from 'emdash';
import { products as defaultProducts, type Product, type SpecTab } from '../data/products';
import { testimonials as defaultTestimonials, type Testimonial } from '../data/testimonials';
import { guides as defaultGuides, type Guide } from '../data/oem-guides';
import { cmsImage } from './seo';

type Data = Record<string, any>;
type Entry = { id: string; data: Data };
type MediaValue = { id?: string; src?: string; url?: string; provider?: string; meta?: { storageKey?: string } } | null | undefined;

/** Every published entry of a collection (follows cursors). Returns [] if the collection is missing. */
async function all(collection: string): Promise<Entry[]> {
  const out: Entry[] = [];
  let cursor: string | undefined;
  try {
    do {
      const res = (await getEmDashCollection(collection as never, { limit: 200, cursor } as never)) as unknown as {
        entries: Entry[];
        nextCursor?: string;
      };
      out.push(...res.entries);
      cursor = res.nextCursor ?? undefined;
    } while (cursor);
  } catch (err) {
    console.warn(`[cms] ${collection}: ${(err as Error).message}`);
    return [];
  }
  return out;
}

const orderOf = (d: Data) => Number(d.order) || 999;
const byOrder = <T extends { data: Data }>(list: T[]) => [...list].sort((a, b) => orderOf(a.data) - orderOf(b.data));

/** URL for a CMS image value: resized WebP for uploads. */
export function mediaSrc(value: MediaValue, locals?: unknown, width = 1600): string {
  return cmsImage(originalSrc(value, locals), width);
}

function originalSrc(value: MediaValue, locals?: unknown): string {
  if (!value) return '';
  if (value.src) return value.src;
  if (value.provider === 'external' && value.url) return value.url;
  const key = value.meta?.storageKey;
  const resolve = (locals as { emdash?: { getPublicMediaUrl?: (k: string) => string } } | undefined)?.emdash?.getPublicMediaUrl;
  if (key) return resolve ? resolve(key) : `/_emdash/api/media/file/${key}`;
  return value.id ? `/_emdash/api/media/file/${value.id}` : '';
}

const paras = (s: unknown) =>
  typeof s === 'string' ? s.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) : [];
const str = (s: unknown) => (typeof s === 'string' && s.trim() ? s.trim() : undefined);

function toProduct(e: Entry, locals: unknown): Product {
  const d = e.data;
  const base = defaultProducts.find((p) => p.slug === e.id);
  const img = (v: unknown) => mediaSrc(v as MediaValue, locals) || undefined;
  const list = (v: unknown, fallback: string[] | undefined) => {
    const src = img(v);
    return src ? [src] : (fallback ?? []);
  };
  const name = str(d.title) ?? base?.name ?? e.id;

  const cmsSpecs: SpecTab[] | undefined = Array.isArray(d.specs) && d.specs.length
    ? d.specs.map((s: Data, i: number) => {
        const fallback = base?.detail?.specs[i];
        return {
          tab: str(s.tab) ?? fallback?.tab ?? '',
          heading: str(s.heading) ?? fallback?.heading ?? '',
          body: paras(s.body).length ? paras(s.body) : (fallback?.body ?? []),
          image: img(s.image) ?? fallback?.image ?? '',
          tall: i > 0,
          imageFill: i > 1,
        };
      })
    : undefined;
  const gallery = Array.isArray(d.gallery)
    ? d.gallery.map((g: Data) => img(g.image)).filter(Boolean) as string[]
    : [];
  const intro = paras(d.intro);

  return {
    slug: e.id,
    name,
    archiveName: str(d.archive_name) ?? (base && base.name === name ? base.archiveName : name),
    tagline: str(d.tagline) ?? base?.tagline ?? '',
    archiveText: str(d.archive_text) ?? base?.archiveText ?? '',
    archiveImages: list(d.card_image, base?.archiveImages),
    relatedImage: img(d.related_image) ?? base?.relatedImage ?? '',
    archiveFigma: base?.archiveFigma ?? '',
    home: {
      images: list(d.home_image, base?.home.images),
      alt: base?.home.alt ?? name,
      figma: base?.home.figma ?? '',
    },
    order: orderOf(d),
    updated: d.updatedAt ? new Date(d.updatedAt) : null,
    seo: toSeo(d, locals),
    detail: {
      intro: intro.length ? intro : (base?.detail?.intro ?? [str(d.archive_text) ?? base?.archiveText ?? '']),
      mainImages: list(d.main_image, base?.detail?.mainImages ?? base?.archiveImages),
      thumbs: gallery.length ? gallery.map((src) => ({ images: [src], alt: name })) : (base?.detail?.thumbs ?? []),
      specs: cmsSpecs ?? base?.detail?.specs ?? [],
    },
  };
}

/** Published products in CMS order; the design defaults when the CMS has none. */
export async function getProducts(locals?: unknown): Promise<Product[]> {
  const entries = byOrder(await all('products'));
  if (!entries.length) return defaultProducts;
  return entries.map((e) => toProduct(e, locals));
}

export async function getProduct(slug: string, locals?: unknown): Promise<Product | undefined> {
  return (await getProducts(locals)).find((p) => p.slug === slug);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const entries = byOrder(await all('testimonials'));
  if (!entries.length) return defaultTestimonials;
  return entries.map((e) => ({
    quote: str(e.data.quote) ?? '',
    name: str(e.data.title) ?? '',
    role: str(e.data.role) ?? '',
    company: str(e.data.company) ?? '',
    order: orderOf(e.data),
  }));
}

export async function getGuides(locals?: unknown): Promise<Guide[]> {
  const entries = byOrder(await all('oem_guides'));
  if (!entries.length) return defaultGuides;
  return entries.map((e) => {
    const base = defaultGuides.find((g) => g.slug === e.id);
    const tab = str(e.data.title) ?? base?.tab ?? e.id;
    const cards = Array.isArray(e.data.cards) ? e.data.cards : [];
    return {
      slug: e.id,
      order: orderOf(e.data),
      tab,
      panelTitle: str(e.data.panel_title) ?? base?.panelTitle ?? `Choose ${tab.toLowerCase()}:`,
      figma: base?.figma ?? '',
      width: base?.width ?? 0,
      cards: cards.length
        ? cards.map((c: Data, i: number) => ({
            title: str(c.title) ?? '',
            text: str(c.text) ?? '',
            image: mediaSrc(c.image, locals) || base?.cards[i]?.image || '',
            alt: (c.image as { alt?: string } | undefined)?.alt ?? str(c.title) ?? '',
            figma: base?.cards[i]?.figma,
          }))
        : (base?.cards ?? []),
    };
  });
}

export type Post = {
  slug: string;
  kind: 'article' | 'news';
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  date: Date | null;
  updated: Date | null;
  /** CMS entry id, for the SEO panel values. */
  id: string;
  noindex: boolean;
  seo?: CmsSeo;
  content: unknown[];
};

/** Published posts of one section, newest first. */
export async function getPosts(kind: Post['kind'], locals?: unknown): Promise<Post[]> {
  const entries = await all('posts');
  return entries
    .filter((e) => e.data.kind === kind)
    .map((e) => {
      const d = e.data;
      const date = d.publishedAt ?? d.published_at ?? d.createdAt ?? null;
      return {
        slug: e.id,
        kind,
        title: str(d.title) ?? e.id,
        excerpt: str(d.excerpt) ?? '',
        image: mediaSrc(d.featured_image, locals),
        imageAlt: (d.featured_image as { alt?: string } | undefined)?.alt ?? '',
        date: date ? new Date(date) : null,
        updated: d.updatedAt ? new Date(d.updatedAt) : null,
        id: String(d.id ?? e.id),
        noindex: d.seo?.noIndex === true,
        seo: toSeo(d, locals),
        content: Array.isArray(d.content) ? d.content : [],
      };
    })
    .sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));
}

export type CmsSeo = { title?: string; description?: string; image?: string; canonical?: string; noindex?: boolean };

/** Values an editor set in an entry's SEO panel. */
export function toSeo(data: Data, locals?: unknown): CmsSeo {
  const seo = (data.seo ?? {}) as Data;
  return {
    title: str(seo.title),
    description: str(seo.description),
    image: mediaSrc(typeof seo.image === 'string' ? { id: seo.image } : seo.image, locals) || undefined,
    canonical: str(seo.canonical),
    noindex: seo.noIndex === true,
  };
}

/** SEO panel of a fixed page ("pages" collection); undefined until the collection exists. */
export async function getPageSeo(slug: string, locals?: unknown) {
  const entry = (await all('pages')).find((e) => e.id === slug);
  return entry && { id: String(entry.data.id ?? entry.id), ...toSeo(entry.data, locals) };
}
