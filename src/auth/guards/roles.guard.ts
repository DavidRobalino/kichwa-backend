// Este código define un guardia de roles llamado 'RolesGuard' que implementa la interfaz 'CanActivate' de NestJS para restringir el acceso a rutas según los roles del usuario.
// Obtiene los roles necesarios desde los metadatos de la ruta y verifica si el usuario tiene alguno de esos roles, basado en el payload del token JWT.
// Si el usuario no tiene el rol necesario, se deniega el acceso y se devuelve un error 'Unauthorized' con el estado HTTP 403 (Forbidden).

import {
  CanActivate,
  ExecutionContext,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

import { ROLES_KEY } from '../decorators/roles.decorator';
import { PayloadToken } from '../models/token.model';
import { ResponseClient } from 'src/common/types/ResponseClient';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const roles: any[] = this.reflector.get(ROLES_KEY, context.getHandler());
    if (!roles) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user as PayloadToken;

    const isAuth = roles.some((role) => user.roles.includes(role));

    if (!isAuth) {
      ResponseClient.failed('Unauthorized', HttpStatus.FORBIDDEN);
    }

    return isAuth;
  }
}
