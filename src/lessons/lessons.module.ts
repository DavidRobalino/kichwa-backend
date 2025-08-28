// Este módulo gestiona las lecciones dentro de un sistema educativo. 
// Incluye entidades como Cursos, Lecciones, Glosarios, Recursos y Usuarios relacionados con el curso.
// También proporciona servicios para manejar estas entidades y controladores para interactuar con ellas a través de rutas HTTP. 
// El módulo importa dependencias como el módulo de archivos para manejar archivos asociados y el módulo TypeOrm para interactuar con la base de datos.

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FilesModule } from 'src/files/files.module';
import { CourseUser } from 'src/users/entities/CourseUser.entity';
import { CoursesController } from './controllers/courses.controller';
import { Course } from './entities/Course.entity';
import { Glossary } from './entities/Glossary.entity';
import { Lesson } from './entities/Lesson.entity';
import { Resource } from './entities/Resource.entity';
import { CoursesService } from './services/courses.service';
import { LessonsController } from './controllers/lessons.controller';
import { LessonsService } from './services/lessons.service';
import { GlossariesService } from './services/glossaries.service';
import { ResourcesService } from './services/resources.service';
import { User } from 'src/users/entities/User.entity';

@Module({
  imports: [
    FilesModule,
    TypeOrmModule.forFeature([
      Course,
      CourseUser,
      Lesson,
      Glossary,
      Resource,
      User,
    ]),
  ],
  controllers: [CoursesController, LessonsController],
  providers: [
    CoursesService,
    LessonsService,
    GlossariesService,
    ResourcesService,
  ],
})
export class LessonsModule {}
