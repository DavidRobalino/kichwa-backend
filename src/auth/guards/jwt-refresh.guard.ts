// Este código define un guardia de autenticación llamado 'JwtRefreshGuard' que extiende el 'AuthGuard' de NestJS para manejar la autenticación basada en un token de refresco JWT.
// Utiliza la estrategia 'jwt-refresh-token' para validar el token de refresco y permitir el acceso a rutas protegidas que requieren revalidación del token.

import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtRefreshGuard extends AuthGuard('jwt-refresh-token') {}
