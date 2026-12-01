export type NavProduct = { slug: string; name: string };

/** Product order as in the Products dropdown (4119:2060) and footer. */
export const products: NavProduct[] = [
  { slug: 'uk-breadcrumbs', name: 'UK Breadcrumbs' },
  { slug: 'harder-breadcrumbs', name: 'Harder Breadcrumbs' },
  { slug: 'medium-hard-breadcrumbs', name: 'Medium Hard Breadcrumbs' },
  { slug: 'japanese-medium-breadcrumbs', name: 'Japanese Medium Breadcrumbs' },
  { slug: 'japanese-style-breadcrumbs', name: 'Japanese Style Breadcrumbs' },
];

export const resources = [
  { href: '/articles', label: 'Articles' },
  { href: '/news-activity', label: 'News & Activity' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/career', label: 'Career' },
];

export const routes = {
  home: '/',
  about: '/about-us',
  products: '/products',
  oem: '/oem-breadcrumbs-solution',
  contact: '/contact-us',
  services: '/services',
  terms: '/terms-and-conditions',
  product: (slug: string) => `/products/${slug}`,
};
