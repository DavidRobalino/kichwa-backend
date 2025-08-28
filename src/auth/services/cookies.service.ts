// Este servicio maneja la creación, actualización y eliminación de cookies relacionadas con la autenticación de usuarios, incluyendo los tokens de acceso y refresco (JWT).
// Genera cookies con los tokens necesarios para mantener la sesión del usuario activa, y también se encarga de eliminarlas durante el proceso de cierre de sesión.
// Además, proporciona un mecanismo para refrescar los tokens de acceso cuando sea necesario, utilizando roles y configuraciones específicas definidas en el entorno de la aplicación.

import { Inject, Injectable, Req } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

import config from 'src/config';
import { Account } from '../entities/Account.entity';
import { AccountToRole } from '../entities/AccountToRole.entity';
import { PayloadToken } from '../models/token.model';
import { AccountsService } from './account.service';

@Injectable()
export class CookiesService {
  constructor(
    private accountService: AccountsService,
    private jwtService: JwtService,
    @Inject(config.KEY) private configService: ConfigType<typeof config>,
  ) {}

  private getDomainConfig() {
    const isProd = process.env.NODE_ENV === 'production';
    return isProd
      ? `${
          this.configService.serverDomain.includes('https')
            ? 'SameSite=None; Secure;'
            : ''
        } Domain=${this.configService.auth.baseDomain}`
      : '';
  }

  /* login cookies */
  private generateRefreshToken(payload: PayloadToken) {
    const token = this.jwtService.sign(payload, {
      expiresIn: this.configService.auth.refreshExpirationTime,
      secret: this.configService.auth.refreshSecret,
    });
    const maxAge =
      60 * 60 * 24 * Number(this.configService.auth.refreshExpirationTime[0]);
    const domain = this.getDomainConfig();
    const cookie = `_rat=${token}; HttpOnly; Path=/; Max-Age=${maxAge}; ${domain}`;
    return { token, cookie };
  }

  private async generateJwtAndCookie(payload: PayloadToken) {
    // generate access token
    const token = this.jwtService.sign(payload);
    const maxAge =
      60 * 60 * Number(this.configService.auth.jwtExpirationTime[0]);
    const domain = this.getDomainConfig();
    return `_ast=${token}; HttpOnly; Max-Age=${maxAge}; Path=/;${domain}`;
  }

  /* logout cookies */
  private async unsetLoginCookies(accountId: number) {
    const domain = this.getDomainConfig();
    // remove refresh token from db
    await this.accountService.removeRefreshTokenAndExpoPushToken(accountId);
    // remove cookies
    const accessCookie = `_ast=; HttpOnly; Max-Age=0;Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/;${domain}`;
    const refreshCookie = `_rat=; HttpOnly; Max-Age=0;Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/;${domain}`;
    return { accessCookie, refreshCookie };
  }

  /* public methods */
  async setLoginCookies(
    @Req() req: Request,
    accountId: number,
    payload: PayloadToken,
  ) {
    // generate access token
    const accessTokenCookie = await this.generateJwtAndCookie(payload);
    // generate refresh token
    const refreshToken = this.generateRefreshToken(payload);
    // save refresh token in db
    await this.accountService.setCurrentRefreshToken(
      accountId,
      refreshToken.token,
    );
    // set cookies
    req.res.setHeader('Set-Cookie', [accessTokenCookie, refreshToken.cookie]);
  }

  async clearCookies(@Req() req: Request, accountId: number) {
    const { accessCookie, refreshCookie } =
      await this.unsetLoginCookies(accountId);
    req.res.setHeader('Set-Cookie', [accessCookie, refreshCookie]);
  }

  async refresh(@Req() req: Request, account: Account) {
    const listRoles = (account.accountToRoles as Array<AccountToRole>).map(
      (role) => role.roleId,
    );
    const payload: PayloadToken = { roles: listRoles, sub: account.accountId };
    const accessTokenCookie = await this.generateJwtAndCookie(payload);
    req.res.setHeader('Set-Cookie', accessTokenCookie);
  }
}
