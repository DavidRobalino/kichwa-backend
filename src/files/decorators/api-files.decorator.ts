// Este código define un decorador personalizado `ApiFiles` que se utiliza para manejar la carga de múltiples archivos en una aplicación NestJS.
// 1. **Decorador `ApiFiles`**:
//    - El decorador `ApiFiles` aplica el interceptor `FilesInterceptor` a un campo de formulario (por defecto 'image[]') que permite la carga de varios archivos.
//    - Configura el almacenamiento de archivos en el sistema de archivos local (`./files`) utilizando `diskStorage` y una función personalizada `editFileName` para modificar el nombre de cada archivo.
//    - Filtra los archivos subidos para permitir solo imágenes utilizando la función `imageFileFilter`.
//    - Permite cargar hasta un máximo de 10 archivos al mismo tiempo.
// 2. **Propósito**: Este decorador facilita la carga de múltiples archivos, proporcionando una forma sencilla de configurar almacenamiento y filtrado para los archivos subidos.

import { applyDecorators, UseInterceptors } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

import { editFileName, imageFileFilter } from '../file.utils';

export function ApiFiles(fieldName = 'image[]') {
  return applyDecorators(
    UseInterceptors(
      FilesInterceptor(fieldName, 10, {
        storage: diskStorage({
          destination: './files',
          filename: editFileName,
        }),
        fileFilter: imageFileFilter,
      }),
    ),
  );
}
