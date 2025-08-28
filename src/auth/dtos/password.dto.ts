// Este código define dos clases de DTO (Data Transfer Object) para manejar la validación de datos relacionados con el cambio y actualización de contraseñas. 
// - 'ChangePasswordDto' tiene un solo campo 'password', que debe ser una cadena de texto no vacía.
// - 'UpdatePasswordDto' tiene dos campos: 'password' (la contraseña actual) y 'newPassword' (la nueva contraseña), ambos deben ser cadenas de texto no vacías.
// Ambas clases utilizan decoradores de 'class-validator' para garantizar que los campos sean cadenas de texto y no estén vacíos.

import { IsNotEmpty, IsString } from 'class-validator';

export class ChangePasswordDto {
  @IsString()
  @IsNotEmpty()
  readonly password: string;
}

export class UpdatePasswordDto {
  @IsString()
  @IsNotEmpty()
  readonly password: string;

  @IsString()
  @IsNotEmpty()
  readonly newPassword: string;
}
