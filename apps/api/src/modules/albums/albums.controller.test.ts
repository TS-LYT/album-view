import { Test } from '@nestjs/testing';
import { describe, expect, it } from 'vitest';
import { AlbumsController } from './albums.controller';
import { AlbumsService } from './albums.service';
import { PhotoUploadService } from './photo-upload.service';

describe('AlbumsController', () => {
  it('uses dependency injection to list admin albums', async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [AlbumsController],
      providers: [AlbumsService, { provide: PhotoUploadService, useValue: {} }],
    }).compile();

    const controller = moduleRef.get(AlbumsController);

    expect(controller.listAdminAlbums()).toHaveLength(3);
  });

  it('uses dependency injection to list client album collections', async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [AlbumsController],
      providers: [AlbumsService, { provide: PhotoUploadService, useValue: {} }],
    }).compile();

    const controller = moduleRef.get(AlbumsController);

    expect(controller.getClientAlbumCollection('client-demo').albums).toHaveLength(3);
  });
});
