import { pageByPath } from '../data/pages';

export type Crumb = { name: string; path: string };

/** Home > section > page. `name` is the last item's label when the page is not in the fixed list. */
export function breadcrumbs(pathname: string, name?: string): Crumb[] {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return [];
  const parts = path.split('/').filter(Boolean);
  const trail = parts.map((_, i) => `/${parts.slice(0, i + 1).join('/')}`);
  const crumbs = trail.map((p, i) => ({ path: p, name: pageByPath(p)?.name ?? (i === trail.length - 1 ? name : undefined) }));
  return crumbs.every((c) => c.name) ? [{ name: 'Home', path: '/' }, ...(crumbs as Crumb[])] : [];
}

/** The address a page request should be sent to, or null when it is already the right one. */
export function redirectFor(pathname: string, search: string): string | null {
  if (pathname.startsWith('/_') || /\.[a-z0-9]+$/i.test(pathname)) return null;
  const clean = (pathname.replace(/\/+$/, '') || '/').toLowerCase();
  return clean === pathname ? null : `${clean}${search}`;
}
