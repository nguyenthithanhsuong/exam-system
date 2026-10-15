import { configureSwagger } from './swagger';
import { json } from 'express';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from 'dotenv';
import { resolve } from 'node:path';
config({ path: resolve(process.cwd(), process.cwd().endsWith('api') ? '../../.env' : '.env') });
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // DOCX is base64-encoded for the preview endpoint; reject uploads above 4 MB at the service layer.
  app.use(json({ limit: '6mb' }));
  app.enableCors({ origin: process.env.WEB_ORIGIN || 'http://localhost:3000' });
  app.setGlobalPrefix('api');
  configureSwagger(app);
  await app.listen(Number(process.env.API_PORT || 4000));
}
void bootstrap();

