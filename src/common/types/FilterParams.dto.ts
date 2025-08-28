import {
  IsBoolean,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class FilterParamsDto {
  @IsOptional()
  @Min(1)
  readonly page: number;

  @IsOptional()
  @IsPositive()
  readonly limit: number;

  @IsOptional()
  @IsString()
  readonly q?: string;

  @IsOptional()
  @IsBoolean()
  readonly withDeletes?: string;
}
