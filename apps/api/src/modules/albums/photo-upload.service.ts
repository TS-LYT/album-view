import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import type { UploadedPhotoView } from '@album-view/shared';
import sharp from 'sharp';
import { LOCAL_STORAGE_ROOT, PUBLIC_MEDIA_BASE_PATH } from '../../config/storage.config';

export interface PhotoUploadServiceOptions {
  rootDir: string;
  publicBasePath: string;
}

export interface ProcessUploadedPhotoInput {
  albumId: string;
  filename: string;
  content: Buffer;
  contentType: string;
}

export class PhotoUploadService {
  constructor(private readonly options: PhotoUploadServiceOptions) {}

  async processUploadedPhoto(input: ProcessUploadedPhotoInput): Promise<UploadedPhotoView> {
    const mediaId = randomUUID();
    const filename = normalizeImageFilename(input.filename);
    const privateOriginalPath = join(
      this.options.rootDir,
      'private/albums',
      input.albumId,
      'original',
      mediaId,
      filename,
    );
    const publicThumbnailPath = join(
      this.options.rootDir,
      'public/media/albums',
      input.albumId,
      'thumbnail',
      mediaId,
      filename,
    );
    const publicPreviewPath = join(
      this.options.rootDir,
      'public/media/albums',
      input.albumId,
      'preview',
      mediaId,
      filename,
    );

    await Promise.all([
      mkdir(join(this.options.rootDir, 'private/albums', input.albumId, 'original', mediaId), {
        recursive: true,
      }),
      mkdir(join(this.options.rootDir, 'public/media/albums', input.albumId, 'thumbnail', mediaId), {
        recursive: true,
      }),
      mkdir(join(this.options.rootDir, 'public/media/albums', input.albumId, 'preview', mediaId), {
        recursive: true,
      }),
    ]);

    await writeFile(privateOriginalPath, input.content);
    await Promise.all([
      sharp(input.content)
        .rotate()
        .resize({ width: 480, height: 360, fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 72, progressive: true })
        .toFile(publicThumbnailPath),
      sharp(input.content)
        .rotate()
        .resize({ width: 1600, height: 1200, fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 82, progressive: true })
        .toFile(publicPreviewPath),
    ]);

    const publicBasePath = this.options.publicBasePath.replace(/\/$/, '');
    const publicMediaPath = `${publicBasePath}/albums/${encodeURIComponent(input.albumId)}`;

    return {
      id: mediaId,
      label: filename.replace(extname(filename), ''),
      type: 'photo',
      selected: false,
      originalStored: true,
      thumbnailUrl: `${publicMediaPath}/thumbnail/${mediaId}/${filename}`,
      previewUrl: `${publicMediaPath}/preview/${mediaId}/${filename}`,
    };
  }
}

export function createPhotoUploadService(): PhotoUploadService {
  return new PhotoUploadService({
    rootDir: LOCAL_STORAGE_ROOT,
    publicBasePath: PUBLIC_MEDIA_BASE_PATH,
  });
}

function normalizeImageFilename(filename: string): string {
  const extension = extname(filename).toLowerCase();
  const baseName = filename
    .slice(0, filename.length - extension.length)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return `${baseName || 'photo'}.jpg`;
}
