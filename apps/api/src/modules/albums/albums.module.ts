import { Module } from '@nestjs/common';
import { AlbumsController } from './albums.controller';
import { AlbumsService } from './albums.service';
import { createPhotoUploadService, PhotoUploadService } from './photo-upload.service';

@Module({
  controllers: [AlbumsController],
  providers: [
    AlbumsService,
    {
      provide: PhotoUploadService,
      useFactory: createPhotoUploadService,
    },
  ],
})
export class AlbumsModule {}
