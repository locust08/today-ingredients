/**
 * Generate seed/seed.json (EmDash schema + default content) from the default data in src/data/.
 *
 *   npm run seed:build
 *
 * Images are referenced as `$media.file` paths relative to seed/ (pointing into public/images),
 * and uploaded by `npm run cms:sync` (workerd cannot read local files while applying the seed).
 * Layered design images (base + overlay PNGs) have no single file, so those image fields stay
 * empty in the CMS and the site falls back to the design layers until an editor uploads a photo.
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { products } from '../../src/data/products';
import { testimonials } from '../../src/data/testimonials';
import { guides } from '../../src/data/oem-guides';
import { pages } from '../../src/data/pages';
import { placeholderArticles } from '../../src/data/placeholder-articles';

const root = resolve(import.meta.dirname, '../..');
const media = (src: string | undefined, alt: string) =>
  src ? { $media: { file: `../public${src}`, alt } } : undefined;
const single = (list: string[] | undefined, alt: string) => (list && list.length === 1 ? media(list[0], alt) : undefined);
const clean = <T extends Record<string, unknown>>(o: T) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== '')) as T;
const para = (xs: string[] | undefined) => (xs ?? []).join('\n\n');
/** Portable Text blocks: one string per paragraph; "## " starts a subheading. */
const pt = (paras: string[]) =>
  paras.map((text) => {
    const h2 = text.startsWith('## ');
    return { _type: 'block', style: h2 ? 'h2' : 'normal', children: [{ _type: 'span', text: h2 ? text.slice(3) : text }] };
  });

const image = (slug: string, label: string) => ({ slug, label, type: 'image' });

