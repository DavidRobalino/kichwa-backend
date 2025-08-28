// Este código define el módulo `FilesModule` en una aplicación NestJS, que gestiona la carga y manejo de archivos.
// 1. **Imports**: Utiliza `MulterModule` para configurar el almacenamiento de archivos cargados, especificando que se guardarán en el directorio `./files`.
// 2. **Controladores**: Incluye el controlador `FilesController`, que maneja las solicitudes HTTP relacionadas con la carga de archivos.
// 3. **Proveedores**: Define el servicio `PublicFilesService`, que contiene la lógica para trabajar con los archivos cargados y es exportado para que otros módulos puedan utilizarlo.
// El propósito de este módulo es gestionar la carga de archivos y proporcionar servicios relacionados con ellos en la aplicación.

import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';

import { FilesController } from './controllers/files.controller';
import { PublicFilesService } from './services/public-files.service';

@Module({
  imports: [MulterModule.register({ dest: './files' })],
  controllers: [FilesController],
  providers: [PublicFilesService],
  exports: [PublicFilesService],
})
export class FilesModule {}
