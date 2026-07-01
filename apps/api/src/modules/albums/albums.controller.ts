import {
  BadRequestException,
  Controller,
  Get,
  Inject,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type {
  AdminAlbumSummary,
  ClientAlbumCollection,
  ClientAlbumView,
  UploadedPhotoView,
} from '@album-view/shared';
import { memoryStorage } from 'multer';
import { AlbumsService } from './albums.service';
import { PhotoUploadService } from './photo-upload.service';

@Controller('albums')
export class AlbumsController {
  constructor(
    @Inject(AlbumsService) private readonly albumsService: AlbumsService,
    @Inject(PhotoUploadService) private readonly photoUploadService: PhotoUploadService,
  ) {}

  @Get()
  listAdminAlbums(): AdminAlbumSummary[] {
    return this.albumsService.listAdminAlbums();
  }

  @Get('clients/:clientId')
  getClientAlbumCollection(@Param('clientId') clientId: string): ClientAlbumCollection {
    return this.albumsService.getClientAlbumCollection(clientId);
  }

  @Get(':albumId/client-view')
  getClientAlbum(@Param('albumId') albumId: string): ClientAlbumView {
    return this.albumsService.getClientAlbum(albumId);
  }

  @Post(':albumId/media/photos')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: memoryStorage(),
      limits: {
        fileSize: 30 * 1024 * 1024,
      },
    }),
  )
  async uploadPhoto(
    @Param('albumId') albumId: string,
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<UploadedPhotoView> {
    if (!file) {
      throw new BadRequestException('photo file is required');
    }

    if (!file.mimetype.startsWith('image/')) {
      throw new BadRequestException('photo must be an image');
    }

    return this.photoUploadService.processUploadedPhoto({
      albumId,
      filename: file.originalname,
      content: file.buffer,
      contentType: file.mimetype,
    });
  }
}
