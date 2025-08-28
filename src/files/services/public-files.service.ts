// Este código define el servicio `PublicFilesService` en una aplicación NestJS, encargado de manejar la carga y normalización de archivos públicos.
// 1. **Métodos del servicio**:
//    - **`normalizeFileName`**: Toma el nombre de un archivo, lo normaliza convirtiéndolo a minúsculas, reemplaza los espacios y guiones por guiones bajos, y asegura que el nombre del archivo no termine con un guion bajo. También conserva la extensión original del archivo.
//    - **`savePublicFile`**: Recibe un archivo cargado por el usuario, verifica si el archivo existe y, si es así, devuelve una URL con la ruta para acceder al archivo desde el servidor. Si no se proporciona un archivo, devuelve `null`.
//    - **`getBaseUrl`**: Devuelve la URL base para acceder a los recursos públicos almacenados en el servidor, concatenando la URL base del servidor configurada con el recurso especificado.
// 2. **Propósito**: Este servicio maneja la normalización del nombre de los archivos y proporciona métodos para guardar y acceder a archivos cargados en el servidor.

import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { extname } from 'path';

import config from 'src/config';

@Injectable()
export class PublicFilesService {
  constructor(
    @Inject(config.KEY) private configService: ConfigType<typeof config>,
  ) {}

  private normalizeFileName(filename: string) {
    const name = filename.split('.')[0] as string;
    const underscoredName = name
      .toLowerCase()
      .replace(/[\s-]+/g, '_')
      .replace(/_$/, '');
    const fileExtName = extname(filename);
    return `${underscoredName}${fileExtName}`;
  }

  async savePublicFile(
    file: Express.Multer.File | null,
  ): Promise<{ url: string } | null> {
    if (!file) return null;
    return {
      url: `${this.configService.serverDomain}/files/${file.filename}`,
    };
  }

  getBaseUrl(resource: string) {
    return `${this.configService.serverDomain}/files${resource}`;
  }
}
