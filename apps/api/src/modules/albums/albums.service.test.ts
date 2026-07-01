import { describe, expect, it } from 'vitest';
import { AlbumsService } from './albums.service';

describe('AlbumsService', () => {
  it('lists albums for the admin dashboard', () => {
    const service = new AlbumsService();

    expect(service.listAdminAlbums()).toHaveLength(3);
    expect(service.listAdminAlbums()[0]).toMatchObject({
      id: 'album-wedding-001',
      title: '婚礼精选相册',
      mediaCount: 6,
      selectedCount: 2,
      downloadEnabled: false,
    });
  });

  it('lists multiple albums for a client collection page', () => {
    const service = new AlbumsService();

    expect(service.getClientAlbumCollection('client-demo')).toMatchObject({
      clientName: '林小姐',
      albums: [
        { id: 'album-wedding-001', title: '婚礼精选相册' },
        { id: 'album-getting-ready-001', title: '婚礼晨袍花絮' },
        { id: 'album-family-001', title: '家人合影' },
      ],
    });
  });

  it('returns a client album view without original file URLs', () => {
    const service = new AlbumsService();

    const album = service.getClientAlbum('album-wedding-001');

    expect(album).toMatchObject({
      id: 'album-wedding-001',
      title: '婚礼精选相册',
      downloadEnabled: false,
    });
    expect(album.media).toHaveLength(6);
    expect(album.media[0]).toMatchObject({
      id: 'photo-001',
      label: '001',
      type: 'photo',
      thumbnailUrl: '/media/albums/album-wedding-001/thumbnail/photo-001/photo-001.jpg',
      previewUrl: '/media/albums/album-wedding-001/preview/photo-001/photo-001.jpg',
    });
    expect(JSON.stringify(album)).not.toContain('original');
  });

  it('returns another album by id from the same collection', () => {
    const service = new AlbumsService();

    const album = service.getClientAlbum('album-family-001');

    expect(album.title).toBe('家人合影');
    expect(album.media).toHaveLength(6);
  });

  it('throws a not found error when the album does not exist', () => {
    const service = new AlbumsService();

    expect(() => service.getClientAlbum('missing')).toThrow('Album missing was not found');
  });
});
