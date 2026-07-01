import 'reflect-metadata';
import { mkdirSync } from 'node:fs';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { PUBLIC_MEDIA_BASE_PATH, PUBLIC_MEDIA_ROOT } from './config/storage.config';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.enableCors({
    origin: true,
    credentials: true,
  });
  mkdirSync(PUBLIC_MEDIA_ROOT, { recursive: true });
  app.useStaticAssets(PUBLIC_MEDIA_ROOT, {
    prefix: PUBLIC_MEDIA_BASE_PATH,
  });
  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3001);
}

void bootstrap();
