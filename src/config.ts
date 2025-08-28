// Este código define y registra una configuración global para la aplicación utilizando 'registerAs' de NestJS.
// La configuración incluye valores provenientes de las variables de entorno como:
// - apiKey y serverDomain para la configuración de la API y el dominio del servidor.
// - mailer con la configuración para el envío de correos electrónicos (host, puerto, seguridad, usuario, contraseña).
// - postgres para la configuración de la base de datos PostgreSQL (nombre, usuario, contraseña, host, puerto).
// - recoveryAccount con la clave secreta para la recuperación de cuentas (JWT).
// - auth que contiene los secretos y tiempos de expiración para la autenticación y refresco de tokens JWT.
import { registerAs } from '@nestjs/config';

export default registerAs('config', () => {
  return {
    apiKey: process.env.API_KEY,
    serverDomain: process.env.DOMAIN_APP,
    mailer: {
      host: process.env.MAILER_HOST,
      port: Number(process.env.MAILER_PORT),
      secure: Boolean(process.env.MAILER_SECURE),
      user: process.env.MAILER_USER,
      password: process.env.MAILER_PASSWORD,
    },
    postgres: {
      name: process.env.POSTGRES_DB_NAME,
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      host: process.env.POSTGRES_HOST,
      port: parseInt(process.env.POSTGRES_PORT),
    },
    recoveryAccount: {
      secret: process.env.JWT_RECOVERY_SECRET,
    },
    auth: {
      baseDomain: process.env.BASE_DOMAIN,
      jwtSecret: process.env.JWT_SECRET,
      jwtExpirationTime: process.env.JWT_EXPIRATION_TIME,
      refreshSecret: process.env.REFRESH_SECRET,
      refreshExpirationTime: process.env.REFRESH_EXPIRATION_TIME,
    },
  };
});
