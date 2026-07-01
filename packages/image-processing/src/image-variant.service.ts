export interface ImageVariantInput {
  albumId: string;
  mediaId: string;
  filename: string;
}

export interface ImageVariantService {
  getThumbnailUrl(input: ImageVariantInput): string;
  getPreviewUrl(input: ImageVariantInput): string;
  getOriginalDownloadUrl(input: ImageVariantInput): string;
}
