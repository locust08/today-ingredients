import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { pageContent } from '../data/page-content';
import { pages } from '../data/pages';
import { mergeContent } from './page-merge';

const defaults = {
  texts: [{ key: 'a', label: 'A', value: 'Default' }],
  images: [{ key: 'p', label: 'P', src: '/images/p.webp', alt: 'Default alt' }, { key: 'd', label: 'D', src: '/images/d.webp', alt: '' }],
};
const url = (v: unknown) => (v as { src?: string }).src ?? '';
const merge = (data?: Record<string, unknown>) => mergeContent('x', defaults, data, url);

describe('mergeContent', () => {
  it('uses defaults when the CMS has nothing', () => {
    for (const data of [undefined, {}, { texts: null, images: [] }, { texts: [{ key: 'a', value: '  ' }], images: [{ key: 'p' }] }]) {
      expect(merge(data).t('a')).toBe('Default');
      expect(merge(data).img('p')).toEqual({ src: '/images/p.webp', alt: 'Default alt', replaced: false });
    }
  });

  it('uses CMS values and splits paragraphs on blank lines', () => {
    const c = merge({ texts: [{ key: 'a', value: 'One\r\n\r\nTwo' }], images: [{ key: 'p', image: { src: '/n.jpg', alt: 'New' } }, { key: 'd', image: { src: '/n.jpg', alt: 'file.jpg' } }] });
    expect(c.paragraphs('a')).toEqual(['One', 'Two']);
    expect(c.img('p')).toEqual({ src: '/n.jpg', alt: 'New', replaced: true });
    expect(c.img('d').alt).toBe('');
  });

  it('rejects unknown keys', () => {
    expect(() => merge().t('nope')).toThrow('Unknown text key');
    expect(() => merge().img('nope')).toThrow('Unknown image key');
  });
});

describe('page defaults', () => {
  it('cover every fixed page and the shared sections', () => {
    expect(Object.keys(pageContent).sort()).toEqual([...pages.map((p) => p.slug), 'shared'].sort());
  });

  it('have unique keys and labels', () => {
    for (const [slug, c] of Object.entries(pageContent)) {
      for (const items of [c.texts, c.images]) {
        expect(new Set(items.map((i) => i.key)).size, slug).toBe(items.length);
        expect(new Set(items.map((i) => i.label)).size, slug).toBe(items.length);
      }
    }
  });

  // Keys written literally in a component must exist. Numbered keys are built at run time; the e2e
  // tests load every page, and an unknown key makes the page fail.
  it('define every literal key the components use', () => {
    const root = resolve(import.meta.dirname, '..');
    const files = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.astro'));
    let checked = 0;
    for (const file of files) {
      const source = readFileSync(join(root, file), 'utf8');
      const slug = source.match(/getPageContent\('([^']+)'/)?.[1];
      if (!slug) continue;
      for (const [, fn, key] of source.matchAll(/\b(t|img|paragraphs)\('([^']+)'\)/g)) {
        const items = fn === 'img' ? pageContent[slug].images : pageContent[slug].texts;
        expect(items.map((i) => i.key), `${file}: ${key}`).toContain(key);
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(80);
  });
});