const seed = {
  $schema: 'https://emdashcms.com/seed.schema.json',
  version: '1',
  meta: { name: 'Today Ingredients', description: 'Breadcrumb manufacturer website (subsidiary of Today Bakeries).' },
  settings: { title: 'Today Ingredients', tagline: 'Malaysia’s First Breadcrumbs Manufacturer Since 1989' },
  collections: [
    {
      slug: 'products',
      label: 'Products',
      labelSingular: 'Product',
      supports: ['drafts', 'revisions', 'search', 'seo'],
      urlPattern: '/products/{slug}',
      fields: [
        { slug: 'title', label: 'Name', type: 'string', required: true, searchable: true },
        { slug: 'order', label: 'Order (1 = first)', type: 'integer' },
        { slug: 'archive_name', label: 'Name on the products page card (if different)', type: 'string' },
        { slug: 'tagline', label: 'Tagline (homepage card and detail sub-title)', type: 'text', searchable: true },
        { slug: 'archive_text', label: 'Products page card text', type: 'text', searchable: true },
        { slug: 'intro', label: 'Detail intro (blank line between paragraphs)', type: 'text', searchable: true },
        image('main_image', 'Detail main image (empty = design image)'),
        {
          slug: 'gallery', label: 'Detail thumbnails', type: 'repeater',
          validation: { subFields: [{ slug: 'image', label: 'Image', type: 'image', required: true }] },
        },
        image('card_image', 'Products page card image (empty = design image)'),
        image('home_image', 'Homepage highlight card image (empty = design image)'),
        image('related_image', '“Explore other coatings” card image'),
        {
          slug: 'specs', label: 'Technical specification tabs', type: 'repeater',
          validation: {
            subFields: [
              { slug: 'tab', label: 'Tab label', type: 'string', required: true },
              { slug: 'heading', label: 'Heading', type: 'string', required: true },
              { slug: 'body', label: 'Text (blank line between paragraphs)', type: 'text', required: true },
              { slug: 'image', label: 'Image', type: 'image' },
            ],
          },
        },
      ],
    },
    {
      slug: 'testimonials',
      label: 'Testimonials',
      labelSingular: 'Testimonial',
      supports: ['drafts', 'revisions'],
      fields: [
        { slug: 'title', label: 'Name', type: 'string', required: true },
        { slug: 'order', label: 'Order', type: 'integer' },
        { slug: 'quote', label: 'Quote', type: 'text', required: true },
        { slug: 'role', label: 'Role', type: 'string' },
        { slug: 'company', label: 'Company', type: 'string' },
      ],
    },
    {
      slug: 'pages',
      label: 'Pages',
      labelSingular: 'Page',
      supports: ['drafts', 'revisions', 'seo'],
      fields: [{ slug: 'title', label: 'Page name', type: 'string', required: true }],
    },
    {
      slug: 'posts',
      label: 'Articles & News',
      labelSingular: 'Post',
      supports: ['drafts', 'revisions', 'search', 'seo', 'scheduling'],
      fields: [
        { slug: 'title', label: 'Title', type: 'string', required: true, searchable: true },
        { slug: 'kind', label: 'Section', type: 'select', required: true, validation: { options: ['article', 'news'] } },
        { slug: 'excerpt', label: 'Excerpt', type: 'text', searchable: true },
        image('featured_image', 'Featured image'),
        { slug: 'content', label: 'Content', type: 'portableText', searchable: true },
      ],
    },
    {
      slug: 'oem_guides',
      label: 'OEM application tabs',
      labelSingular: 'OEM application tab',
      supports: ['drafts', 'revisions'],
      fields: [
        { slug: 'title', label: 'Tab label', type: 'string', required: true },
        { slug: 'order', label: 'Order', type: 'integer' },
        { slug: 'panel_title', label: 'Panel heading', type: 'string' },
        {
          slug: 'cards', label: 'Cards', type: 'repeater',
          validation: {
            subFields: [
              { slug: 'title', label: 'Title', type: 'string', required: true },
              { slug: 'text', label: 'Text', type: 'text', required: true },
              { slug: 'image', label: 'Image', type: 'image' },
            ],
          },
        },
      ],
    },
  ],
  content: {
    pages: pages.map((p) => ({ id: `page-${p.slug}`, slug: p.slug, status: 'published', data: { title: p.name } })),
    products: products.map((p) => ({
      id: `product-${p.slug}`,
      slug: p.slug,
      status: 'published',
      data: clean({
        title: p.name,
        order: p.order,
        archive_name: p.archiveName !== p.name ? p.archiveName : undefined,
        tagline: p.tagline,
        archive_text: p.archiveText,
        intro: para(p.detail?.intro),
        main_image: single(p.detail?.mainImages, p.name),
        // Only when every thumbnail is a single file; otherwise the design thumbnails stay in use.
        gallery: p.detail?.thumbs.every((t) => t.images.length === 1)
          ? p.detail.thumbs.map((t) => ({ image: media(t.images[0], t.alt) }))
          : undefined,
        card_image: single(p.archiveImages, p.name),
        home_image: single(p.home.images, p.home.alt),
        related_image: media(p.relatedImage, p.name),
        specs: p.detail?.specs.map((s) => clean({ tab: s.tab, heading: s.heading, body: para(s.body), image: media(s.image, s.heading) })),
      }),
    })),
    testimonials: testimonials.map((t) => ({
      id: `testimonial-${t.order}`,
      slug: t.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      status: 'published',
      data: { title: t.name, order: t.order, quote: t.quote, role: t.role, company: t.company },
    })),
    oem_guides: guides.map((g) => ({
      id: `oem-guide-${g.slug}`,
      slug: g.slug,
      status: 'published',
      data: {
        title: g.tab,
        order: g.order,
        panel_title: g.panelTitle,
        cards: g.cards.map((c) => clean({ title: c.title, text: c.text, image: media(c.image, c.alt) })),
      },
    })),
    // Sample entries only (drafts): show editors the structure. Not visible on the site until published.
    posts: [
      {
        id: 'post-sample-article',
        slug: 'choosing-breadcrumbs-for-frozen-food',
        status: 'draft',
        data: {
          title: 'Sample article: choosing breadcrumbs for frozen food',
          kind: 'article',
          excerpt: 'Sample draft. Replace with a real article before publishing.',
          featured_image: media('/images/home/product-uk-breadcrumbs.webp', 'Breaded chicken cutlet'),
          content: pt(['Sample draft. Replace with a real article before publishing.']),
        },
      },
      {
        id: 'post-sample-news',
        slug: 'sample-news-update',
        status: 'draft',
        data: {
          title: 'Sample news: trade show update',
          kind: 'news',
          excerpt: 'Sample draft. Replace with a real news item before publishing.',
          featured_image: media('/images/oem/bulk-logistics-photo-1.webp', 'Bulk logistics'),
          content: pt(['Sample draft. Replace with a real news item before publishing.']),
        },
      },
      // Placeholder articles (published) so the Articles section can be reviewed with content.
      ...placeholderArticles.map((a) => ({
        id: `post-${a.slug}`,
        slug: a.slug,
        status: 'published',
        publishedAt: a.publishedAt,
        data: {
          title: a.title,
          kind: 'article',
          excerpt: a.excerpt,
          featured_image: media(a.image, a.imageAlt),
          content: pt(a.body),
        },
      })),
    ],
  },
};

writeFileSync(resolve(root, 'seed/seed.json'), JSON.stringify(seed, null, '\t') + '\n');
console.log('Wrote seed/seed.json');
