// Este código define los Data Transfer Objects (DTOs) utilizados para manejar las respuestas de los estudiantes en una evaluación. Los DTOs incluyen:
// 1. AnswerOptionDto: Representa una opción de respuesta, con un texto y un valor booleano que indica si la opción fue seleccionada por el estudiante.
// 2. AnswerDto: Contiene la información sobre una pregunta y sus opciones de respuesta, incluyendo el ID y texto de la pregunta, el tipo de respuesta y las opciones disponibles.
// 3. CreateUserEvaluationDto: Define los datos necesarios para crear una evaluación de usuario, incluyendo el ID de la lección, el tiempo de inicio y fin, y las respuestas del estudiante a las preguntas de la evaluación.
// Los DTOs están validados con decoradores para asegurar que los datos sean válidos, como verificar que los campos sean obligatorios, las fechas sean correctas y las respuestas sean consistentes con los tipos definidos.

import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  ValidateNested,
} from 'class-validator';

import { StudentAnswerType } from '../entities/StudentAnswer.entity';

export class AnswerOptionDto {
  @IsString()
  @IsNotEmpty()
  text: string;

  @IsBoolean()
  @IsNotEmpty()
  isChoose: boolean;
}

export class AnswerDto {
  @IsNumber()
  @IsNotEmpty()
  questionId: number;

  @IsString()
  @IsNotEmpty()
  questionText: string;

  @IsString()
  @IsEnum(StudentAnswerType)
  @IsNotEmpty()
  type: StudentAnswerType;

  @ValidateNested({ each: true })
  @IsArray()
  @ArrayNotEmpty()
  @IsNotEmpty()
  @Type(() => AnswerOptionDto)
  options: AnswerOptionDto[];
}

export class CreateUserEvaluationDto {
  @IsNumber()
  @IsNotEmpty()
  lessonId: number;

  @IsDate()
  @IsNotEmpty()
  startTime: Date;

  @IsDate()
  @IsNotEmpty()
  endTime: Date;

  @ValidateNested({ each: true })
  @IsArray()
  @ArrayNotEmpty()
  @IsNotEmpty()
  @Type(() => AnswerDto)
  answers: AnswerDto[];
}
