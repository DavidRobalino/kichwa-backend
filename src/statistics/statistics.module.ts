// Este módulo de NestJS está encargado de gestionar estadísticas relacionadas con los estudiantes.
// Importa varias vistas de la base de datos que contienen información sobre el progreso, logros, notas, y actividades de los estudiantes,
// y las expone a través de un controlador (StatisticsController) y un servicio (StatisticsService).
// Se utiliza TypeOrmModule para integrar las entidades de las vistas con la base de datos.

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { StatisticsController } from './controllers/statistics.controller';
import { StatisticsService } from './services/statistics.service';
import { AnswerHitsFailuresView } from './views/AnswerHitsFailures.view.entity';
import { EvaluationScoresView } from './views/EvaluationScores.view.entity';
import { JoinedStudentsNotesView } from './views/JoinedStudentsNotes.view.entity';
import { StudentBadgesView } from './views/StudentBadges.view.entity';
import { StudentProgressView } from './views/StudentProgress.view.entity';
import { StudentWeeklyLogsView } from './views/StudentWeeklyLogs.view.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      StudentProgressView,
      StudentBadgesView,
      StudentWeeklyLogsView,
      JoinedStudentsNotesView,
      EvaluationScoresView,
      AnswerHitsFailuresView,
    ]),
  ],
  controllers: [StatisticsController],
  providers: [StatisticsService],
})
export class StatisticsModule {}
