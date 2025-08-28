// Este código configura una conexión a una base de datos PostgreSQL utilizando TypeORM.
// Utiliza variables de entorno cargadas desde un archivo '.env' para obtener los detalles de la base de datos como el host, puerto, usuario, contraseña y nombre de la base de datos.
// La configuración incluye la sincronización desactivada (lo que significa que las entidades no se sincronizarán automáticamente con la base de datos),
// el registro de logs habilitado y la definición de rutas para las entidades y migraciones en el proyecto.
// eslint-disable-next-line @typescript-eslint/no-var-requires
require('dotenv').config();
import 'reflect-metadata';
import { DataSource } from 'typeorm';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.POSTGRES_HOST,
  port: parseInt(process.env.POSTGRES_PORT),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB_NAME,
  synchronize: false,
  logging: true,
  entities: ['./src/**/*.entity.ts'],
  migrations: ['./src/database/migrations/*.ts'],
  migrationsTableName: 'migrations',
  subscribers: [],
});
