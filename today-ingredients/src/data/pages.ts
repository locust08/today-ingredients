/**
 * Fixed pages: search description and breadcrumb name. Editors can override title, description,
 * image, canonical and noindex in the CMS ("pages" collection, SEO panel; entry slug = `slug`).
 */
export type PageInfo = { slug: string; path: string; name: string; description: string };

export const pages: PageInfo[] = [
  { slug: 'home', path: '/', name: 'Home', description: 'Today Ingredients is Malaysia’s first breadcrumbs manufacturer since 1989: industrial, foodservice, OEM and Japanese-style panko breadcrumbs.' },
  { slug: 'about-us', path: '/about-us', name: 'About Us', description: 'About Today Ingredients, the Halal and ISO 22000 certified breadcrumb maker in Klang: our heritage, vision, mission and milestones since 1989.' },
  { slug: 'products', path: '/products', name: 'Products', description: 'Our breadcrumb range: UK, Harder, Medium Hard, Japanese Medium and Japanese Style (panko) breadcrumbs for food manufacturers and Horeca.' },
  { slug: 'oem-breadcrumbs-solution', path: '/oem-breadcrumbs-solution', name: 'OEM Breadcrumbs Solution', description: 'Custom breadcrumb formulations, R&D support and bulk supply for food manufacturers, central kitchens and export-ready brands.' },
  { slug: 'services', path: '/services', name: 'Services', description: 'Breadcrumb supply, OEM manufacturing, R&D support and bulk export supply from Malaysia’s first breadcrumbs manufacturer.' },
  { slug: 'contact-us', path: '/contact-us', name: 'Contact Us', description: 'Contact Today Ingredients in Klang, Selangor for product enquiries, quotations, samples, OEM requirements and export supply.' },
  { slug: 'gallery', path: '/gallery', name: 'Gallery', description: 'Photos of Today Ingredients breadcrumbs, the food they coat and our operations and logistics.' },
  { slug: 'career', path: '/career', name: 'Career', description: 'Careers at Today Ingredients in Klang, Selangor: see open positions and send your application.' },
  { slug: 'articles', path: '/articles', name: 'Articles', description: 'Breadcrumb tips and industry insights for food manufacturers, Horeca operators and distributors.' },
  { slug: 'news-activity', path: '/news-activity', name: 'News & Activity', description: 'Company updates, events and activities from Today Ingredients.' },
  { slug: 'terms-and-conditions', path: '/terms-and-conditions', name: 'Terms & Conditions', description: 'Terms of use for the Today Ingredients website, including product information, enquiries and personal data.' },
];

export const pageByPath = (path: string) => pages.find((p) => p.path === (path.replace(/\/+$/, '') || '/'));
