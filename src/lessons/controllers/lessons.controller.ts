// Controlador de lecciones en una aplicación NestJS
// Este controlador maneja las operaciones CRUD (Crear, Leer, Actualizar y Eliminar) 
// para lecciones, contenidos y recursos dentro de un curso. 

// - Protegido por guardias de autenticación y roles, asegurando que solo usuarios 
//   autorizados (profesores y estudiantes) accedan a ciertas rutas.
// - Los profesores pueden crear, actualizar, ordenar y eliminar lecciones, contenidos y recursos.
// - Los estudiantes pueden consultar lecciones y contenidos.
// - Se utilizan decoradores como @Roles para definir permisos y @ApiFile/@PdfFile 
//   para manejar subida de archivos.
// - La información del usuario autenticado se obtiene desde el token JWT y se usa 
//   para filtrar y gestionar los recursos accesibles.

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Req,
  UploadedFile,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';

import { Roles } from 'src/auth/decorators/roles.decorator';
import { ApiKeyGuard } from 'src/auth/guards/api-key.guard';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { RoleEnum } from 'src/auth/models/roles.model';
import { PayloadToken } from 'src/auth/models/token.model';
import { ApiFile } from 'src/files/decorators/api-file.decorator';
import { PdfFile } from 'src/files/decorators/pdf-file.decorator';
import { CreateGlossaryDto, UpdateGlossaryDto } from '../dtos/glossary.dto';
import {
  CreateLessonDto,
  OrderLessonsDto,
  PublishLessonDto,
  UpdateLessonDto,
} from '../dtos/lesson.dto';
import { CreateResourceDto, UpdateResourceDto } from '../dtos/resource.dto';
import { GlossariesService } from '../services/glossaries.service';
import { LessonsService } from '../services/lessons.service';
import { ResourcesService } from '../services/resources.service';

@UseGuards(ApiKeyGuard, JwtAuthGuard, RolesGuard)
@Controller('lessons')
export class LessonsController {
  constructor(
    private lessonsService: LessonsService,
    private glossaryService: GlossariesService,
    private resourceService: ResourcesService,
  ) {}

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Get('by-course/:id')
  findAll(@Param('id', ParseIntPipe) courseId: number, @Req() req: Request) {
    const user = req.user as PayloadToken;
    const isTeacher = user.roles.includes(RoleEnum.TEACHER);
    return this.lessonsService.findLessonsByCourse(
      courseId,
      user.sub,
      isTeacher,
    );
  }

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Get(':id/contents/:contentId')
  findContents(
    @Param('id', ParseIntPipe) lessonId: number,
    @Param('contentId', ParseIntPipe) contentId: number,
    @Req() req: Request,
  ) {
    const user = req.user as PayloadToken;
    return this.glossaryService.findById(user.sub, lessonId, contentId);
  }

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Get(':id')
  findById(@Param('id', ParseIntPipe) lessonId: number, @Req() req: Request) {
    const user = req.user as PayloadToken;
    return this.lessonsService.findById(lessonId, user.sub);
  }

  @Roles(RoleEnum.TEACHER)
  @ApiFile()
  @Post()
  create(
    @Req() req: Request,
    @Body() payload: CreateLessonDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const user = req.user as PayloadToken;
    return this.lessonsService.create(payload, user.sub, file);
  }

  @Roles(RoleEnum.TEACHER)
  @Post(':id/contents')
  createContent(
    @Req() req: Request,
    @Body() payload: CreateGlossaryDto,
    @Param('id', ParseIntPipe) lessonId: number,
  ) {
    const user = req.user as PayloadToken;
    return this.glossaryService.create(lessonId, payload, user.sub);
  }

  @Roles(RoleEnum.TEACHER)
  @PdfFile()
  @Post(':id/resources')
  createResource(
    @Req() req: Request,
    @Body() payload: CreateResourceDto,
    @Param('id', ParseIntPipe) lessonId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const user = req.user as PayloadToken;
    return this.resourceService.create(lessonId, payload, user.sub, file);
  }

  @Roles(RoleEnum.TEACHER)
  @Put('sort/by-course')
  sortLessons(@Req() req: Request, @Body() payload: OrderLessonsDto) {
    const user = req.user as PayloadToken;
    return this.lessonsService.sort(user.sub, payload);
  }

  @Roles(RoleEnum.TEACHER)
  @Put(':id/contents/:contentId')
  updateContent(
    @Param('id', ParseIntPipe) lessonId: number,
    @Param('contentId', ParseIntPipe) contentId: number,
    @Req() req: Request,
    @Body() payload: UpdateGlossaryDto,
  ) {
    const user = req.user as PayloadToken;
    return this.glossaryService.update(lessonId, contentId, payload, user.sub);
  }

  @Roles(RoleEnum.TEACHER)
  @PdfFile()
  @Put(':id/resources/:resourceId')
  updateResource(
    @Param('id', ParseIntPipe) lessonId: number,
    @Param('resourceId', ParseIntPipe) resourceId: number,
    @Req() req: Request,
    @Body() payload: UpdateResourceDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const user = req.user as PayloadToken;
    return this.resourceService.update(
      lessonId,
      resourceId,
      payload,
      user.sub,
      file,
    );
  }

  @Roles(RoleEnum.TEACHER)
  @Put(':id/publish')
  publish(
    @Req() req: Request,
    @Param('id', ParseIntPipe) lessonId: number,
    @Body() payload: PublishLessonDto,
  ) {
    const user = req.user as PayloadToken;
    return this.lessonsService.publish(lessonId, payload, user.sub);
  }

  @Roles(RoleEnum.TEACHER)
  @ApiFile()
  @Put(':id')
  update(
    @Req() req: Request,
    @Param('id', ParseIntPipe) lessonId: number,
    @Body() payload: UpdateLessonDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const user = req.user as PayloadToken;
    return this.lessonsService.update(lessonId, payload, user.sub, file);
  }

  @Roles(RoleEnum.TEACHER)
  @Delete(':id/contents/:contentId')
  removeContent(
    @Param('id', ParseIntPipe) lessonId: number,
    @Param('contentId', ParseIntPipe) contentId: number,
    @Req() req: Request,
  ) {
    const user = req.user as PayloadToken;
    return this.glossaryService.delete(lessonId, contentId, user.sub);
  }

  @Roles(RoleEnum.TEACHER)
  @Delete(':id/resources/:resourceId')
  removeResource(
    @Param('id', ParseIntPipe) lessonId: number,
    @Param('resourceId', ParseIntPipe) resourceId: number,
    @Req() req: Request,
  ) {
    const user = req.user as PayloadToken;
    return this.resourceService.delete(lessonId, resourceId, user.sub);
  }

  @Roles(RoleEnum.TEACHER)
  @Delete(':id')
  remove(@Req() req: Request, @Param('id', ParseIntPipe) lessonId: number) {
    const user = req.user as PayloadToken;
    return this.lessonsService.remove(lessonId, user.sub);
  }
}
