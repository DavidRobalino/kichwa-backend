// Este código define varios DTOs (Data Transfer Objects) en NestJS para gestionar las lecciones de un curso.
// - `CreateLessonDto`: Se usa para crear una nueva lección, requiriendo un `courseId`, `title`, `description` y opcionalmente un `order`.
// - `UpdateLessonDto`: Extiende `CreateLessonDto`, permitiendo actualizaciones parciales de una lección.
// - `PublishLessonDto`: Se usa para publicar o marcar una lección como borrador mediante el booleano `isDraft`.
// - `SortLessonsDto`: Representa la estructura de un objeto para reordenar lecciones, asociando `lessonId` con `order`.
// - `OrderLessonsDto`: Se usa para cambiar el orden de múltiples lecciones dentro de un curso, recibiendo un `courseId` y un array de `SortLessonsDto`.

import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class CreateLessonDto {
  @IsNumber()
  @IsNotEmpty()
  courseId: number;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNumber()
  @IsOptional()
  order: number;
}

export class UpdateLessonDto extends PartialType(CreateLessonDto) {}

export class PublishLessonDto {
  @IsBoolean()
  @IsNotEmpty()
  isDraft: boolean;
}

class SortLessonsDto {
  @IsNumber()
  @IsNotEmpty()
  lessonId: number;

  @IsNumber()
  @IsNotEmpty()
  order: number;
}

export class OrderLessonsDto {
  @IsNumber()
  @IsNotEmpty()
  courseId: number;

  @ValidateNested({ each: true })
  @IsArray()
  @ArrayNotEmpty()
  @IsNotEmpty()
  @Type(() => SortLessonsDto)
  lessons: SortLessonsDto[];
}
