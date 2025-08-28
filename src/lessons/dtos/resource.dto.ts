// Este código define DTOs (Data Transfer Objects) en NestJS para gestionar recursos.
// - `CreateResourceDto`: Se usa para crear un nuevo recurso, requiriendo un `name` que debe ser una cadena no vacía.
// - `UpdateResourceDto`: Extiende `CreateResourceDto`, permitiendo actualizaciones parciales de un recurso.

import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateResourceDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}

export class UpdateResourceDto extends PartialType(CreateResourceDto) {}
