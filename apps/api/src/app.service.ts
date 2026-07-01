import { Injectable } from '@nestjs/common';

export interface HealthResponse {
  service: 'album-view-api';
  status: 'ok';
  mvp: Array<'albums' | 'media' | 'selections'>;
}

@Injectable()
export class AppService {
  getHealth(): HealthResponse {
    return {
      service: 'album-view-api',
      status: 'ok',
      mvp: ['albums', 'media', 'selections'],
    };
  }
}
