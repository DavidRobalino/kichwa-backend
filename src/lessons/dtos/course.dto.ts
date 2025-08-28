// Definición de DTOs (Data Transfer Objects) para cursos en una aplicación NestJS
// Estos DTOs se utilizan para validar y estructurar los datos enviados en las solicitudes HTTP.

// - CreateCourseDto: Define los datos necesarios para crear un curso, 
//   asegurando que el nombre sea obligatorio y que la opción 'withDefaultLessons' sea booleana y opcional.
// - UpdateCourseDto: Extiende CreateCourseDto usando PartialType, 
//   lo que permite que todos sus campos sean opcionales al actualizar un curso.
// - RegisterCourseDto: Define la estructura para registrar un curso utilizando un código, 
//   asegurando que sea una cadena no vacía.

import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCourseDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsBoolean()
  @IsOptional()
  withDefaultLessons: boolean;
}

export class UpdateCourseDto extends PartialType(CreateCourseDto) {}

export class RegisterCourseDto {
  @IsString()
  @IsNotEmpty()
  codeCourse: string;
}
