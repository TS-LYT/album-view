import { describe, expect, it } from 'vitest';
import {
  CLIENT_ALBUM_PREVIEW_FILE_KINDS,
  type ClientAlbumCollection,
  type ClientAlbumView,
} from './album';

describe('album API contracts', () => {
  it('limits client album media files to preview-safe variants', () => {
    expect(CLIENT_ALBUM_PREVIEW_FILE_KINDS).toEqual(['thumbnail', 'preview']);

    const album: ClientAlbumView = {
      id: 'album-1',
      title: '婚礼精选相册',
      downloadEnabled: false,
      media: [
        {
          id: 'media-1',
          label: '001',
          type: 'photo',
          selected: false,
          thumbnailUrl: '/media/albums/album-1/thumbnail/media-1/image.jpg',
          previewUrl: '/media/albums/album-1/preview/media-1/image.jpg',
        },
      ],
    };

    expect(album.media[0]?.previewUrl).toContain('/preview/');
    expect('originalUrl' in album.media[0]!).toBe(false);
  });

  it('supports a client collection with multiple albums', () => {
    const collection: ClientAlbumCollection = {
      clientName: '林小姐',
      albums: [
        {
          id: 'album-wedding-001',
          title: '婚礼精选相册',
          coverThumbnailUrl: '/media/albums/album-wedding-001/thumbnail/photo-001/photo-001.jpg',
          mediaCount: 6,
          selectedCount: 2,
          downloadEnabled: false,
        },
        {
          id: 'album-portrait-001',
          title: '婚礼晨袍花絮',
          coverThumbnailUrl: '/media/albums/album-wedding-001/thumbnail/photo-002/photo-002.jpg',
          mediaCount: 6,
          selectedCount: 1,
          downloadEnabled: false,
        },
      ],
    };

    expect(collection.albums).toHaveLength(2);
    expect(JSON.stringify(collection)).not.toContain('original');
  });
});
