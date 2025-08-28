// Este servicio maneja las consultas relacionadas con las estadísticas de los estudiantes, 
// como su progreso, insignias, registros semanales y el rendimiento en las evaluaciones. 
// Utiliza repositorios de vistas que agregan datos relacionados con los estudiantes y las evaluaciones 
// para proporcionar información sobre el progreso individual y las estadísticas por lección. 
// Los métodos devuelven respuestas estructuradas con éxito o error dependiendo de si se encuentran los datos solicitados.

import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ResponseClient } from 'src/common/types/ResponseClient';
import { AnswerHitsFailuresView } from '../views/AnswerHitsFailures.view.entity';
import { EvaluationScoresView } from '../views/EvaluationScores.view.entity';
import { JoinedStudentsNotesView } from '../views/JoinedStudentsNotes.view.entity';
import { StudentBadgesView } from '../views/StudentBadges.view.entity';
import { StudentProgressView } from '../views/StudentProgress.view.entity';
import { StudentWeeklyLogsView } from '../views/StudentWeeklyLogs.view.entity';

@Injectable()
export class StatisticsService {
  constructor(
    @InjectRepository(StudentProgressView)
    private studentProgressView: Repository<StudentProgressView>,
    @InjectRepository(StudentBadgesView)
    private studentBadgesView: Repository<StudentBadgesView>,
    @InjectRepository(StudentWeeklyLogsView)
    private studentWeeklyLogsView: Repository<StudentWeeklyLogsView>,
    @InjectRepository(JoinedStudentsNotesView)
    private joinedStudentsView: Repository<JoinedStudentsNotesView>,
    @InjectRepository(EvaluationScoresView)
    private evaluationScoresView: Repository<EvaluationScoresView>,
    @InjectRepository(AnswerHitsFailuresView)
    private answersHitsFailuresView: Repository<AnswerHitsFailuresView>,
  ) {}

  async findUserProgress(userId: number) {
    const staticUser = await this.studentProgressView.findOne({
      where: { userId },
    });
    if (!staticUser) {
      return ResponseClient.failed(
        'No existe el progreso',
        HttpStatus.NOT_FOUND,
      );
    }
    return ResponseClient.success(staticUser);
  }

  async findUserBadges(userId: number) {
    const userBadges = await this.studentBadgesView.findOne({
      where: { userId },
    });
    if (!userBadges) {
      return ResponseClient.failed(
        'No existe el progreso',
        HttpStatus.NOT_FOUND,
      );
    }
    return ResponseClient.success(userBadges);
  }

  async findUserWeeklyLogs(userId: number) {
    const userWeeklyLogs = await this.studentWeeklyLogsView.findOne({
      where: { userId },
    });
    if (!userWeeklyLogs) {
      return ResponseClient.failed(
        'No existe el progreso',
        HttpStatus.NOT_FOUND,
      );
    }
    return ResponseClient.success(userWeeklyLogs);
  }

  async findStudentsStatsByLesson(lessonId: number) {
    const joinedStudents = await this.joinedStudentsView.find({
      where: { lessonId },
    });
    const evaluationScores = await this.evaluationScoresView.findOne({
      where: { lessonId },
    });
    const answersHitsFailures = await this.answersHitsFailuresView.find({
      where: { lessonId },
      order: { questionId: 'ASC' },
    });
    const stats = { joinedStudents, evaluationScores, answersHitsFailures };
    return ResponseClient.success(stats);
  }
}
