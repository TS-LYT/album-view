import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { PhotoUploadService } from './photo-upload.service';

describe('PhotoUploadService', () => {
  let rootDir: string;

  beforeEach(async () => {
    rootDir = await mkdtemp(join(tmpdir(), 'album-view-upload-'));
  });

  afterEach(async () => {
    await rm(rootDir, { force: true, recursive: true });
  });

  it('stores original privately and creates public preview variants', async () => {
    const service = new PhotoUploadService({
      rootDir,
      publicBasePath: '/media',
    });
    const image = await sharp({
      create: {
        width: 1800,
        height: 1200,
        channels: 3,
        background: '#9fb5b2',
      },
    })
      .jpeg()
      .toBuffer();

    const result = await service.processUploadedPhoto({
      albumId: 'album-1',
      filename: 'sample.jpg',
      content: image,
      contentType: 'image/jpeg',
    });

    expect(result).toMatchObject({
      type: 'photo',
      selected: false,
      originalStored: true,
      thumbnailUrl: expect.stringContaining('/media/albums/album-1/thumbnail/'),
      previewUrl: expect.stringContaining('/media/albums/album-1/preview/'),
    });
    expect(JSON.stringify(result)).not.toContain('originalUrl');

    await expect(
      readFile(join(rootDir, 'private/albums/album-1/original', result.id, 'sample.jpg')),
    ).resolves.toBeInstanceOf(Buffer);
    await expect(
      readFile(join(rootDir, 'public/media/albums/album-1/thumbnail', result.id, 'sample.jpg')),
    ).resolves.toBeInstanceOf(Buffer);
    await expect(
      readFile(join(rootDir, 'public/media/albums/album-1/preview', result.id, 'sample.jpg')),
    ).resolves.toBeInstanceOf(Buffer);
  });
});
