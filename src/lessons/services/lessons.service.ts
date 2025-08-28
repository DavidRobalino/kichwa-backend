// Servicio para gestionar lecciones en un curso dentro de una plataforma educativa. 
// Permite crear, actualizar, eliminar, publicar y ordenar lecciones. 
// También maneja la validación de permisos de usuario, asegurando que solo los profesores 
// puedan modificar las lecciones. Se integran recursos, glosarios y evaluaciones en cada lección. 
// Utiliza transacciones para garantizar la consistencia de datos al reordenar lecciones.

import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, QueryRunner, Repository } from 'typeorm';

import { ResponseClient } from 'src/common/types/ResponseClient';
import { PublicFilesService } from 'src/files/services/public-files.service';
import {
  CreateLessonDto,
  OrderLessonsDto,
  PublishLessonDto,
  UpdateLessonDto,
} from '../dtos/lesson.dto';
import { Course } from '../entities/Course.entity';
import { Lesson } from '../entities/Lesson.entity';
import { DefaultLessons } from '../utils/base-lessons/default-lessons';
import { Glossary } from '../entities/Glossary.entity';
import { Resource } from '../entities/Resource.entity';
import { Evaluation } from 'src/evaluations/entities/Evaluation.entity';
import { Question } from 'src/evaluations/entities/Question.entity';

@Injectable()
export class LessonsService {
  constructor(
    @InjectRepository(Lesson) private lessonRepo: Repository<Lesson>,
    @InjectRepository(Course) private courseRepo: Repository<Course>,
    private publicFilesService: PublicFilesService,
    private connection: DataSource,
  ) {}

