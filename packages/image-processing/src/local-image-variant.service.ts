import type { ImageVariantInput, ImageVariantService } from './image-variant.service';

export interface LocalImageVariantServiceOptions {
  publicBasePath: string;
}

export class LocalImageVariantService implements ImageVariantService {
  constructor(private readonly options: LocalImageVariantServiceOptions) {}

  getThumbnailUrl(input: ImageVariantInput): string {
    return this.getVariantUrl(input, 'thumbnail');
  }

  getPreviewUrl(input: ImageVariantInput): string {
    return this.getVariantUrl(input, 'preview');
  }

  getOriginalDownloadUrl(input: ImageVariantInput): string {
    return `/api/albums/${encodeURIComponent(input.albumId)}/media/${encodeURIComponent(
      input.mediaId,
    )}/download`;
  }

  private getVariantUrl(input: ImageVariantInput, kind: 'thumbnail' | 'preview'): string {
    const basePath = this.options.publicBasePath.replace(/\/$/, '');
    return `${basePath}/albums/${encodeURIComponent(input.albumId)}/${kind}/${encodeURIComponent(
      input.mediaId,
    )}/${encodeURIComponent(input.filename)}`;
  }
}
