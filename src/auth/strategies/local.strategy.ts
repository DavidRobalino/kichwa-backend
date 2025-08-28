// Esta clase implementa una estrategia de Passport para autenticar a los usuarios mediante un nombre de usuario y contraseña utilizando el enfoque 'local'. 
// Cambia los campos predeterminados de Passport para usar 'email' como nombre de usuario y 'password' como contraseña. 
// Valida las credenciales del usuario con el servicio de autenticación. Si las credenciales son incorrectas o la cuenta está bloqueada, 
// devuelve una respuesta con un mensaje de error y el código de estado correspondiente. Si las credenciales son válidas y la cuenta está activa, 
// devuelve la información de la cuenta para proceder con la autenticación.

import { HttpStatus, Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';

import { ResponseClient } from 'src/common/types/ResponseClient';
import { AuthService } from '../services/auth.service';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy, 'local') {
  constructor(private authService: AuthService) {
    // change naming of fields in passport strategy
    super({
      usernameField: 'email',
      passwordField: 'password',
    });
  }

  async validate(email: string, password: string): Promise<any> {
    const account = await this.authService.validateUser(email, password);
    if (!account) {
      return ResponseClient.failed(
        'Correo electrónico o contraseña incorrectos',
        HttpStatus.UNAUTHORIZED,
      );
    }
    if (!account.isActive) {
      return ResponseClient.failed(
        'La cuenta se encuentra bloqueada, contacta con atención al cliente',
        HttpStatus.NOT_ACCEPTABLE,
      );
    }
    return account;
  }
}
