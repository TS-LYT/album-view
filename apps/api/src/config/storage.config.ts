import { join } from 'node:path';

export const LOCAL_STORAGE_ROOT =
  process.env.LOCAL_STORAGE_ROOT ??
  (process.cwd().endsWith('apps/api') ? join(process.cwd(), 'storage') : join(process.cwd(), 'apps/api/storage'));

export const PUBLIC_MEDIA_ROOT = join(LOCAL_STORAGE_ROOT, 'public/media');

export const PUBLIC_MEDIA_BASE_PATH = '/media';