  // validamos que el usuario sea el "dueño" del curso
  private async validateOwner(courseId: number, userId: number) {
    const course = await this.courseRepo.findOne({
      where: { id: courseId, courseUsers: { userId, isTeacher: true } },
      relations: ['courseUsers'],
    });
    if (!course) {
      return ResponseClient.failed(
        'No tienes permisos sobre este curso',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async findLessonsByCourse(
    courseId: number,
    userId: number,
    isTeacher: boolean,
  ) {
    // left joins
    const queryBuilder = this.lessonRepo
      .createQueryBuilder('lesson')
      .leftJoinAndSelect('lesson.course', 'course')
      .leftJoinAndSelect('course.courseUsers', 'courseUsers')
      .leftJoinAndSelect('lesson.resources', 'resources')
      .leftJoinAndSelect('lesson.glossaries', 'glossaries')
      .leftJoinAndSelect('lesson.evaluations', 'evaluations')
      .leftJoinAndSelect('evaluations.questions', 'questions');

    // wheres
    queryBuilder.where(
      `lesson.courseId = :courseId AND courseUsers.userId = :userId`,
      { courseId, userId },
    );
    // order
    queryBuilder.orderBy('lesson.order', 'ASC');
    if (!isTeacher) {
      queryBuilder
        .andWhere('lesson.isDraft = :isDraft', { isDraft: false })
        .leftJoinAndSelect(
          'lesson.userLesson',
          'userLesson',
          'userLesson.userId = :userId',
          { userId },
        )
        .leftJoinAndSelect('lesson.userInteractions', 'userInteractions')
        .leftJoinAndSelect(
          'evaluations.userEvaluations',
          'userEvaluations',
          'userEvaluations.userId = :userId',
          { userId },
        )
        .addOrderBy('userEvaluations.score', 'DESC');
    }
    // make query
    const lessons = await queryBuilder.getMany();
    return ResponseClient.success(lessons);
  }

  async findById(lessonId: number, userId: number) {
    // build the query
    const queryBuilder = this.lessonRepo
      .createQueryBuilder('lesson')
      .innerJoinAndSelect('lesson.course', 'course')
      .innerJoinAndSelect(
        'course.courseUsers',
        'courseUsers',
        'courseUsers.userId = :userId',
        { userId },
      )
      .leftJoinAndSelect(
        'lesson.userLesson',
        'userLesson',
        'userLesson.userId = :userId',
        { userId },
      )
      .leftJoinAndSelect('lesson.resources', 'resources')
      .leftJoinAndSelect('lesson.glossaries', 'glossaries')
      .leftJoinAndSelect('lesson.evaluations', 'evaluations')
      .leftJoinAndSelect(
        'evaluations.userEvaluations',
        'userEvaluations',
        'userEvaluations.userId = :userId',
        { userId },
      )
      .leftJoinAndSelect('userEvaluations.studentAnswers', 'studentAnswers')
      .leftJoinAndSelect('evaluations.questions', 'questions')
      .where('lesson.id = :lessonId', { lessonId })
      .orderBy('userEvaluations.score', 'DESC');

    const lesson = await queryBuilder.getOne();

    if (!lesson) {
      return ResponseClient.failed(
        'No existe la lección que buscas',
        HttpStatus.NOT_FOUND,
      );
    }
    return ResponseClient.success(lesson);
  }

  async create(
    data: CreateLessonDto,
    userId: number,
    file: Express.Multer.File,
  ) {
    await this.validateOwner(data.courseId, userId);
    if (!file) {
      return ResponseClient.failed(
        'Se necesita una imagen para la lección',
        HttpStatus.BAD_REQUEST,
      );
    }
    const { url } = await this.publicFilesService.savePublicFile(file);
    const newLesson = this.lessonRepo.create(data);
    this.lessonRepo.merge(newLesson, { picture: url });
    const aux = await this.lessonRepo.save(newLesson);
    this.lessonRepo.merge(newLesson, aux);
    return ResponseClient.success(newLesson);
  }

  async update(
    lessonId: number,
    data: UpdateLessonDto,
    userId: number,
    file: Express.Multer.File,
  ) {
    // validamos que el usuario sea el "dueño" del curso
    const lesson = await this.lessonRepo.findOne({
      where: {
        id: lessonId,
        course: { courseUsers: { userId, isTeacher: true } },
      },
      relations: ['course', 'course.courseUsers'],
    });
    if (!lesson) {
      return ResponseClient.failed(
        'No existe la lección que quieres actualizar',
        HttpStatus.BAD_REQUEST,
      );
    }
    if (file) {
      const { url } = await this.publicFilesService.savePublicFile(file);
      this.lessonRepo.merge(lesson, { picture: url });
    }
    this.lessonRepo.merge(lesson, data);
    await this.lessonRepo.save(lesson);
    return ResponseClient.success(lesson);
  }

  async remove(lessonId: number, userId: number) {
    // validamos que el usuario sea el "dueño" del curso
    const lesson = await this.lessonRepo.findOne({
      where: {
        id: lessonId,
        course: { courseUsers: { userId, isTeacher: true } },
      },
      relations: ['course', 'course.courseUsers'],
    });
    if (!lesson) {
      return ResponseClient.failed(
        'No existe la lección que quieres eliminar',
        HttpStatus.BAD_REQUEST,
      );
    }
    await this.lessonRepo.softRemove(lesson);
    return ResponseClient.success(lesson);
  }

  async publish(lessonId: number, data: PublishLessonDto, userId: number) {
    // validamos que el usuario sea el "dueño" del curso
    const lesson = await this.lessonRepo.findOne({
      where: {
        id: lessonId,
        course: { courseUsers: { userId, isTeacher: true } },
      },
      relations: [
        'course',
        'course.courseUsers',
        'resources',
        'glossaries',
        'evaluations',
        'evaluations.questions',
      ],
    });
    if (!lesson) {
      return ResponseClient.failed(
        'No existe la lección que quieres actualizar',
        HttpStatus.BAD_REQUEST,
      );
    }
    // validar si tiene al menos una lección
    if (!data.isDraft && lesson.glossaries.length === 0) {
      return ResponseClient.failed(
        'La lección debe tener al menos un contenido',
        HttpStatus.BAD_REQUEST,
      );
    }
    // validar si tiene al menos un recurso
    if (!data.isDraft && lesson.resources.length === 0) {
      return ResponseClient.failed(
        'La lección debe tener al menos un recurso',
        HttpStatus.BAD_REQUEST,
      );
    }
    // validar si tiene una pregunta la evaluación
    const notHaveEvaluation =
      lesson.evaluations.length === 0 ||
      (lesson.evaluations.length > 0 &&
        lesson.evaluations[0].questions.length === 0);
    if (!data.isDraft && notHaveEvaluation) {
      return ResponseClient.failed(
        'La lección debe tener una evaluación',
        HttpStatus.BAD_REQUEST,
      );
    }
    this.lessonRepo.merge(lesson, data);
    await this.lessonRepo.save(lesson);
    return ResponseClient.success(lesson);
  }

  async sort(userId: number, data: OrderLessonsDto) {
    await this.validateOwner(data.courseId, userId);
    // instanced the transaction
    const transaction = this.connection.createQueryRunner();
    await transaction.connect();
    await transaction.startTransaction();
    try {
      for (let index = 0; index < data.lessons.length; index++) {
        const lesson = data.lessons[index];
        await transaction.manager.update(
          Lesson,
          { id: lesson.lessonId },
          { order: lesson.order },
        );
      }
      await transaction.commitTransaction();
    } catch (error) {
      console.log(error);
      await transaction.rollbackTransaction();
      return ResponseClient.failed(error.message, HttpStatus.BAD_REQUEST);
    } finally {
      await transaction.release();
    }
    return ResponseClient.success('Orden de las lecciones actualizadas');
  }

  async createDefaultLessons(courseId: number, transaction: QueryRunner) {
    for (let i = 0; i < DefaultLessons.length; i++) {
      const {
        description,
        evaluations,
        glossaries,
        isDraft,
        order,
        picture,
        resources,
        title,
      } = DefaultLessons[i];
      // create lesson
      const newLesson = this.lessonRepo.create({
        title,
        order,
        isDraft,
        description,
        courseId,
        picture: this.publicFilesService.getBaseUrl(picture),
      });
      const auxLesson = await transaction.manager.save(newLesson);
      // create glossaries
      const newGlossaries = glossaries.map((g) =>
        transaction.manager.create(Glossary, {
          lessonId: auxLesson.id,
          content: g.content,
          title: g.title,
        }),
      );
      await transaction.manager.save(newGlossaries);
      // create resources
      const newResources = resources.map((r) =>
        transaction.manager.create(Resource, {
          lessonId: auxLesson.id,
          name: r.name,
          url: this.publicFilesService.getBaseUrl(r.url),
        }),
      );
      await transaction.manager.save(newResources);
      // create evaluation
      const newEvaluation = transaction.manager.create(Evaluation, {
        lessonId: auxLesson.id,
        title: evaluations[0].title,
        description: evaluations[0].description,
      });
      const auxEvaluation = await transaction.manager.save(newEvaluation);
      // create questions
      const newQuestions = evaluations[0].questions.map((q) =>
        transaction.manager.create(Question, {
          evaluationId: auxEvaluation.id,
          title: q.title,
          options: q.options,
          type: q.type,
        }),
      );
      await transaction.manager.save(newQuestions);
    }
  }
}
