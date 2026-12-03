import { describe, expect, it } from 'vitest';
import { flipMarkup } from './flip-text';

const textOf = (html: string) => html.replace(/<[^>]+>/g, '');

describe('flipMarkup', () => {
  it('wraps each letter and keeps the readable text unchanged', () => {
    const html = flipMarkup('About Us');
    expect(textOf(html)).toBe('About Us');
    expect(html.match(/class="flip__c"/g)).toHaveLength(7);
  });

  it('keeps words together and staggers letters in order', () => {
    const html = flipMarkup('OEM Service');
    expect(html.match(/class="flip__w"/g)).toHaveLength(2);
    expect(html).toContain('style="--i:0"');
    expect(html).toContain('style="--i:9"');
  });

  it('escapes characters that are special in HTML', () => {
    const html = flipMarkup('R&D <b>');
    expect(html).not.toContain('<b>');
    expect(html).toContain('data-c="&amp;"');
    expect(html).toContain('data-c="&lt;"');
  });
});
