import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Put,
  Query,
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
import { FilterParamsDto } from 'src/common/types/FilterParams.dto';
import { ApiFile } from 'src/files/decorators/api-file.decorator';
import { UpdateUserAccountDto } from '../dtos/user.dto';
import { UsersService } from '../services/users.service';

@UseGuards(ApiKeyGuard, JwtAuthGuard, RolesGuard)
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Roles(RoleEnum.SUPER_ADMIN)
  @Get()
  findAll(@Query() params: FilterParamsDto) {
    return this.usersService.findAll(params);
  }

  @Roles(RoleEnum.SUPER_ADMIN)
  @ApiFile()
  @Put(':id')
  update(
    @Req() req: Request,
    @Param('id') userId: number,
    @Body() payload: UpdateUserAccountDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const user = req.user as PayloadToken;
    return this.usersService.update(userId, file, payload, user.sub);
  }

  @Roles(RoleEnum.SUPER_ADMIN)
  @Delete(':id')
  remove(@Req() req: Request, @Param('id') userId: number) {
    const user = req.user as PayloadToken;
    return this.usersService.delete(userId, user.sub);
  }
}
