// Este controlador de NestJS maneja las interacciones de los usuarios (profesores y estudiantes).
// Utiliza varios guards para proteger las rutas, como el ApiKeyGuard, JwtAuthGuard y RolesGuard, que aseguran que solo los usuarios autenticados y con roles adecuados puedan acceder.
// Define dos rutas POST: una para crear una interacción con la ruta base ('/interactions') y otra para completar un registro diario con la ruta ('/interactions/daily-log').
// En ambas rutas, se extrae el usuario autenticado de la solicitud y se pasa a los servicios correspondientes para procesar la información.

import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';

import { Roles } from 'src/auth/decorators/roles.decorator';
import { ApiKeyGuard } from 'src/auth/guards/api-key.guard';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { RoleEnum } from 'src/auth/models/roles.model';
import { PayloadToken } from 'src/auth/models/token.model';
import { CreateInteractionDto, DailyLogDto } from '../dtos/interactions.dto';
import { InteractionsService } from '../services/interactions.service';

@UseGuards(ApiKeyGuard, JwtAuthGuard, RolesGuard)
@Controller('interactions')
export class InteractionsController {
  constructor(private interactionService: InteractionsService) {}

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Post()
  create(@Req() req: Request, @Body() payload: CreateInteractionDto) {
    const user = req.user as PayloadToken;
    return this.interactionService.create(user.sub, payload);
  }

  @Roles(RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Post('daily-log')
  completeLesson(@Req() req: Request, @Body() payload: DailyLogDto) {
    const user = req.user as PayloadToken;
    return this.interactionService.dailyLog(user.sub, payload);
  }
}
