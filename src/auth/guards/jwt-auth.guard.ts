// Este código define un guardia de autenticación llamado 'JwtAuthGuard' que extiende el 'AuthGuard' de NestJS para manejar la autenticación basada en JWT.
// Verifica si la ruta es pública utilizando un decorador personalizado ('IS_PUBLIC_KEY') y, si es pública, permite el acceso sin necesidad de autenticación.
// Si la ruta no es pública, llama al método 'canActivate' del 'AuthGuard' para validar el token JWT. 
// El guardia utiliza la configuración de la aplicación para obtener la clave secreta necesaria para verificar el token JWT.

import { ExecutionContext, Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { AuthGuard } from '@nestjs/passport';
import { Observable } from 'rxjs';

import config from 'src/config';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  private jwtService: JwtService;
  constructor(
    private reflector: Reflector,
    @Inject(config.KEY) configService: ConfigType<typeof config>,
  ) {
    super();
    this.jwtService = new JwtService({ secret: configService.auth.jwtSecret });
  }

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const isPublic = this.reflector.get(IS_PUBLIC_KEY, context.getHandler());
    if (isPublic) return true;
    return super.canActivate(context);
  }
}
