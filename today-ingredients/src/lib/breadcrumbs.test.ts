import { describe, expect, it } from 'vitest';
import { breadcrumbs, redirectFor } from './breadcrumbs';

describe('breadcrumbs', () => {
  it('walks the hierarchy with page names', () => {
    expect(breadcrumbs('/about-us')).toEqual([{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about-us' }]);
    expect(breadcrumbs('/products/uk-breadcrumbs', 'UK Breadcrumbs').map((c) => c.name)).toEqual(['Home', 'Products', 'UK Breadcrumbs']);
  });
  it('has none on Home or unknown pages', () => {
    expect(breadcrumbs('/')).toEqual([]);
    expect(breadcrumbs('/no-such-page')).toEqual([]);
  });
});

describe('redirectFor', () => {
  it('drops the trailing slash and lowercases page addresses', () => {
    expect(redirectFor('/about-us/', '')).toBe('/about-us');
    expect(redirectFor('/About-Us', '?utm_source=A')).toBe('/about-us?utm_source=A');
  });
  it('leaves files, CMS and build paths and clean addresses alone', () => {
    for (const p of ['/', '/about-us', '/_emdash/admin/', '/_image', '/_astro/A.css', '/images/A.webp']) expect(redirectFor(p, '')).toBeNull();
  });
});
