import { describe, expect, it } from 'vitest';
import { LocalImageVariantService } from './local-image-variant.service';

describe('LocalImageVariantService', () => {
  it('returns only preview-oriented URLs for client visible variants', () => {
    const service = new LocalImageVariantService({ publicBasePath: '/media' });

    expect(
      service.getThumbnailUrl({
        albumId: 'album-1',
        mediaId: 'photo-1',
        filename: 'image.jpg',
      }),
    ).toBe('/media/albums/album-1/thumbnail/photo-1/image.jpg');

    expect(
      service.getPreviewUrl({
        albumId: 'album-1',
        mediaId: 'photo-1',
        filename: 'image.jpg',
      }),
    ).toBe('/media/albums/album-1/preview/photo-1/image.jpg');
  });

  it('keeps original downloads behind a backend API route', () => {
    const service = new LocalImageVariantService({ publicBasePath: '/media' });

    expect(
      service.getOriginalDownloadUrl({
        albumId: 'album-1',
        mediaId: 'photo-1',
        filename: 'image.jpg',
      }),
    ).toBe('/api/albums/album-1/media/photo-1/download');
  });
});
