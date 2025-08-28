// Este código define un guardia de autenticación llamado 'ApiKeyGuard' que implementa la interfaz 'CanActivate' de NestJS.
// Su objetivo es verificar si la solicitud entrante contiene una clave de API válida en el encabezado de autorización. 
// Si la clave de API no coincide con la configurada en la aplicación, el guardia retorna un error de "No Autorizado" (HTTP 403).
// Si la clave es válida, la solicitud puede continuar. El guardia utiliza la configuración de la aplicación, inyectada mediante el 'ConfigService'.

import {
  CanActivate,
  ExecutionContext,
  HttpStatus,
  Inject,
  Injectable,
} from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { Observable } from 'rxjs';

import { ResponseClient } from 'src/common/types/ResponseClient';
import config from 'src/config';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    @Inject(config.KEY) private configService: ConfigType<typeof config>,
  ) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // const isPublic = this.reflector.get(IS_PUBLIC_KEY, context.getHandler());
    // if (isPublic) return true;

    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.header('Authorization');
    const isAuth = authHeader === this.configService.apiKey;
    if (!isAuth) {
      ResponseClient.failed('No Autorizado', HttpStatus.FORBIDDEN);
    }
    return isAuth;
  }
}
