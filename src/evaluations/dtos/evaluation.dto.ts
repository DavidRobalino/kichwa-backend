// Este código define los Data Transfer Objects (DTOs) utilizados para crear y actualizar evaluaciones en el sistema. Los DTOs incluyen:
// 1. CreateEvaluationDto: Contiene la información necesaria para crear una nueva evaluación, como el ID de la lección y una lista de preguntas. Cada pregunta incluye un título, tipo y opciones posibles.
// 2. UpdateEvaluationDto: Permite actualizar una evaluación existente y es una versión parcial del DTO de creación.
// Los DTOs utilizan decoradores de validación para asegurar que los datos sean correctos antes de ser procesados, como verificar si los campos son obligatorios, si los arrays no están vacíos y si las opciones de las preguntas son válidas.

import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

import { QuestionType } from '../entities/Question.entity';

class OptionDto {
  @IsString()
  @IsNotEmpty()
  text: string;

  @IsBoolean()
  @IsNotEmpty()
  isRight: boolean;
}

class QuestionDto {
  @IsNumber()
  @IsOptional()
  id: number;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsEnum(QuestionType)
  @IsNotEmpty()
  type: QuestionType;

  @ValidateNested({ each: true })
  @IsArray()
  @ArrayNotEmpty()
  @IsNotEmpty()
  @Type(() => OptionDto)
  options: OptionDto[];
}

export class CreateEvaluationDto {
  @IsNumber()
  @IsNotEmpty()
  lessonId: number;

  @ValidateNested({ each: true })
  @IsArray()
  @ArrayNotEmpty()
  @IsNotEmpty()
  @Type(() => QuestionDto)
  questions: QuestionDto[];
}

export class UpdateEvaluationDto extends PartialType(CreateEvaluationDto) {}
