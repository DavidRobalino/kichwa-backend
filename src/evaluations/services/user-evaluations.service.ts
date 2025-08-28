// Este código maneja las evaluaciones de los estudiantes en un curso. Proporciona servicios para:
// 1. `findEvaluationByStudent`: Obtiene las evaluaciones de un estudiante en un curso específico, asegurándose de que el usuario tenga permisos sobre el curso.
// 2. `findFeedbackById`: Recupera el feedback de una evaluación por su ID y el ID de la evaluación del estudiante.
// 3. `createAttempt`: Permite que un estudiante intente una evaluación, validando que tenga permisos sobre el curso, guardando las respuestas del estudiante y calculando la puntuación. Si el puntaje es suficiente (14 o más), desbloquea la siguiente lección del curso. Además, gestiona interacciones del usuario y guarda las respuestas del estudiante en una transacción atómica para asegurar la consistencia de los datos.
// Utiliza transacciones para asegurar que todas las operaciones de la base de datos se realicen correctamente o se reviertan en caso de error.

import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, MoreThan, Repository } from 'typeorm';

import { ResponseClient } from 'src/common/types/ResponseClient';
import { Lesson } from 'src/lessons/entities/Lesson.entity';
import { UserLesson } from 'src/users/entities/UserLesson.entity';
import { CheckEvaluationAnswersUtils } from 'src/utils/CheckEvaluationAnswers.util';
import { CreateUserEvaluationDto } from '../dtos/user-evaluation.dto';
import { Evaluation } from '../entities/Evaluation.entity';
import { StudentAnswer } from '../entities/StudentAnswer.entity';
import { UserEvaluation } from '../entities/UserEvaluation.entity';
import {
  ActionType,
  UserInteraction,
} from 'src/users/entities/UserInteraction.entity';
import { StudentEvaluationsView } from '../views/StudentEvaluations.view.entity';

@Injectable()
export class UserEvaluationsService {
  constructor(
    @InjectRepository(Lesson) private lessonRepo: Repository<Lesson>,
    @InjectRepository(Evaluation)
    private evaluationRepo: Repository<Evaluation>,
    @InjectRepository(UserEvaluation)
    private userEvalRepo: Repository<UserEvaluation>,
    @InjectRepository(StudentAnswer)
    private studentAnswerRepo: Repository<StudentAnswer>,
    @InjectRepository(StudentEvaluationsView)
    private studentEvaluationRepo: Repository<StudentEvaluationsView>,
    private connection: DataSource,
  ) {}

  private async findNextLesson(lessonId: number) {
    const lesson = await this.lessonRepo.findOne({ where: { id: lessonId } });
    const lessons = await this.lessonRepo.find({
      where: {
        courseId: lesson.courseId,
        isDraft: false,
        order: MoreThan(lesson.order),
      },
      order: { order: 'ASC' },
    });
    return lessons.length === 0 ? null : lessons[0];
  }

  async findEvaluationByStudent(
    userId: number,
    courseId: number,
    studentId: number,
  ) {
    // validamos que el usuario sea el "pertenezca" del curso
    const lesson = await this.lessonRepo.findOne({
      where: {
        courseId,
        course: { courseUsers: { userId, isTeacher: true } },
      },
      relations: ['course', 'course.courseUsers'],
    });
    if (!lesson) {
      return ResponseClient.failed(
        'No tienes permisos sobre este curso',
        HttpStatus.BAD_REQUEST,
      );
    }
    const evaluations = await this.studentEvaluationRepo.find({
      where: { userId: studentId, courseId },
    });
    return ResponseClient.success(evaluations);
  }

  async findFeedbackById(evaluationId: number, userEvaluationId: number) {
    const feedback = await this.userEvalRepo.findOne({
      where: { id: userEvaluationId, evaluationId },
      relations: ['studentAnswers'],
    });
    if (!feedback) {
      return ResponseClient.success(
        'No existe la prueba que buscas',
        HttpStatus.NOT_FOUND,
      );
    }
    return ResponseClient.success(feedback);
  }

  async createAttempt(
    userId: number,
    evaluationId: number,
    data: CreateUserEvaluationDto,
  ) {
    // validamos que el usuario "pertenezca" del curso
    const lesson = await this.lessonRepo.findOne({
      where: {
        id: data.lessonId,
        course: { courseUsers: { userId } },
      },
      relations: ['course', 'course.courseUsers'],
    });
    if (!lesson) {
      return ResponseClient.failed(
        'No tienes permisos sobre este curso',
        HttpStatus.BAD_REQUEST,
      );
    }
    const evaluation = await this.evaluationRepo.findOne({
      where: { id: evaluationId },
      relations: ['questions'],
    });
    if (!evaluation) {
      return ResponseClient.failed(
        'La evaluación ha sido actualizada, reinicia la aplicación y continua',
        HttpStatus.BAD_REQUEST,
      );
    }
    // instanced the transaction
    const transaction = this.connection.createQueryRunner();
    await transaction.connect();
    await transaction.startTransaction();
    const newAttempt = this.userEvalRepo.create(data);
    this.userEvalRepo.merge(newAttempt, { userId, evaluationId });
    // check answers
    const util = new CheckEvaluationAnswersUtils();
    const studentAnswers = util.checkAnswers(
      data.answers,
      evaluation.questions,
    );
    // update score
    const score = util.calculateScore(studentAnswers);
    this.userEvalRepo.merge(newAttempt, { score });
    try {
      const savedAttempt = await transaction.manager.save(newAttempt);
      this.userEvalRepo.merge(newAttempt, savedAttempt);
      // save answers
      const aux = studentAnswers.map((aux) =>
        this.studentAnswerRepo.create({
          ...aux,
          studentEvaluationId: savedAttempt.id,
        }),
      );
      await transaction.manager.save(aux);
      // unlock next lesson
      if (score >= 14) {
        await transaction.manager.update(
          UserLesson,
          { userId, lessonId: data.lessonId },
          { completedAt: 'NOW()' },
        );
        // check evaluation register
        const userInteraction = await transaction.manager.findOne(
          UserInteraction,
          {
            where: {
              userId,
              evaluationId,
              type: ActionType.COMPLETE_EVALUATION,
            },
          },
        );
        if (!userInteraction) {
          await transaction.manager.save(UserInteraction, {
            userId,
            evaluationId,
            type: ActionType.COMPLETE_EVALUATION,
          });
        }
        const next = await this.findNextLesson(data.lessonId);
        if (next) {
          await transaction.manager.save(UserLesson, {
            userId,
            lessonId: next.id,
            isUnlocked: true,
          });
        }
      }
      await transaction.commitTransaction();
    } catch (error) {
      console.log(error);
      await transaction.rollbackTransaction();
      return ResponseClient.failed(error.message, HttpStatus.BAD_REQUEST);
    } finally {
      await transaction.release();
    }
    return ResponseClient.success(newAttempt);
  }
}
