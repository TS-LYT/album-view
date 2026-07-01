import type { MediaFileKind, MediaType } from './media';

export const CLIENT_ALBUM_PREVIEW_FILE_KINDS = ['thumbnail', 'preview'] as const satisfies MediaFileKind[];

export interface AdminAlbumSummary {
  id: string;
  title: string;
  coverThumbnailUrl?: string;
  mediaCount: number;
  selectedCount: number;
  downloadEnabled: boolean;
}

export interface ClientAlbumSummary {
  id: string;
  title: string;
  coverThumbnailUrl: string;
  mediaCount: number;
  selectedCount: number;
  downloadEnabled: boolean;
}

export interface ClientAlbumCollection {
  clientName: string;
  albums: ClientAlbumSummary[];
}

export interface ClientAlbumMedia {
  id: string;
  label: string;
  type: MediaType;
  selected: boolean;
  thumbnailUrl: string;
  previewUrl: string;
}

export interface UploadedPhotoView extends ClientAlbumMedia {
  originalStored: true;
}

export interface ClientAlbumView {
  id: string;
  title: string;
  downloadEnabled: boolean;
  media: ClientAlbumMedia[];
}
