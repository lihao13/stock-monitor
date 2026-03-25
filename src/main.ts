import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as cors from 'cors';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cors());
  app.enableCors();
  await app.listen(3002);
  console.log('Stock Monitor API running on http://localhost:3002');
  console.log('WebSocket available on ws://localhost:3002');
}
bootstrap();
