export const MEDIA_TYPES = ['photo', 'live_photo', 'video'] as const;

export type MediaType = (typeof MEDIA_TYPES)[number];

export const MEDIA_FILE_KINDS = ['thumbnail', 'preview', 'original', 'motion'] as const;

export type MediaFileKind = (typeof MEDIA_FILE_KINDS)[number];

const CLIENT_VISIBLE_FILE_KINDS = new Set<MediaFileKind>(['thumbnail', 'preview']);

export function isMediaType(value: string): value is MediaType {
  return MEDIA_TYPES.includes(value as MediaType);
}

export function isClientVisibleFileKind(kind: MediaFileKind): boolean {
  return CLIENT_VISIBLE_FILE_KINDS.has(kind);
}
