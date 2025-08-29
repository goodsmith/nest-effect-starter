import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { IndexModule } from './modules/index/index.module';

async function bootstrap() {
  const app = await NestFactory.create(IndexModule);

  const config = new DocumentBuilder()
    .setTitle('Nest + Effect Starter')
    .setDescription('Starter for Nest.js with Effect')
    .setVersion('0.1')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
