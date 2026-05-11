import { NestFactory } from '@nestjs/core';

import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module';

async function bootstrap() {

  const app =
    await NestFactory.create(AppModule);

  // CORS for Angular Frontend

  app.enableCors({

    origin: 'http://localhost:4200',

    credentials: true,

    methods: [
      'GET',
      'POST',
      'PUT',
      'PATCH',
      'DELETE'
    ],

    allowedHeaders: [
      'Content-Type',
      'Authorization'
    ]

  });

  // Global Validation

  app.useGlobalPipes(

    new ValidationPipe({

      whitelist: true,

      transform: true,

      forbidNonWhitelisted: true

    })

  );

  await app.listen(3000);

  console.log(
    `Server running on http://localhost:3000`
  );

}

bootstrap();