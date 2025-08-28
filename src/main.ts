// Este código inicializa y configura una aplicación NestJS.
// Crea una instancia de la aplicación utilizando el módulo principal 'AppModule' y configura varios middleware y validaciones:
// - Utiliza 'cookie-parser' para manejar las cookies.
// - Activa la validación global para los DTOs (Data Transfer Objects) con opciones para limpiar y rechazar atributos no válidos.
// - Aplica un interceptor personalizado para la transformación de respuestas, que incluye la serialización de objetos anidados.
// - Habilita CORS (Cross-Origin Resource Sharing) con un origen permitido definido en las variables de entorno.
// Finalmente, inicia el servidor en el puerto especificado o en el puerto 3000 si no se encuentra definido.

import { NestFactory } from '@nestjs/core';
import * as cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module';
import getLogLevels from './utils/getLogLevels';
import { TransformInterceptor } from './utils/interceptors/transform.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: getLogLevels(process.env.NODE_ENV === 'production'),
  });
  // middlewares
  app.use(cookieParser());
  // active validations to DTO
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // don't receive incorrect attributes from client request (only DTO attributes)
      forbidNonWhitelisted: true, // return error if endpoint receive an incorrect attribute
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  // active custom serializer (serialize include nesting objects)
  app.useGlobalInterceptors(new TransformInterceptor());
  // cors
  app.enableCors({
    origin: process.env.WHITE_LIST.split(','),
    credentials: true,
  });

  await app.listen(process.env.PORT || 3000, () => {
    console.log('SERVER IS RUNNING');
    console.log('SERVER ENVIRONMENT:', process.env.NODE_ENV);
  });
}
bootstrap();
