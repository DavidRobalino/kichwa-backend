// Este código define el controlador `FilesController` en una aplicación NestJS que maneja la entrega de archivos estáticos y cargados.
// 1. **Rutas**:
//    - La ruta `GET /files/static/:type/:path` entrega imágenes estáticas según el tipo especificado (imágenes o PDFs).
//    - La ruta `GET /files/static/:type/:lesson/:path` entrega archivos PDF de lecciones específicas, verificando que el nombre de la lección comience con "lesson".
//    - La ruta `GET /files/:imgPath` entrega archivos cargados, como imágenes, desde el directorio `./files`.
// 2. **Enlaces dinámicos**: Los parámetros de las rutas son procesados con el `ParseEnumPipe` para garantizar que solo se acepten valores válidos para el tipo de archivo (imágenes o PDFs).
// El propósito de este controlador es gestionar la entrega de archivos estáticos y cargados, con validación de los parámetros de las rutas.

import {
  Controller,
  ForbiddenException,
  Get,
  Param,
  ParseEnumPipe,
  Res,
} from '@nestjs/common';
import { Response } from 'express';

enum ImageEnum {
  IMG = 'images',
}

enum PdfEnum {
  pdf = 'pdfs',
}

@Controller('files')
export class FilesController {
  @Get('static/:type/:path')
  seeStaticImgFile(
    @Param('type', new ParseEnumPipe(ImageEnum)) type: string,
    @Param('path') path: string,
    @Res() res: Response,
  ) {
    return res.sendFile(path, { root: `./files/static/${type}` });
  }

  @Get('static/:type/:lesson/:path')
  seeStaticPdfFile(
    @Param('type', new ParseEnumPipe(PdfEnum)) type: string,
    @Param('lesson') lesson: string,
    @Param('path') path: string,
    @Res() res: Response,
  ) {
    if (!lesson.startsWith('lesson')) {
      throw new ForbiddenException('Forbidden request');
    }
    return res.sendFile(path, { root: `./files/static/${type}/${lesson}` });
  }

  @Get(':imgPath')
  seeUploadedFile(@Param('imgPath') image: string, @Res() res: Response) {
    return res.sendFile(image, { root: './files' });
  }
}
