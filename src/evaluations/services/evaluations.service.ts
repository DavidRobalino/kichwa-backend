// Este código define el servicio de Evaluaciones que maneja la creación, actualización y obtención de evaluaciones dentro de un sistema educativo. 
// Incluye métodos para:
// 1. `findById`: Recuperar una evaluación por ID, lección y usuario. Permite barajar las preguntas si se solicita.
// 2. `create`: Crear una nueva evaluación para una lección, asegurándose de que el usuario tenga permisos de docente. Utiliza una transacción para asegurar que tanto la evaluación como las preguntas asociadas se guarden correctamente.
// 3. `update`: Actualizar una evaluación existente, verificando que el usuario sea el dueño del curso y gestionando la adición o eliminación de preguntas asociadas a la evaluación, todo dentro de una transacción para garantizar la consistencia de los datos.
// La lógica utiliza transacciones para asegurar que todas las operaciones de la base de datos se realicen de manera atómica.

import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { ResponseClient } from 'src/common/types/ResponseClient';
import { Lesson } from 'src/lessons/entities/Lesson.entity';
import {
  CreateEvaluationDto,
  UpdateEvaluationDto,
} from '../dtos/evaluation.dto';
import { Evaluation } from '../entities/Evaluation.entity';
import { Question } from '../entities/Question.entity';
import { ShuffledEvaluationUtils } from 'src/utils/ShuffledEvaluation.util';
import { GlobalUtils } from 'src/utils/Global.utils';

@Injectable()
export class EvaluationsService {
  constructor(
    @InjectRepository(Lesson) private lessonRepo: Repository<Lesson>,
    @InjectRepository(Evaluation)
    private evaluationRepo: Repository<Evaluation>,
    @InjectRepository(Question)
    private questionsRepo: Repository<Question>,
    private connection: DataSource,
  ) {}

  async findById(
    userId: number,
    evaluationId: number,
    lessonId: number,
    shuffled = false,
  ) {
    const evaluation = await this.evaluationRepo.findOne({
      where: {
        id: evaluationId,
        lessonId,
        lesson: { course: { courseUsers: { userId } } },
      },
      relations: [
        'questions',
        'lesson',
        'lesson.course',
        'lesson.course.courseUsers',
      ],
    });
    if (!evaluation) {
      return ResponseClient.failed(
        'No existe la evaluación que buscas',
        HttpStatus.NOT_FOUND,
      );
    }
    delete evaluation.lesson;
    if (shuffled) {
      return ResponseClient.success(
        ShuffledEvaluationUtils.shuffle(evaluation),
      );
    }
    return ResponseClient.success(evaluation);
  }

  async create(userId: number, data: CreateEvaluationDto) {
    // validamos que el usuario sea el "dueño" del curso
    const lesson = await this.lessonRepo.findOne({
      where: {
        id: data.lessonId,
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
    // instanced the transaction
    const transaction = this.connection.createQueryRunner();
    await transaction.connect();
    await transaction.startTransaction();
    const newEvaluation = this.evaluationRepo.create({
      lessonId: data.lessonId,
      title: 'evaluation',
      description: 'here',
    });
    try {
      const aux = await transaction.manager.save(newEvaluation); // escritura superficial (id de la evaluación)
      this.evaluationRepo.merge(newEvaluation, { id: aux.id });
      const questions = data.questions.map((question) =>
        this.questionsRepo.create({ ...question, evaluationId: aux.id }),
      );
      await transaction.manager.save(questions);
      await transaction.commitTransaction();
    } catch (error) {
      console.log(error);
      await transaction.rollbackTransaction();
      return ResponseClient.failed(error.message, HttpStatus.BAD_REQUEST);
    } finally {
      await transaction.release();
    }
    return ResponseClient.success(newEvaluation);
  }

  async update(
    userId: number,
    evaluationId: number,
    data: UpdateEvaluationDto,
  ) {
    // validamos que el usuario sea el "dueño" del curso
    const lesson = await this.lessonRepo.findOne({
      where: {
        id: data.lessonId,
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
    const evaluation = await this.evaluationRepo.findOne({
      where: { id: evaluationId },
      relations: ['questions'],
    });
    if (!evaluation) {
      return ResponseClient.failed(
        'No existe la evaluación que buscas',
        HttpStatus.BAD_REQUEST,
      );
    }
    const removedQuestions = GlobalUtils.diffFromFirstArray(
      evaluation.questions.map((q) => Number(q.id)),
      data.questions.map((q) => Number(q.id)),
    );
    // instanced the transaction
    const transaction = this.connection.createQueryRunner();
    await transaction.connect();
    await transaction.startTransaction();
    try {
      for (let index = 0; index < data.questions.length; index++) {
        const question = data.questions[index];
        if (question.id) {
          await transaction.manager.update(
            Question,
            { id: question.id, evaluationId },
            question,
          );
        } else {
          const newQuestion = this.questionsRepo.create({
            ...question,
            evaluationId,
          });
          await transaction.manager.save(newQuestion);
        }
      }
      // remove questions
      if (removedQuestions.length > 0) {
        for (let i = 0; i < removedQuestions.length; i++) {
          const questionId = removedQuestions[i];
          await transaction.manager.delete(Question, {
            id: questionId,
            evaluationId,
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
    return ResponseClient.success(evaluation);
  }
}
