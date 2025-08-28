// Este middleware de NestJS se encarga de registrar logs de las solicitudes HTTP.
// - Utiliza el logger de NestJS para registrar información detallada sobre cada solicitud, incluyendo el método HTTP, la URL original, el código de estado y el mensaje de estado.
// - Si la solicitud contiene un encabezado `app-name`, también registra el nombre de la aplicación y su versión, junto con el origen de la solicitud.
// - Los logs se registran con diferentes niveles de severidad: errores para códigos de estado 500 o superiores, advertencias para códigos 400, y logs normales para otros casos (excepto la ruta raíz).

import { Request, Response, NextFunction } from 'express';
import { Injectable, Logger, NestMiddleware } from '@nestjs/common';

@Injectable()
class LogsMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(request: Request, response: Response, next: NextFunction) {
    response.on('finish', () => {
      const { method, originalUrl, headers } = request;
      const { statusCode, statusMessage } = response;

      let watchApp = 'unknown origin';
      if (headers['app-name']) {
        watchApp = `app-name: ${headers['app-name']} v${
          headers['app-version']
        } origin: ${headers.origin?.replace(/http:\/\/|https:\/\//g, '')}`;
      }
      const message = `${method} ${originalUrl} ${statusCode} ${statusMessage} FROM [${watchApp}]`;

      if (statusCode >= 500) {
        return this.logger.error(message);
      }

      if (statusCode >= 400) {
        if (originalUrl !== '/') return this.logger.warn(message);
      }

      if (originalUrl !== '/') return this.logger.log(message);
    });

    next();
  }
}

export default LogsMiddleware;
