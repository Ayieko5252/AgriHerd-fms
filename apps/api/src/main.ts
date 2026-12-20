import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PrismaService } from './prisma/prisma.service';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: false });
  const config = app.get(ConfigService);

  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
  );

  const webPort = config.get<string>('WEB_PORT') ?? '3000';
  // Deployed web URLs (comma-separated), e.g. the production and staging web
  // services. Without them a deployed browser app cannot call this API.
  const extraOrigins = (config.get<string>('CORS_ORIGINS') ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  app.enableCors({
    origin: [`http://localhost:${webPort}`, 'http://localhost:3000', ...extraOrigins],
    credentials: true,
  });

  app.get(PrismaService).enableShutdownHooks(app);

  const port = Number(config.get('API_PORT') ?? 4000);
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(`AgriHerd API listening on http://localhost:${port}/api`);
}

void bootstrap();
