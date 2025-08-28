// Este servicio maneja la autenticación de usuarios, incluyendo la validación de credenciales, creación de cuentas, inicio de sesión, cambio de contraseñas y envío de correos de recuperación.
// Utiliza JWT para manejar tokens de autenticación y recuperación, y cookies para mantener la sesión del usuario.
// También gestiona la lógica de inicio y cierre de sesión, y la actualización de contraseñas tanto para usuarios registrados como para aquellos que han solicitado recuperación de cuenta.

import { HttpStatus, Inject, Injectable, Req } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Request } from 'express';
import { DataSource } from 'typeorm';

import { ResponseClient } from 'src/common/types/ResponseClient';
import config from 'src/config';
import { EmailDto } from 'src/emails/email.dto';
import { EmailService } from 'src/emails/email.service';
import { CreateUserAccountDto } from 'src/users/dtos/user.dto';
import { ChangePasswordDto, UpdatePasswordDto } from '../dtos/password.dto';
import { Account } from '../entities/Account.entity';
import { PayloadToken, RecoveryToken } from '../models/token.model';
import { AccountsService } from './account.service';
import { CookiesService } from './cookies.service';

@Injectable()
export class AuthService {
  constructor(
    private accountService: AccountsService,
    private jwtService: JwtService,
    private emailService: EmailService,
    private cookiesService: CookiesService,
    private connection: DataSource,
    @Inject(config.KEY) private configService: ConfigType<typeof config>,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.accountService.findByEmail(email);
    // If user is found, compare passwords
    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);
      return isMatch ? user : null;
    }
    return null;
  }

  async login(account: Account, @Req() req: Request) {
    // get data to token
    const roles = await account.accountToRoles;
    const listRoles = roles.map((role) => role.roleId);
    const payload: PayloadToken = { roles: listRoles, sub: account.accountId };
    await this.cookiesService.setLoginCookies(req, account.accountId, payload);
    // account data
    const { email } = account;
    // user data
    const { firstName, lastName, avatar } = account.user;
    return ResponseClient.success({
      user: { email, firstName, lastName, avatar },
    });
  }

  async createAccount(data: CreateUserAccountDto) {
    const transaction = this.connection.createQueryRunner();
    await transaction.connect();
    // start the transaction
    await transaction.startTransaction();
    try {
      // create account
      await this.accountService.create(data, transaction);
      // commit the transaction
      await transaction.commitTransaction();
    } catch (error) {
      // since we have errors lets rollback the changes we made
      await transaction.rollbackTransaction();
      return ResponseClient.customFailed(error, HttpStatus.BAD_REQUEST);
    } finally {
      // you need to release a queryRunner which was manually instantiated
      await transaction.release();
    }
    return ResponseClient.success('account created');
  }

  async changePassword(data: ChangePasswordDto, token: string) {
    // verify token
    let payloadToken: RecoveryToken = null;
    try {
      payloadToken = await this.jwtService.verifyAsync(token, {
        secret: this.configService.recoveryAccount.secret,
      });
    } catch (error) {
      console.log(error);
      return ResponseClient.failed(
        `El enlace ha caducado`,
        HttpStatus.FORBIDDEN,
      );
    }
    if (!payloadToken) {
      return ResponseClient.failed(`No autorizado`, HttpStatus.FORBIDDEN);
    }
    // change account password
    return this.accountService.changePassword(payloadToken.sub, token, data);
  }

  async updatePassword(payload: UpdatePasswordDto, accountId: number) {
    return this.accountService.saveNewPassword(payload, accountId);
  }

  async logout(@Req() req: Request, accountId: number) {
    await this.cookiesService.clearCookies(req, accountId);
    return ResponseClient.success({ success: 'OK' });
  }

  async refreshToken(account: Account, @Req() req: Request) {
    await this.cookiesService.refresh(req, account);
    return ResponseClient.success({ success: 'OK' });
  }

  async sendRecoveryEmail(data: EmailDto) {
    // get user by email
    const account = await this.accountService.findByEmail(data.email);
    // check if account exists
    if (!account) {
      return ResponseClient.failed(`No autorizado`, HttpStatus.FORBIDDEN);
    }
    // generate and sign token
    const payload: RecoveryToken = { sub: account.accountId };
    const token = this.jwtService.sign(payload, {
      expiresIn: '15min',
      secret: this.configService.recoveryAccount.secret,
    });
    // save token
    await this.accountService.saveRecoveryToken(data.email, token);
    // send email with token
    return this.emailService.sendRecovery(
      account.user.firstName,
      data.email,
      token,
    );
  }
}
