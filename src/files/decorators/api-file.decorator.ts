// Este código define un decorador personalizado `ApiFile` que se utiliza para manejar la carga de archivos en una aplicación NestJS.
// 1. **Decorador `ApiFile`**:
//    - El decorador `ApiFile` aplica el interceptor `FileInterceptor` a un campo de formulario (por defecto 'image').
//    - Configura el almacenamiento de archivos en el sistema de archivos local (`./files`) utilizando `diskStorage` y una función personalizada `editFileName` para modificar el nombre del archivo.
//    - Filtra los archivos subidos para permitir solo imágenes utilizando la función `imageFileFilter`.
// 2. **Propósito**: Este decorador simplifica la gestión de archivos cargados, permitiendo la configuración de almacenamiento y filtrado de archivos de manera reutilizable y personalizable.

import { UseInterceptors, applyDecorators } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

import { editFileName, imageFileFilter } from '../file.utils';

export function ApiFile(field = 'image') {
  return applyDecorators(
    UseInterceptors(
      FileInterceptor(field, {
        storage: diskStorage({
          destination: './files',
          filename: editFileName,
        }),
        fileFilter: imageFileFilter,
      }),
    ),
  );
}
