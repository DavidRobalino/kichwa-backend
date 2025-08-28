import { PartialType } from '@nestjs/mapped-types';
import { plainToClass, Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  readonly firstName: string;

  @IsString()
  @IsNotEmpty()
  readonly lastName: string;

  @IsString()
  @IsNotEmpty()
  readonly username: string;
}

class UpdateUserDto extends PartialType(CreateUserDto) {}

class UpdateAccountDto {
  @IsEmail()
  @IsString()
  @Transform((p) => p.value.toLowerCase().trim())
  @IsOptional()
  readonly email: string;

  @IsString()
  @IsOptional()
  password: string;

  @IsBoolean()
  @IsOptional()
  readonly isActive: boolean;
}

export class CreateUserAccountDto {
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsBoolean()
  @IsOptional()
  isTeacher: boolean;

  @IsString()
  @IsNotEmpty()
  username: string;
}

export class UpdateUserAccountDto {
  @Transform((p) => plainToClass(UpdateUserDto, JSON.parse(p.value)), {
    toClassOnly: true,
  })
  @ValidateNested({ each: true })
  @IsOptional()
  @Type(() => UpdateUserDto)
  user: UpdateUserDto;

  @Transform((p) => plainToClass(UpdateAccountDto, JSON.parse(p.value)), {
    toClassOnly: true,
  })
  @ValidateNested({ each: true })
  @IsOptional()
  @Type(() => UpdateAccountDto)
  account: UpdateAccountDto;
}
