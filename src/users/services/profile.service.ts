// Este servicio gestiona la información del perfil del usuario, incluyendo la visualización y actualización de su perfil y avatar.
// - El método `getMyProfile` obtiene la información completa del perfil de un usuario, incluyendo detalles de su cuenta y roles asociados, y devuelve una respuesta con la información del perfil.
// - El método `updateProfile` permite actualizar la información del perfil del usuario (como nombre o correo), y maneja la transacción para asegurar que los cambios se realicen de manera atómica. Si se actualiza el correo electrónico, también se guarda el cambio en la cuenta.
// - El método `updateAvatar` permite al usuario subir una nueva imagen de avatar, la cual se guarda usando el servicio de archivos públicos. Si la imagen se sube correctamente, se actualiza el avatar en el perfil del usuario.
// Todos los métodos devuelven respuestas con éxito o fracaso utilizando `ResponseClient`.

import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { Account } from 'src/auth/entities/Account.entity';
import { ResponseClient } from 'src/common/types/ResponseClient';
import { PublicFilesService } from 'src/files/services/public-files.service';
import { UpdateProfileDto } from '../dtos/profile.dto';
import { User } from '../entities/User.entity';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Account) private accountRepo: Repository<Account>,
    private connection: DataSource,
    private publicFilesService: PublicFilesService,
  ) {}

  async getMyProfile(userId: number) {
    const user = await this.userRepo.findOne({
      where: { userId },
      relations: [
        'account',
        'account.accountToRoles',
        'account.accountToRoles.role',
      ],
    });
    if (!user) {
      return ResponseClient.failed(
        'Usuario no encontrado',
        HttpStatus.NOT_FOUND,
      );
    }
    // get roles
    const { email, isActive, roles } = user.account;
    delete user.account;
    return ResponseClient.success({ ...user, email, isActive, userId, roles });
  }

  async updateProfile(accountId: number, data: UpdateProfileDto) {
    const account = await this.accountRepo.findOne({ where: { accountId } });
    if (!account) {
      return ResponseClient.failed(
        'Usuario no encontrado',
        HttpStatus.NOT_FOUND,
      );
    }
    const user = await this.userRepo.findOne({
      where: { userId: accountId },
      relations: ['account'],
    });
    // instanced the transaction
    const transaction = this.connection.createQueryRunner();
    await transaction.connect();
    await transaction.startTransaction();
    try {
      this.userRepo.merge(user, data);
      await transaction.manager.save(user);
      if (data.email !== user.account.email) {
        this.accountRepo.merge(account, { email: data.email });
        await transaction.manager.save(account);
      }
      await transaction.commitTransaction();
    } catch (error) {
      await transaction.rollbackTransaction();
      return ResponseClient.customFailed(error, HttpStatus.BAD_REQUEST);
    } finally {
      await transaction.release();
    }
    return ResponseClient.success(user);
  }

  async updateAvatar(userId: number, file: Express.Multer.File) {
    if (!file) {
      return ResponseClient.failed(
        'Debes subir una imagen',
        HttpStatus.BAD_REQUEST,
      );
    }
    const user = await this.userRepo.findOne({ where: { userId } });
    if (!user) {
      return ResponseClient.failed(
        'Usuario no encontrado',
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      const { url } = await this.publicFilesService.savePublicFile(file);
      this.userRepo.merge(user, { avatar: url });
      await this.userRepo.save(user);
    } catch (error) {
      console.log('error', error);
      return ResponseClient.failed(
        'Error al actualizar la imagen de perfil',
        HttpStatus.BAD_REQUEST,
      );
    }
    return ResponseClient.success(user);
  }
}
