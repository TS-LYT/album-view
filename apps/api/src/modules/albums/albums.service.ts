import { Injectable, NotFoundException } from '@nestjs/common';
import type { AdminAlbumSummary, ClientAlbumCollection, ClientAlbumView } from '@album-view/shared';
import { ADMIN_ALBUM_SEEDS, CLIENT_ALBUM_COLLECTION_SEED, CLIENT_ALBUM_SEEDS } from './albums.seed';

@Injectable()
export class AlbumsService {
  listAdminAlbums(): AdminAlbumSummary[] {
    return ADMIN_ALBUM_SEEDS;
  }

  getClientAlbumCollection(clientId: string): ClientAlbumCollection {
    if (clientId !== 'client-demo') {
      throw new NotFoundException(`Client ${clientId} was not found`);
    }

    return CLIENT_ALBUM_COLLECTION_SEED;
  }

  getClientAlbum(albumId: string): ClientAlbumView {
    const album = CLIENT_ALBUM_SEEDS.find((item) => item.id === albumId);

    if (!album) {
      throw new NotFoundException(`Album ${albumId} was not found`);
    }

    return album;
  }
}
