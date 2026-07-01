import type {
  AdminAlbumSummary,
  ClientAlbumCollection,
  ClientAlbumSummary,
  ClientAlbumView,
} from '@album-view/shared';

export const CLIENT_NAME = '林小姐';

export const CLIENT_ALBUM_SEEDS: ClientAlbumView[] = [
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

export const CLIENT_ALBUM_COLLECTION_SEED: ClientAlbumCollection = {
  clientName: CLIENT_NAME,
  albums: CLIENT_ALBUM_SEEDS.map(toClientAlbumSummary),
};

export const ADMIN_ALBUM_SEEDS: AdminAlbumSummary[] = CLIENT_ALBUM_SEEDS.map((album) => ({
  ...toClientAlbumSummary(album),
}));

function toClientAlbumSummary(album: ClientAlbumView): ClientAlbumSummary {
  return {
    id: album.id,
    title: album.title,
    coverThumbnailUrl: album.media[0]?.thumbnailUrl ?? '',
    mediaCount: album.media.length,
    selectedCount: album.media.filter((media) => media.selected).length,
    downloadEnabled: album.downloadEnabled,
  };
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
      buildPhoto(input.id, label, input.selectedLabels.includes(label)),
    ),
  };
}

function buildPhoto(albumId: string, label: string, selected: boolean) {
  const mediaId = `photo-${label}`;
  const filename = `${mediaId}.jpg`;
  const basePath = `/media/albums/album-wedding-001/`;

  return {
    id: mediaId,
    label,
    type: 'photo' as const,
    selected,
    thumbnailUrl: `${basePath}thumbnail/${mediaId}/${filename}`,
    previewUrl: `${basePath}preview/${mediaId}/${filename}`,
  };
}
