// Definición de DTOs (Data Transfer Objects) para el manejo de glosarios en una aplicación NestJS.
// Estos DTOs se utilizan para validar y estructurar los datos en las solicitudes HTTP relacionadas con los glosarios.

// - ContentDto: Representa un objeto de contenido con términos en kichwa y español, asegurando que ambos sean cadenas no vacías.
// - CreateGlossaryDto: Define la estructura para la creación de un glosario, incluyendo:
//   - Un título obligatorio.
//   - Una lista de contenidos validada, asegurando que sea un array no vacío de objetos ContentDto.
// - UpdateGlossaryDto: Extiende CreateGlossaryDto usando PartialType, 
//   lo que permite actualizar parcialmente un glosario con campos opcionales.

import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsNotEmpty,
  IsString,
  ValidateNested,
} from 'class-validator';

class ContentDto {
  @IsString()
  @IsNotEmpty()
  kichwa: string;

  @IsString()
  @IsNotEmpty()
  spanish: string;
}

export class CreateGlossaryDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @ValidateNested({ each: true })
  @IsArray()
  @ArrayNotEmpty()
  @IsNotEmpty()
  @Type(() => ContentDto)
  content: ContentDto[];
}

export class UpdateGlossaryDto extends PartialType(CreateGlossaryDto) {}
