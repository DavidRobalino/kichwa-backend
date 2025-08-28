// Este archivo define dos clases DTO para gestionar la información del perfil de usuario.
// - `ProfileDto`: Define la estructura básica del perfil de usuario, que incluye el nombre, apellido, correo electrónico (convertido a minúsculas y sin espacios adicionales) y nombre de usuario, con validaciones para asegurar que cada campo sea una cadena no vacía o un correo electrónico válido.
// - `UpdateProfileDto`: Extiende `ProfileDto` usando `PartialType` de NestJS, lo que permite que los campos sean opcionales para la actualización del perfil, permitiendo modificar solo algunos de los campos del perfil.

import { PartialType } from '@nestjs/mapped-types';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

class ProfileDto {
  @IsString()
  @IsNotEmpty()
  readonly firstName: string;

  @IsString()
  @IsNotEmpty()
  readonly lastName: string;

  @IsEmail()
  @IsString()
  @Transform((p) => p.value.toLowerCase().trim())
  readonly email: string;

  @IsString()
  @IsNotEmpty()
  readonly username: string;
}

export class UpdateProfileDto extends PartialType(ProfileDto) {}
