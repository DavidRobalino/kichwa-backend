// Esta clase implementa una estrategia de Passport para autenticar a los usuarios usando el refresh token (JWT). 
// Extrae el refresh token de las cookies de la solicitud y valida su autenticidad utilizando el servicio de cuentas, asegurando que el token coincida con el almacenado en la base de datos. 
// Si la validación es exitosa, permite que el usuario continúe con la solicitud. 
// Esta estrategia es útil para mantener la sesión del usuario activa utilizando tokens de refresco.

import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';

import config from 'src/config';
import { PayloadToken } from '../models/token.model';
import { AccountsService } from './../services/account.service';

@Injectable()
export class JwtRefreshTokenStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh-token',
) {
  constructor(
    @Inject(config.KEY) configService: ConfigType<typeof config>,
    private readonly accountsService: AccountsService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          return request?.cookies?._rat; // refresh token
        },
      ]),
      ignoreExpiration: false,
      secretOrKey: configService.auth.refreshSecret,
      passReqToCallback: true,
    });
  }

  async validate(request: Request, payload: PayloadToken) {
    const refreshToken = request.cookies?._rat; // refresh token
    return this.accountsService.getUserIfRefreshTokenMatches(
      payload.sub,
      refreshToken,
    );
  }
}
