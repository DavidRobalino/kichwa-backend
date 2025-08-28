// Este módulo es responsable de la gestión de usuarios, perfiles e interacciones dentro de la aplicación.
// - Importa entidades relacionadas con usuarios, cuentas, roles, interacciones y otros recursos necesarios para la funcionalidad del módulo.
// - Incluye servicios para la gestión de usuarios (`UsersService`), perfiles (`ProfileService`) e interacciones (`InteractionsService`).
// - Registra controladores para manejar las solicitudes relacionadas con usuarios (`UsersController`), perfiles (`ProfileController`) e interacciones (`InteractionsController`).
// - Además, importa el `FilesModule` para gestionar archivos relacionados con los usuarios y se asegura de que las entidades necesarias estén disponibles para el acceso a la base de datos utilizando `TypeOrmModule`.

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Account } from 'src/auth/entities/Account.entity';
import { AccountToRole } from 'src/auth/entities/AccountToRole.entity';
import { Role } from 'src/auth/entities/Role.entity';
import { FilesModule } from 'src/files/files.module';
import { ProfileController } from './controllers/profile.controller';
import { UsersController } from './controllers/user.controller';
import { User } from './entities/User.entity';
import { UserInteraction } from './entities/UserInteraction.entity';
import { ProfileService } from './services/profile.service';
import { UsersService } from './services/users.service';
import { CourseUser } from './entities/CourseUser.entity';
import { WeeklyLog } from './entities/WeeklyLog.entity';
import { UserLesson } from './entities/UserLesson.entity';
import { InteractionsController } from './controllers/interactions.controller';
import { InteractionsService } from './services/interactions.service';

@Module({
  imports: [
    FilesModule,
    TypeOrmModule.forFeature([
      User,
      Account,
      Role,
      AccountToRole,
      CourseUser,
      UserInteraction,
      UserLesson,
      WeeklyLog,
    ]),
  ],
  controllers: [UsersController, ProfileController, InteractionsController],
  providers: [UsersService, ProfileService, InteractionsService],
  exports: [UsersService, TypeOrmModule],
})
export class UsersModule {}
