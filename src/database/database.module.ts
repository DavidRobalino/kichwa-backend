// Este módulo configura la conexión a la base de datos PostgreSQL utilizando TypeOrm. La configuración de la conexión se obtiene de los parámetros
// definidos en el archivo de configuración, como el usuario, host, nombre de la base de datos, contraseña y puerto. Además, se especifica que no se
// sincronizarán automáticamente las entidades con la base de datos y que se deben cargar automáticamente las entidades definidas, en este caso,
// solo la entidad 'StudentProgressView'. Este módulo exporta 'TypeOrmModule' para que otras partes de la aplicación puedan interactuar con la base de datos.

import { Global, Module } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import config from 'src/config';
import { StudentProgressView } from 'src/statistics/views/StudentProgress.view.entity';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [config.KEY],
      useFactory: (configService: ConfigType<typeof config>) => {
        const { user, host, name, password, port } = configService.postgres;
        return {
          type: 'postgres',
          host,
          port,
          username: user,
          password,
          database: name,
          synchronize: false,
          autoLoadEntities: true,
          entities: [StudentProgressView],
        };
      },
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
