import { describe, expect, it } from 'vitest';
import { cameFromThisSite } from './back';

const here = 'https://site.test/products/uk-breadcrumbs';

describe('cameFromThisSite', () => {
  it('is true after arriving from another page of the same site', () => {
    expect(cameFromThisSite('https://site.test/', here, 2)).toBe(true);
    expect(cameFromThisSite('https://site.test/products', here, 3)).toBe(true);
  });

  it('is false for a direct visit, another site, a new tab or a reload', () => {
    expect(cameFromThisSite('', here, 1)).toBe(false);
    expect(cameFromThisSite('https://other.test/', here, 2)).toBe(false);
    expect(cameFromThisSite('https://site.test/', here, 1)).toBe(false);
    expect(cameFromThisSite(here, here, 3)).toBe(false);
  });
});
