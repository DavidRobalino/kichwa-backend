// Este código maneja respuestas personalizadas para la API de NestJS, gestionando errores de base de datos específicos de PostgreSQL.
// - Define un tipo de error para manejar códigos de error de PostgreSQL relacionados con violaciones de restricciones, como duplicados de clave única.
// - Incluye una clase `ResponseClient` con métodos estáticos para devolver respuestas exitosas o fallidas.
// - El método `customFailed` captura errores de violaciones de restricciones y devuelve un mensaje de error personalizado basado en la restricción violada.
// - Los mensajes de error son definidos en el objeto `ConstraintError`, donde se manejan errores comunes como correo electrónico duplicado o interacciones ya registradas.

import { HttpException, HttpStatus } from '@nestjs/common';

import { UNIQUE_ACCOUNT_EMAIL } from 'src/auth/entities/Account.entity';
import {
  UNIQUE_USER_EVALUATION_INTERACTION,
  UNIQUE_USER_GLOSSARY_INTERACTION,
  UNIQUE_USER_LESSON_INTERACTION,
  UNIQUE_USER_RESOURCE_INTERACTION,
} from 'src/users/entities/UserInteraction.entity';
import { UNIQUE_USER_REGISTER } from 'src/users/entities/WeeklyLog.entity';

export enum PostgresErrorCode {
  UniqueViolation = '23505',
  CheckViolation = '23514',
  NotNullViolation = '23502',
  ForeignKeyViolation = '23503',
}

type PostgresError = {
  code: PostgresErrorCode;
  constraint: string;
  message: string;
  detail?: string;
  name: string;
  stack?: string;
};

export interface IResponseClient {
  data: any;
  message: string;
  statusCode: number;
}

export class ResponseClient {
  static success<T>(data: T, statusCode: HttpStatus = HttpStatus.OK) {
    return { statusCode, data, message: 'OK' };
  }

  static failed(message: string, status: HttpStatus): HttpException {
    throw new HttpException(message, status);
  }

  static customFailed(error: PostgresError, status: HttpStatus): HttpException {
    // console.log(error);
    console.log('Error', error.message);
    // constraint violation
    const message =
      ConstraintError[error.constraint] || 'Hubo un error inténtalo de nuevo';
    throw new HttpException(message, status);
  }
}

const ConstraintError = {
  // user
  [UNIQUE_ACCOUNT_EMAIL]: 'El correo electrónico ya está registrado',
  // interactions
  [UNIQUE_USER_LESSON_INTERACTION]: 'La interacción ya fue registrada',
  [UNIQUE_USER_RESOURCE_INTERACTION]: 'La interacción ya fue registrada',
  [UNIQUE_USER_GLOSSARY_INTERACTION]: 'La interacción ya fue registrada',
  [UNIQUE_USER_EVALUATION_INTERACTION]: 'La interacción ya fue registrada',
  // weekly logs
  [UNIQUE_USER_REGISTER]: 'No se puede registrar dos veces en el mismo día',
};
