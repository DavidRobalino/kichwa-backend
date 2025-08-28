// Esta clase implementa una estrategia de Passport para autenticar a los usuarios utilizando el access token (JWT). 
// Extrae el access token de las cookies de la solicitud y valida su autenticidad usando la clave secreta configurada. 
// Si el token es válido, pasa el payload del token al siguiente paso de la autenticación.
// Esta estrategia es utilizada para proteger rutas que requieren autenticación mediante un token de acceso válido.

import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';

import config from 'src/config';
import { PayloadToken } from '../models/token.model';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(@Inject(config.KEY) configService: ConfigType<typeof config>) {
    super({
      // jwtFromRequest: ExtractJwt.fromHeader('access-token'),
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          return request?.cookies?._ast; // access token
        },
      ]),
      ignoreExpiration: false,
      secretOrKey: configService.auth.jwtSecret,
    });
  }

  async validate(payload: PayloadToken) {
    return payload;
  }
}
