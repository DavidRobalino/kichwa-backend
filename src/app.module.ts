// Este código define el módulo principal de la aplicación NestJS, que importa varios módulos necesarios para su funcionamiento, como:
// - Módulos de autenticación (AuthModule), base de datos (DatabaseModule), correo electrónico (EmailsModule), usuarios (UsersModule), lecciones (LessonsModule), evaluaciones (EvaluationsModule), estadísticas (StatisticsModule), entre otros.
// - Configuración global a través de ConfigModule, cargando variables de entorno desde un archivo .env y validándolas mediante Joi para asegurar que los valores requeridos estén presentes y sean correctos (como claves de API, configuración de JWT, y datos de conexión a la base de datos).
// - También aplica un middleware (LogsMiddleware) global para registrar solicitudes en todas las rutas de la aplicación.
import { MiddlewareConsumer, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';

import { AuthModule } from './auth/auth.module';
import { CommonModule } from './common/common.module';
import LogsMiddleware from './common/middlewares/logs.middleware';
import config from './config';
import { DatabaseModule } from './database/database.module';
import { EmailsModule } from './emails/emails.module';
import { environments } from './environments';
import { EvaluationsModule } from './evaluations/evaluations.module';
import { FilesModule } from './files/files.module';
import { LessonsModule } from './lessons/lessons.module';
import { UsersModule } from './users/users.module';
import { StatisticsModule } from './statistics/statistics.module';

@Module({
  imports: [
    AuthModule,
    CommonModule,
    DatabaseModule,
    EmailsModule,
    UsersModule,
    FilesModule,
    ConfigModule.forRoot({
      envFilePath: environments[process.env.NODE_ENV] || '.env',
      load: [config],
      isGlobal: true,
      validationSchema: Joi.object({
        BASE_DOMAIN: Joi.string().required(),
        DOMAIN_APP: Joi.string().required(),
        // cors
        WHITE_LIST: Joi.string().required(),
        // mailer
        MAILER_HOST: Joi.required(),
        MAILER_PORT: Joi.required(),
        MAILER_SECURE: Joi.required(),
        MAILER_USER: Joi.string().required(),
        MAILER_PASSWORD: Joi.string().required(),
        // key
        API_KEY: Joi.string().required(),
        // secrets
        JWT_SECRET: Joi.string().required(),
        JWT_EXPIRATION_TIME: Joi.string().required(),
        REFRESH_SECRET: Joi.string().required(),
        REFRESH_EXPIRATION_TIME: Joi.string().required(),
        JWT_RECOVERY_SECRET: Joi.string().required(),
        // db
        POSTGRES_DB_NAME: Joi.string().required(),
        POSTGRES_USER: Joi.string().required(),
        POSTGRES_PASSWORD: Joi.string().required(),
        POSTGRES_HOST: Joi.string().required(),
        POSTGRES_PORT: Joi.number().required(),
      }),
    }),
    LessonsModule,
    EvaluationsModule,
    StatisticsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LogsMiddleware).forRoutes('*');
  }
}
