// Este módulo configura el sistema de autenticación de la aplicación. Importa varios módulos necesarios, como TypeOrm para interactuar con la base de datos,
// Passport para la gestión de estrategias de autenticación, JwtModule para manejar tokens JWT, y EmailsModule para enviar correos electrónicos.
// Define tres estrategias de autenticación: LocalStrategy (para autenticación con correo y contraseña), JwtStrategy (para verificar tokens de acceso),
// y JwtRefreshTokenStrategy (para manejar tokens de actualización). Además, se configuran los servicios necesarios como AuthService, AccountsService, 
// y CookiesService, junto con el controlador AuthController. La configuración de JWT incluye el secreto y el tiempo de expiración de los tokens, 
// que son leídos desde la configuración de la aplicación.

import { Global, Module } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';

import config from 'src/config';
import { EmailsModule } from 'src/emails/emails.module';
import { User } from 'src/users/entities/User.entity';
import { AuthController } from './controllers/auth.controller';
import { Account } from './entities/Account.entity';
import { AccountToRole } from './entities/AccountToRole.entity';
import { Role } from './entities/Role.entity';
import { AccountsService } from './services/account.service';
import { AuthService } from './services/auth.service';
import { CookiesService } from './services/cookies.service';
import { JwtRefreshTokenStrategy } from './strategies/jwt-refresh-token.strategy';
import { JwtStrategy } from './strategies/jwt.strategy';
import { LocalStrategy } from './strategies/local.strategy';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([Role, AccountToRole, Account, User]),
    PassportModule,
    EmailsModule,
    JwtModule.registerAsync({
      inject: [config.KEY],
      useFactory: (configService: ConfigType<typeof config>) => {
        return {
          secret: configService.auth.jwtSecret,
          signOptions: { expiresIn: configService.auth.jwtExpirationTime },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    AccountsService,
    LocalStrategy,
    JwtStrategy,
    JwtRefreshTokenStrategy,
    CookiesService,
  ],
  exports: [],
})
export class AuthModule {}
