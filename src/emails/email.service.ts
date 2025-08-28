import { MailerService } from '@nestjs-modules/mailer';
import { HttpStatus, Injectable, Logger } from '@nestjs/common';

import { RecoveryPasswordTemplate } from './templates/recovery.template';
import { ResponseClient } from 'src/common/types/ResponseClient';

@Injectable()
export class EmailService {
  private logger: Logger = new Logger('EmailService');
  constructor(private readonly transporter: MailerService) {}

  async sendRecovery(name: string, email: string, token: string) {
    return this.transporter
      .sendMail({
        to: email,
        from: process.env.MAILER_USER,
        subject: 'Recovery account 🔒🔒🔒',
        html: RecoveryPasswordTemplate({
          name,
          email,
          token,
          domain: process.env.PUBLIC_DOMAIN,
        }),
      })
      .then(() => {
        this.logger.log(`send recovery email: ${email}`);
        return ResponseClient.success(
          'Correo enviado a la dirección de correo electrónico',
        );
      })
      .catch((error) => {
        this.logger.error(`send recovery email: ${error.message}`);
        return ResponseClient.failed(
          'Error al enviar correo a la dirección de correo electrónico',
          HttpStatus.BAD_REQUEST,
        );
      });
  }
}
