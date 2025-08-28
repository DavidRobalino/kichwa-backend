// Este código define el módulo `EvaluationsModule` en una aplicación NestJS. Este módulo gestiona las evaluaciones de los estudiantes e incluye:
// 1. **Imports**: Utiliza `TypeOrmModule` para importar entidades relacionadas con evaluaciones, como `Evaluation`, `Question`, `StudentAnswer`, `UserEvaluation`, `Lesson` y `StudentEvaluationsView`. Estas entidades están relacionadas con las evaluaciones y los estudiantes.
// 2. **Controladores**: El módulo incluye el controlador `EvaluationsController`, que maneja las solicitudes HTTP relacionadas con las evaluaciones.
// 3. **Proveedores**: Define los servicios `EvaluationsService` y `UserEvaluationsService`, los cuales proporcionan la lógica de negocio para manejar las evaluaciones y la interacción con la base de datos.
// El propósito de este módulo es centralizar toda la funcionalidad y operaciones relacionadas con las evaluaciones de los estudiantes en la aplicación.

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Lesson } from 'src/lessons/entities/Lesson.entity';
import { EvaluationsController } from './controllers/evaluations.controller';
import { Evaluation } from './entities/Evaluation.entity';
import { Question } from './entities/Question.entity';
import { StudentAnswer } from './entities/StudentAnswer.entity';
import { UserEvaluation } from './entities/UserEvaluation.entity';
import { EvaluationsService } from './services/evaluations.service';
import { UserEvaluationsService } from './services/user-evaluations.service';
import { StudentEvaluationsView } from './views/StudentEvaluations.view.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Evaluation,
      Question,
      StudentAnswer,
      UserEvaluation,
      Lesson,
      StudentEvaluationsView,
    ]),
  ],
  controllers: [EvaluationsController],
  providers: [EvaluationsService, UserEvaluationsService],
})
export class EvaluationsModule {}
