import { IsNotEmpty, IsString, IsEmail } from 'class-validator';

export class EmailDto {
  @IsEmail()
  @IsString()
  @IsNotEmpty()
  readonly email: string;
}
