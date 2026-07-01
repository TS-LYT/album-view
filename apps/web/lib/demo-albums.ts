import type { ClientAlbumCollection, ClientAlbumView } from '@album-view/shared';

export const demoAlbums: ClientAlbumView[] = [
  buildAlbum({
    id: 'album-wedding-001',
    title: '婚礼精选相册',
    selectedLabels: ['001', '003'],
  }),
  buildAlbum({
    id: 'album-getting-ready-001',
    title: '婚礼晨袍花絮',
    selectedLabels: ['002'],
  }),
  buildAlbum({
    id: 'album-family-001',
    title: '家人合影',
    selectedLabels: [],
  }),
];

export const demoAlbumCollection: ClientAlbumCollection = {
  clientName: '林小姐',
  albums: demoAlbums.map((album) => ({
    id: album.id,
    title: album.title,
    coverThumbnailUrl: album.media[0]?.thumbnailUrl ?? '',
    mediaCount: album.media.length,
    selectedCount: album.media.filter((media) => media.selected).length,
    downloadEnabled: album.downloadEnabled,
  })),
};

export function getDemoAlbum(albumId: string): ClientAlbumView | undefined {
  return demoAlbums.find((album) => album.id === albumId);
}

function buildAlbum(input: {
  id: string;
  title: string;
  selectedLabels: string[];
}): ClientAlbumView {
  return {
    id: input.id,
    title: input.title,
    downloadEnabled: false,
    media: ['001', '002', '003', '004', '005', '006'].map((label) =>
      buildPhoto(label, input.selectedLabels.includes(label)),
    ),
  };
}

function buildPhoto(label: string, selected: boolean) {
  const mediaId = `photo-${label}`;
  const filename = `${mediaId}.jpg`;
  const basePath = '/media/albums/album-wedding-001/';

  return {
    id: mediaId,
    label,
    type: 'photo' as const,
    selected,
    thumbnailUrl: `${basePath}thumbnail/${mediaId}/${filename}`,
    previewUrl: `${basePath}preview/${mediaId}/${filename}`,
  };
}
