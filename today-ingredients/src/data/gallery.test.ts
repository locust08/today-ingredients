import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { galleryImage, galleryPhotos } from './gallery';

describe('gallery photos', () => {
  it('has both files of every photo in the project', () => {
    const missing = galleryPhotos.flatMap((p) => [galleryImage(p), galleryImage(p, true)]).filter((u) => !existsSync(`public${u}`));
    expect(missing).toEqual([]);
  });
});
