import { MailerModule } from '@nestjs-modules/mailer';
import { Module } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';

import config from 'src/config';
import { EmailService } from './email.service';

@Module({
  imports: [
    MailerModule.forRootAsync({
      inject: [config.KEY],
      useFactory: (configService: ConfigType<typeof config>) => {
        return {
          transport: {
            host: configService.mailer.host,
            port: configService.mailer.port,
            secure: configService.mailer.secure, // true for 465, false for other ports
            auth: {
              user: configService.mailer.user,
              pass: configService.mailer.password,
            },
            tls: { rejectUnauthorized: false },
          },
        };
      },
    }),
  ],
  controllers: [],
  providers: [EmailService],
  exports: [EmailService],
})
export class EmailsModule {}
