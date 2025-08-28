// Este archivo define dos DTOs (Data Transfer Objects) para validar los datos en la creación de interacciones de usuario.
// - `CreateInteractionDto`: Define la estructura de los datos necesarios para crear una nueva interacción, incluyendo un identificador numérico (`id`) y un tipo de acción (`type`), que debe ser uno de los valores permitidos en el enum `ActionType`.
// - `DailyLogDto`: Define la estructura para los registros diarios, con un campo `registerAt` que debe ser una fecha válida.
// Ambos DTOs usan decoradores de `class-validator` para asegurar que los datos sean válidos antes de ser procesados.

import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';

import { ActionType } from '../entities/UserInteraction.entity';

export class CreateInteractionDto {
  @IsNumber()
  @IsNotEmpty()
  id: number;

  @IsString()
  @IsEnum(ActionType)
  @IsNotEmpty()
  type: ActionType;
}

export class DailyLogDto {
  @IsDate()
  @IsNotEmpty()
  registerAt: Date;
}
