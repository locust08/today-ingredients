import { describe, expect, it } from 'vitest';
import { paginate, pageFromQuery } from './paginate';

const items = Array.from({ length: 12 }, (_, i) => i + 1);

describe('paginate', () => {
  it('returns the requested page and the page count', () => {
    expect(paginate(items, 1, 5)).toEqual({ items: [1, 2, 3, 4, 5], page: 1, pages: 3, total: 12 });
    expect(paginate(items, 3, 5)).toEqual({ items: [11, 12], page: 3, pages: 3, total: 12 });
  });

  it('clamps pages outside the range', () => {
    expect(paginate(items, 9, 5).page).toBe(3);
    expect(paginate(items, 0, 5).page).toBe(1);
  });

  it('has one empty page when there are no items', () => {
    expect(paginate([], 1, 5)).toEqual({ items: [], page: 1, pages: 1, total: 0 });
  });
});

describe('pageFromQuery', () => {
  it('reads a positive whole number and falls back to 1', () => {
    expect(pageFromQuery('2')).toBe(2);
    expect(pageFromQuery(null)).toBe(1);
    expect(pageFromQuery('abc')).toBe(1);
    expect(pageFromQuery('-3')).toBe(1);
    expect(pageFromQuery('1.5')).toBe(1);
  });
});
