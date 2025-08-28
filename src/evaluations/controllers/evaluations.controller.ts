// Este controlador maneja las operaciones relacionadas con las evaluaciones en el sistema. A través de varias rutas, permite a los usuarios con roles específicos
// (como 'TEACHER' y 'STUDENT') interactuar con las evaluaciones, incluyendo la creación de nuevas evaluaciones, la actualización de evaluaciones existentes,
// la obtención de evaluaciones por estudiante o curso, y la visualización de retroalimentación de evaluaciones. El acceso a estas rutas está restringido por 
// guardias de autenticación y roles. Los métodos del controlador utilizan los servicios correspondientes para manejar la lógica de negocio relacionada con las evaluaciones.

import {
  Body,
  Controller,
  Get,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Post,
  Put,
  Query,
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
import {
  CreateEvaluationDto,
  UpdateEvaluationDto,
} from '../dtos/evaluation.dto';
import { EvaluationsService } from '../services/evaluations.service';
import { UserEvaluationsService } from '../services/user-evaluations.service';
import { CreateUserEvaluationDto } from '../dtos/user-evaluation.dto';

@UseGuards(ApiKeyGuard, JwtAuthGuard, RolesGuard)
@Controller('evaluations')
export class EvaluationsController {
  constructor(
    private evaluationService: EvaluationsService,
    private userEvaluationService: UserEvaluationsService,
  ) {}

  @Roles(RoleEnum.TEACHER)
  @Get('by-course/:courseId/students/:userId')
  findEvaluationByStudent(
    @Req() req: Request,
    @Param('courseId', ParseIntPipe) courseId: number,
    @Param('userId', ParseIntPipe) userId: number,
  ) {
    const user = req.user as PayloadToken;
    return this.userEvaluationService.findEvaluationByStudent(
      user.sub,
      courseId,
      userId,
    );
  }

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Get(':id/feedback/:userEvaluationId')
  findFeedbackById(
    @Param('id', ParseIntPipe) evaluationId: number,
    @Param('userEvaluationId', ParseIntPipe) userEvaluationId: number,
  ) {
    return this.userEvaluationService.findFeedbackById(
      evaluationId,
      userEvaluationId,
    );
  }

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Get(':id/from-lesson/:lessonId')
  findById(
    @Req() req: Request,
    @Param('id', ParseIntPipe) evaluationId: number,
    @Param('lessonId', ParseIntPipe) lessonId: number,
    @Query('shuffled', ParseBoolPipe) shuffled: boolean,
  ) {
    const user = req.user as PayloadToken;
    return this.evaluationService.findById(
      user.sub,
      evaluationId,
      lessonId,
      shuffled,
    );
  }

  @Roles(RoleEnum.TEACHER)
  @Post()
  create(@Req() req: Request, @Body() payload: CreateEvaluationDto) {
    const user = req.user as PayloadToken;
    return this.evaluationService.create(user.sub, payload);
  }

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Post(':id/new-attempt')
  createStudentEvaluation(
    @Req() req: Request,
    @Param('id', ParseIntPipe) evaluationId: number,
    @Body() payload: CreateUserEvaluationDto,
  ) {
    const user = req.user as PayloadToken;
    return this.userEvaluationService.createAttempt(
      user.sub,
      evaluationId,
      payload,
    );
  }

  @Roles(RoleEnum.TEACHER)
  @Put(':id')
  update(
    @Req() req: Request,
    @Param('id', ParseIntPipe) evaluationId: number,
    @Body() payload: UpdateEvaluationDto,
  ) {
    const user = req.user as PayloadToken;
    return this.evaluationService.update(user.sub, evaluationId, payload);
  }
}
