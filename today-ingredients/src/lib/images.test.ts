import { describe, expect, it } from 'vitest';
import { responsive } from './images';

describe('responsive', () => {
  it('offers the smaller copies of a design image', () => {
    expect(responsive('/images/home/hero-bg.webp', '600px')).toEqual({
      src: '/images/home/hero-bg.webp',
      srcset: '/images/home/hero-bg-640.webp 640w, /images/home/hero-bg-1200.webp 1200w, /images/home/hero-bg.webp 1920w',
      sizes: '600px',
    });
  });
  it('asks the image endpoint for smaller CMS images', () => {
    const src = '/_image?href=%2F_emdash%2Fapi%2Fmedia%2Ffile%2FA.png&w=1600&f=webp';
    expect(responsive(src, '50vw').srcset).toBe(`${src.replace('w=1600', 'w=640')} 640w, ${src.replace('w=1600', 'w=1200')} 1200w, ${src} 1600w`);
  });
  it('leaves other images alone', () => {
    expect(responsive('/images/x.svg', '100vw')).toEqual({ src: '/images/x.svg' });
  });
});
