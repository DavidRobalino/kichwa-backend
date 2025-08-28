// Este servicio gestiona la creación, actualización y eliminación de recursos asociados a lecciones en un curso. 
// Cada operación valida que el usuario tenga permisos como docente en el curso correspondiente. 
// Si no se proporcionan los datos necesarios (como un archivo al crear o actualizar un recurso), se devuelve un mensaje de error. 
// Al crear o actualizar un recurso, también se guarda el archivo asociado de manera pública y se actualiza la URL del recurso.

import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ResponseClient } from 'src/common/types/ResponseClient';
import { PublicFilesService } from 'src/files/services/public-files.service';
import { CreateResourceDto, UpdateResourceDto } from '../dtos/resource.dto';
import { Lesson } from '../entities/Lesson.entity';
import { Resource } from '../entities/Resource.entity';

@Injectable()
export class ResourcesService {
  constructor(
    @InjectRepository(Lesson) private lessonRepo: Repository<Lesson>,
    @InjectRepository(Resource) private resourceRepo: Repository<Resource>,
    private publicFilesService: PublicFilesService,
  ) {}

  async create(
    lessonId: number,
    data: CreateResourceDto,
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
        'No tienes permisos sobre este curso',
        HttpStatus.BAD_REQUEST,
      );
    }
    if (!file) {
      return ResponseClient.failed(
        'Debes adjuntar un archivo al recurso',
        HttpStatus.BAD_REQUEST,
      );
    }
    const newResource = this.resourceRepo.create(data);
    this.resourceRepo.merge(newResource, { lessonId });
    const { url } = await this.publicFilesService.savePublicFile(file);
    this.resourceRepo.merge(newResource, { url });
    await this.resourceRepo.save(newResource);
    return ResponseClient.success(newResource);
  }

  async update(
    lessonId: number,
    resourceId: number,
    data: UpdateResourceDto,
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
        'No tienes permisos sobre este curso',
        HttpStatus.BAD_REQUEST,
      );
    }
    const resource = await this.resourceRepo.findOne({
      where: { id: resourceId },
    });
    if (!resource) {
      return ResponseClient.failed(
        'No existe el recurso solicitado',
        HttpStatus.NOT_FOUND,
      );
    }
    this.resourceRepo.merge(resource, data);
    if (file) {
      const { url } = await this.publicFilesService.savePublicFile(file);
      this.resourceRepo.merge(resource, { url });
    }
    await this.resourceRepo.save(resource);
    return ResponseClient.success(resource);
  }

  async delete(lessonId: number, resourceId: number, userId: number) {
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
    const resource = await this.resourceRepo.findOne({
      where: { id: resourceId },
    });
    if (!resource) {
      return ResponseClient.failed(
        'No existe el recurso solicitado',
        HttpStatus.NOT_FOUND,
      );
    }
    await this.resourceRepo.remove(resource);
    return ResponseClient.success(resource);
  }
}
