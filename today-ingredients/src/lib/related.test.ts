import { describe, expect, it } from 'vitest';
import { pickRelated } from './related';

const all = ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((slug) => ({ slug }));

describe('pickRelated', () => {
  it('shows the first four others, however many products there are', () => {
    expect(pickRelated('b', all).map((p) => p.slug)).toEqual(['a', 'c', 'd', 'e']);
  });
  it('uses the picked ones, at most four, never the product itself', () => {
    expect(pickRelated('a', all, [all[6], all[0], all[5]]).map((p) => p.slug)).toEqual(['g', 'f']);
    expect(pickRelated('a', all, all).map((p) => p.slug)).toEqual(['b', 'c', 'd', 'e']);
  });
});
