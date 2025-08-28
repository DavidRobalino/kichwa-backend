// Este código define el servicio `CoursesService` en NestJS, encargado de gestionar los cursos y sus relaciones con los usuarios.
// - `findMyCourses`: Obtiene los cursos en los que está inscrito un usuario.
// - `findStudentsByCourse`: Obtiene la lista de estudiantes inscritos en un curso específico, validando permisos del usuario solicitante.
// - `create`: Crea un nuevo curso, permitiendo la carga de una imagen y la creación de lecciones predeterminadas, gestionado dentro de una transacción.
// - `update`: Permite actualizar la información de un curso si el usuario es el profesor del mismo.
// - `joinCourse`: Permite a un usuario inscribirse en un curso mediante un código de inscripción.

import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { ResponseClient } from 'src/common/types/ResponseClient';
import { PublicFilesService } from 'src/files/services/public-files.service';
import { CourseUser } from 'src/users/entities/CourseUser.entity';
import { User } from 'src/users/entities/User.entity';
import { HashIdsUtils } from 'src/utils/HashIds.util';
import {
  CreateCourseDto,
  RegisterCourseDto,
  UpdateCourseDto,
} from '../dtos/course.dto';
import { Course } from '../entities/Course.entity';
import { LessonsService } from './lessons.service';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course) private courseRepo: Repository<Course>,
    @InjectRepository(CourseUser)
    private courseUserRepo: Repository<CourseUser>,
    @InjectRepository(User) private userRepo: Repository<User>,
    private publicFilesService: PublicFilesService,
    private lessonService: LessonsService,
    private connection: DataSource,
  ) {}

  async findMyCourses(userId: number) {
    const courses = await this.courseRepo.find({
      where: { courseUsers: { userId } },
      relations: ['courseUsers', 'courseUsers.user'],
      relationLoadStrategy: 'query',
    });
    return ResponseClient.success(courses);
  }

  async findStudentsByCourse(userId: number, courseId: number) {
    const course = await this.courseRepo.findOne({
      where: { id: courseId, courseUsers: { userId, isTeacher: true } },
    });
    if (!course) {
      return ResponseClient.failed(
        'No tienes permisos sobre este curso',
        HttpStatus.FORBIDDEN,
      );
    }
    const students = await this.userRepo.find({
      where: [
        { courseUsers: { courseId } },
        {
          courseUsers: { courseId },
          userInteractions: [
            { lesson: { courseId, isDraft: false } },
            { evaluation: { lesson: { courseId, isDraft: false } } },
            { glossaries: { lesson: { courseId, isDraft: false } } },
            { resource: { lesson: { courseId, isDraft: false } } },
          ],
          userEvaluations: {
            evaluation: { lesson: { courseId, isDraft: false } },
          },
        },
      ],
      relations: [
        'courseUsers',
        'account',
        'userEvaluations',
        'userEvaluations.evaluation',
        'userEvaluations.evaluation.lesson',
        'userInteractions',
        'userInteractions.lesson',
        'userInteractions.evaluation',
        'userInteractions.evaluation.lesson',
        'userInteractions.glossaries',
        'userInteractions.glossaries.lesson',
        'userInteractions.resource',
        'userInteractions.resource.lesson',
      ],
      order: { userId: 'ASC' },
    });
    const courseData = await this.courseRepo.findOne({
      where: { id: courseId, lessons: { isDraft: false } },
      relations: ['lessons'],
    });
    const filteredStudents = students.map((student) => {
      const aux = student.userInteractions.filter((ui) => {
        if (ui.lesson) {
          return ui.lesson.courseId === courseId;
        }
        if (ui.evaluation) {
          return ui.evaluation.lesson?.courseId === courseId;
        }
        if (ui.glossaries) {
          return ui.glossaries.lesson?.courseId === courseId;
        }
        if (ui.resource) {
          return ui.resource.lesson?.courseId === courseId;
        }
        return false;
      });
      const aux1 = student.userEvaluations.filter((ue) => {
        if (ue.evaluation) {
          return ue.evaluation.lesson?.courseId === courseId;
        }
        return false;
      });
      return { ...student, userInteractions: aux, userEvaluations: aux1 };
    });
    return ResponseClient.success({
      totalLessons: courseData.lessons.length,
      students: filteredStudents,
    });
  }

  async create(
    data: CreateCourseDto,
    userId: number,
    file?: Express.Multer.File,
  ) {
    const publicFile = await this.publicFilesService.savePublicFile(file);
    // instanced the transaction
    const transaction = this.connection.createQueryRunner();
    await transaction.connect();
    await transaction.startTransaction();
    const newCourse = this.courseRepo.create(data);
    try {
      if (publicFile) {
        this.courseRepo.merge(newCourse, { picture: publicFile.url });
      }
      const auxCourse = await transaction.manager.save(newCourse);
      this.courseRepo.merge(newCourse, auxCourse);
      const newCourseUser = this.courseUserRepo.create({
        userId,
        courseId: auxCourse.id,
        isTeacher: true,
      });
      await transaction.manager.save(newCourseUser);
      if (data.withDefaultLessons) {
        await this.lessonService.createDefaultLessons(
          auxCourse.id,
          transaction,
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
    return ResponseClient.success(newCourse);
  }

  async update(
    courseId: number,
    data: UpdateCourseDto,
    userId: number,
    file?: Express.Multer.File,
  ) {
    const existsCourse = await this.courseRepo.findOne({
      where: { id: courseId, courseUsers: { userId, isTeacher: true } },
      relations: ['courseUsers'],
    });
    if (!existsCourse) {
      return ResponseClient.failed(
        'No existe el curso que buscas',
        HttpStatus.NOT_FOUND,
      );
    }
    const course = await this.courseRepo.findOne({ where: { id: courseId } });
    const publicFile = await this.publicFilesService.savePublicFile(file);
    this.courseRepo.merge(course, data);
    if (publicFile) {
      this.courseRepo.merge(course, { picture: publicFile.url });
    }
    try {
      await this.courseRepo.save(course);
    } catch (error) {
      console.log(error);
      return ResponseClient.failed(error.message, HttpStatus.BAD_REQUEST);
    }
    return ResponseClient.success(course);
  }

  async joinCourse(userId: number, data: RegisterCourseDto) {
    const code = HashIdsUtils.decode(data.codeCourse);
    if (code === null || code === undefined) {
      return ResponseClient.failed(
        'Código de curso invalido',
        HttpStatus.BAD_REQUEST,
      );
    }
    const student = await this.courseUserRepo.findOne({
      where: { courseId: code, userId: userId },
    });
    if (student) {
      return ResponseClient.failed(
        'El estudiante ya esta en este curso',
        HttpStatus.CONFLICT,
      );
    }
    const registerUserCourse = this.courseUserRepo.create({
      courseId: code,
      userId,
      isTeacher: false,
    });
    await this.courseUserRepo.save(registerUserCourse);
    return ResponseClient.success('Se unió al curso');
  }
}
