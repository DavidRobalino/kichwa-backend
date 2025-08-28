// Este código define un controlador de autenticación en NestJS, encargado de manejar las rutas relacionadas con el login, registro, actualización de contraseñas y recuperación de cuentas. Las acciones disponibles incluyen:
// - 'login': Realiza el inicio de sesión utilizando el guard de autenticación local.
// - 'register': Registra una nueva cuenta de usuario.
// - 'logout': Cierra la sesión del usuario autenticado mediante el guard de JWT.
// - 'refresh': Renueva el token JWT para mantener la sesión activa.
// - 'change-password': Permite cambiar la contraseña de la cuenta utilizando un token de recuperación.
// - 'update-password': Permite al usuario autenticado actualizar su contraseña.
// - 'recovery-account': Envia un correo de recuperación de cuenta basado en la dirección de correo electrónico proporcionada.
// Además, se utilizan diferentes guards para proteger las rutas, como el 'ApiKeyGuard' para verificar la clave API y el 'JwtAuthGuard' para las rutas que requieren autenticación con JWT.

import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';

import { EmailDto } from 'src/emails/email.dto';
import { ChangePasswordDto, UpdatePasswordDto } from '../dtos/password.dto';
import { Account } from '../entities/Account.entity';
import { ApiKeyGuard } from '../guards/api-key.guard';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { JwtRefreshGuard } from '../guards/jwt-refresh.guard';
import { PayloadToken } from '../models/token.model';
import { AuthService } from '../services/auth.service';
import { CreateUserAccountDto } from 'src/users/dtos/user.dto';

@UseGuards(ApiKeyGuard)
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @UseGuards(AuthGuard('local'))
  @Post('login')
  login(@Req() req: Request) {
    const account = req.user as Account;
    return this.authService.login(account, req);
  }

  @Post('register')
  register(@Body() payload: CreateUserAccountDto) {
    return this.authService.createAccount(payload);
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  logout(@Req() req: Request) {
    const user = req.user as PayloadToken;
    return this.authService.logout(req, user.sub);
  }

  @UseGuards(JwtRefreshGuard)
  @Get('refresh')
  refreshToken(@Req() req: Request) {
    const user = req.user as Account;
    return this.authService.refreshToken(user, req);
  }

  @Post('change-password')
  changePassword(@Body() payload: ChangePasswordDto, @Req() req: Request) {
    const token = req.headers['recovery-token'] || 'not-token';
    return this.authService.changePassword(payload, token as string);
  }

  @UseGuards(JwtAuthGuard)
  @Post('update-password')
  updatePassword(@Body() payload: UpdatePasswordDto, @Req() req: Request) {
    const user = req.user as PayloadToken;
    return this.authService.updatePassword(payload, user.sub);
  }

  @Post('recovery-account')
  recoveryAccount(@Body() payload: EmailDto) {
    return this.authService.sendRecoveryEmail(payload);
  }
}
