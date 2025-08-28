// Este servicio maneja las interacciones del usuario, como la creación de registros de interacciones y el registro diario de actividades.
// - El método `create` permite crear una nueva interacción basada en el tipo especificado (evaluación completada, recurso descargado, glosario visualizado, lección vista), y guarda el registro correspondiente en la base de datos. Si el tipo de interacción no es reconocido, devuelve un error.
// - El método `dailyLog` guarda un registro diario de las actividades de un usuario, asociando la actividad con un usuario específico, y maneja cualquier error al intentar guardar el registro.
// Ambos métodos retornan respuestas formateadas con éxito o fracaso utilizando `ResponseClient`.

import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ResponseClient } from 'src/common/types/ResponseClient';
import { CreateInteractionDto, DailyLogDto } from '../dtos/interactions.dto';
import {
  ActionType,
  UserInteraction,
} from '../entities/UserInteraction.entity';
import { WeeklyLog } from '../entities/WeeklyLog.entity';

@Injectable()
export class InteractionsService {
  constructor(
    @InjectRepository(UserInteraction)
    private interactionRepo: Repository<UserInteraction>,
    @InjectRepository(WeeklyLog)
    private weeklyLogRepo: Repository<WeeklyLog>,
  ) {}

  async create(userId: number, data: CreateInteractionDto) {
    const newInteraction = this.interactionRepo.create({
      type: data.type,
      userId,
    });
    if (data.type === ActionType.COMPLETE_EVALUATION) {
      this.interactionRepo.merge(newInteraction, { evaluationId: data.id });
    } else if (data.type === ActionType.DOWNLOAD_RESOURCE) {
      this.interactionRepo.merge(newInteraction, { resourceId: data.id });
    } else if (data.type === ActionType.VIEW_GLOSSARY) {
      this.interactionRepo.merge(newInteraction, { glossaryId: data.id });
    } else if (data.type === ActionType.VIEW_LESSON) {
      this.interactionRepo.merge(newInteraction, { lessonId: data.id });
    } else {
      return ResponseClient.failed(
        'No existe este tipo de interacción',
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      await this.interactionRepo.save(newInteraction);
    } catch (error) {
      console.log(error.message);
      return ResponseClient.customFailed(error, HttpStatus.BAD_REQUEST);
    }
    return ResponseClient.success(newInteraction);
  }

  async dailyLog(userId: number, data: DailyLogDto) {
    const newLog = this.weeklyLogRepo.create(data);
    this.weeklyLogRepo.merge(newLog, { userId });
    try {
      await this.weeklyLogRepo.save(newLog);
    } catch (error) {
      console.log(error.message);
      return ResponseClient.failed(
        'Hubo un error al guardar el registro diario',
        HttpStatus.BAD_REQUEST,
      );
    }
    return ResponseClient.success(newLog);
  }
}
