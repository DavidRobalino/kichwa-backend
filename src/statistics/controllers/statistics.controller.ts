// Este controlador gestiona las rutas relacionadas con las estadísticas de los usuarios, 
// como el progreso, las insignias y los registros semanales. 
// Utiliza los guardias de autenticación y autorización para garantizar que solo los usuarios con el rol adecuado 
// (estudiantes o profesores) puedan acceder a la información. 
// Además, los profesores pueden obtener estadísticas de los estudiantes por lección. 
// Los métodos del controlador llaman a los servicios correspondientes para obtener los datos necesarios.

import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';

import { Roles } from 'src/auth/decorators/roles.decorator';
import { ApiKeyGuard } from 'src/auth/guards/api-key.guard';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { RoleEnum } from 'src/auth/models/roles.model';
import { PayloadToken } from 'src/auth/models/token.model';
import { StatisticsService } from '../services/statistics.service';

@UseGuards(ApiKeyGuard, JwtAuthGuard, RolesGuard)
@Controller('statistics')
export class StatisticsController {
  constructor(private statisticsService: StatisticsService) {}

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Get('user-progress')
  findUserProgress(@Req() req: Request) {
    const user = req.user as PayloadToken;
    return this.statisticsService.findUserProgress(user.sub);
  }

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Get('user-badges')
  findUserBadges(@Req() req: Request) {
    const user = req.user as PayloadToken;
    return this.statisticsService.findUserBadges(user.sub);
  }

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Get('user-weekly-logs')
  findUserWeeklyLogs(@Req() req: Request) {
    const user = req.user as PayloadToken;
    return this.statisticsService.findUserWeeklyLogs(user.sub);
  }

  @Roles(RoleEnum.TEACHER)
  @Get('by-lessons/:lessonId')
  findStudentsStatsByLesson(@Param('lessonId', ParseIntPipe) lessonId: number) {
    return this.statisticsService.findStudentsStatsByLesson(lessonId);
  }
}
