// Este controlador de NestJS gestiona las operaciones relacionadas con el perfil de usuario.
// Protege las rutas con los guards ApiKeyGuard, JwtAuthGuard y RolesGuard, asegurando que solo los usuarios autenticados con los roles adecuados puedan acceder.
// Define tres rutas:
// - GET '/profile': Devuelve el perfil del usuario autenticado.
// - PUT '/profile': Permite actualizar la información del perfil del usuario.
// - PUT '/profile/avatar': Permite actualizar el avatar del usuario mediante un archivo cargado.
// En cada ruta, se extrae el usuario autenticado de la solicitud y se pasan los datos relevantes al servicio de perfil para su procesamiento.

import {
  Body,
  Controller,
  Get,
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
import { UpdateProfileDto } from '../dtos/profile.dto';
import { ProfileService } from '../services/profile.service';

@UseGuards(ApiKeyGuard, JwtAuthGuard, RolesGuard)
@Controller('profile')
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @Roles(RoleEnum.SUPER_ADMIN, RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Get()
  me(@Req() req: Request) {
    const user = req.user as PayloadToken;
    return this.profileService.getMyProfile(user.sub);
  }

  @Roles(RoleEnum.SUPER_ADMIN, RoleEnum.TEACHER, RoleEnum.STUDENT)
  @Put()
  updateProfile(@Req() req: Request, @Body() body: UpdateProfileDto) {
    const user = req.user as PayloadToken;
    return this.profileService.updateProfile(user.sub, body);
  }

  @Roles(RoleEnum.SUPER_ADMIN, RoleEnum.TEACHER, RoleEnum.STUDENT)
  @ApiFile()
  @Put('avatar')
  updateAvatar(@Req() req: Request, @UploadedFile() file: Express.Multer.File) {
    const user = req.user as PayloadToken;
    return this.profileService.updateAvatar(user.sub, file);
  }
}
