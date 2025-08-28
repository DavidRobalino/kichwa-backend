// Servicio GlossariesService en NestJS para gestionar glosarios en lecciones.
//
// Este servicio permite realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) 
// sobre los glosarios asociados a las lecciones de un curso. 
// Cada operación incluye validaciones para asegurar que el usuario tenga permisos adecuados.
//
// Métodos principales:
// - findById: Busca un glosario específico dentro de una lección y curso al que pertenece el usuario.
// - create: Crea un nuevo glosario si el usuario es el profesor del curso.
// - update: Modifica un glosario existente si el usuario tiene permisos de docente.
// - delete: Elimina un glosario si el usuario tiene autorización.
//
// Utiliza TypeORM para interactuar con la base de datos y ResponseClient para estructurar las respuestas.

import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateGlossaryDto, UpdateGlossaryDto } from '../dtos/glossary.dto';
import { Glossary } from '../entities/Glossary.entity';
import { Lesson } from '../entities/Lesson.entity';
import { ResponseClient } from 'src/common/types/ResponseClient';

@Injectable()
export class GlossariesService {
  constructor(
    @InjectRepository(Glossary) private glossaryRepo: Repository<Glossary>,
    @InjectRepository(Lesson) private lessonRepo: Repository<Lesson>,
  ) {}

  async findById(userId: number, lessonId: number, contentId: number) {
    const glossary = await this.glossaryRepo.findOne({
      where: {
        id: contentId,
        lessonId,
        lesson: { course: { courseUsers: { userId } } },
      },
      relations: ['lesson', 'lesson.course', 'lesson.course.courseUsers'],
    });
    if (!glossary) {
      return ResponseClient.failed(
        'No existe el contenido que buscas',
        HttpStatus.BAD_REQUEST,
      );
    }
    return ResponseClient.success(glossary);
  }

  async create(lessonId: number, data: CreateGlossaryDto, userId: number) {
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
        'No tienes permisos sobre este curso',
        HttpStatus.BAD_REQUEST,
      );
    }
    const newGlossary = this.glossaryRepo.create(data);
    this.glossaryRepo.merge(newGlossary, { lessonId });
    await this.glossaryRepo.save(newGlossary);
    return ResponseClient.success(newGlossary);
  }

  async update(
    lessonId: number,
    contentId: number,
    data: UpdateGlossaryDto,
    userId: number,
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
        'No tienes permisos sobre este curso',
        HttpStatus.BAD_REQUEST,
      );
    }
    const glossary = await this.glossaryRepo.findOne({
      where: { id: contentId },
    });
    if (!glossary) {
      return ResponseClient.failed(
        'No existe el contenido que quieres actualizar',
        HttpStatus.BAD_REQUEST,
      );
    }
    this.glossaryRepo.merge(glossary, data);
    await this.glossaryRepo.save(glossary);
    return ResponseClient.success(glossary);
  }

  async delete(lessonId: number, contentId: number, userId: number) {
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
        'No tienes permisos sobre este curso',
        HttpStatus.BAD_REQUEST,
      );
    }
    const glossary = await this.glossaryRepo.findOne({
      where: { id: contentId },
    });
    if (!glossary) {
      return ResponseClient.failed(
        'No existe el contenido que quieres actualizar',
        HttpStatus.BAD_REQUEST,
      );
    }
    await this.glossaryRepo.remove(glossary);
    return ResponseClient.success(glossary);
  }
}
