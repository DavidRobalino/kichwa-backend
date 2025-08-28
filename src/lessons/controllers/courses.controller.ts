// Este código define el controlador `CoursesController` en una aplicación NestJS, encargado de manejar las solicitudes relacionadas con los cursos.
// 1. **Métodos del controlador**:
//    - **`findAll`**: Este método permite a los usuarios con los roles `TEACHER` o `STUDENT` obtener todos los cursos relacionados con ellos. Utiliza el `user.sub` del token JWT para recuperar la información del usuario y obtener sus cursos.
//    - **`findStudentsByCourse`**: Permite a los usuarios con el rol `TEACHER` obtener los estudiantes inscritos en un curso específico. Recibe un `courseId` como parámetro y el `user.sub` para verificar el acceso.
//    - **`create`**: Los usuarios con el rol `TEACHER` pueden crear un curso nuevo. Recibe un `CreateCourseDto`, junto con un archivo (opcional) que puede estar asociado al curso. El archivo es manejado por el decorador `@ApiFile()`.
//    - **`joinCourse`**: Permite a los usuarios con los roles `TEACHER` o `STUDENT` unirse a un curso mediante el envío de un `RegisterCourseDto`. Recupera la información del usuario desde el token JWT para registrar al estudiante o profesor en el curso.
//    - **`update`**: Los usuarios con el rol `TEACHER` pueden actualizar un curso existente. Recibe un `courseId` como parámetro, junto con un `UpdateCourseDto` para modificar los datos del curso. También permite subir un archivo relacionado al curso mediante `@ApiFile()`.
// 2. **Seguridad y autorización**:
//    - Utiliza los guardias `ApiKeyGuard`, `JwtAuthGuard`, y `RolesGuard` para proteger las rutas, asegurando que solo los usuarios autenticados y con los roles correctos puedan acceder a las acciones.
// 3. **Propósito**: Este controlador gestiona la creación, obtención, actualización y registro de cursos en una plataforma educativa, con control de acceso basado en roles.

import {
  Body,
  Controller,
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
import {
  CreateCourseDto,
  RegisterCourseDto,
  UpdateCourseDto,
} from '../dtos/course.dto';
import { CoursesService } from '../services/courses.service';

@UseGuards(ApiKeyGuard, JwtAuthGuard, RolesGuard)
@Controller('courses')
export class CoursesController {
  constructor(private courseService: CoursesService) {}

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Get('my-courses')
  findAll(@Req() req: Request) {
    const user = req.user as PayloadToken;
    return this.courseService.findMyCourses(user.sub);
  }

  @Roles(RoleEnum.TEACHER)
  @Get(':id/students')
  findStudentsByCourse(
    @Req() req: Request,
    @Param('id', ParseIntPipe) courseId: number,
  ) {
    const user = req.user as PayloadToken;
    return this.courseService.findStudentsByCourse(user.sub, courseId);
  }

  @Roles(RoleEnum.TEACHER)
  @ApiFile()
  @Post()
  create(
    @Req() req: Request,
    @Body() payload: CreateCourseDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const user = req.user as PayloadToken;
    // user ->
    // id del usuario -> que esta realizando la petición
    // roles del usuario
    return this.courseService.create(payload, user.sub, file);
  }

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Post('join-course')
  joinCourse(@Req() req: Request, @Body() payload: RegisterCourseDto) {
    const user = req.user as PayloadToken; // recuperamos la información de quien realiza la petición
    return this.courseService.joinCourse(user.sub, payload);
  }

  @Roles(RoleEnum.TEACHER)
  @ApiFile()
  @Put(':id') // :algo -> param //
  update(
    @Req() req: Request,
    @Param('id', ParseIntPipe) courseId: number,
    @Body() payload: UpdateCourseDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const user = req.user as PayloadToken;
    return this.courseService.update(courseId, payload, user.sub, file);
  }
}
