// Este código define un decorador personalizado `PdfFile` que se utiliza para manejar la carga de un archivo PDF en una aplicación NestJS.
// 1. **Decorador `PdfFile`**:
//    - El decorador `PdfFile` aplica el interceptor `FileInterceptor` a un campo de formulario (por defecto 'pdf') para permitir la carga de un archivo PDF.
//    - Configura el almacenamiento de archivos en el sistema de archivos local (`./files`) utilizando `diskStorage` y una función personalizada `editFileName` para modificar el nombre del archivo.
//    - Filtra los archivos subidos para permitir solo archivos PDF utilizando la función `pdfFileFilter`.
// 2. **Propósito**: Este decorador facilita la carga de un archivo PDF, proporcionando una forma sencilla de configurar almacenamiento y filtrado para los archivos subidos.

import { UseInterceptors, applyDecorators } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

import { editFileName, pdfFileFilter } from '../file.utils';

export function PdfFile(field = 'pdf') {
  return applyDecorators(
    UseInterceptors(
      FileInterceptor(field, {
        storage: diskStorage({
          destination: './files',
          filename: editFileName,
        }),
        fileFilter: pdfFileFilter,
      }),
    ),
  );
}
