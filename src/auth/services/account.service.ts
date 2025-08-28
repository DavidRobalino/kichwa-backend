// Este servicio maneja la lógica de cuentas de usuario, incluyendo la creación de cuentas, asignación de roles, actualización de contraseñas y manejo de tokens de recuperación.
// Utiliza un sistema de transacciones para garantizar que las operaciones de creación y asignación de roles se realicen de manera atómica.
// También proporciona métodos para cambiar contraseñas utilizando tokens de recuperación, actualizar contraseñas de usuarios, y verificar la validez de los tokens de refresco asociados a las cuentas.

import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { QueryRunner, Repository } from 'typeorm';

import { ResponseClient } from 'src/common/types/ResponseClient';
import { CreateUserAccountDto } from 'src/users/dtos/user.dto';
import { User } from 'src/users/entities/User.entity';
import { ChangePasswordDto, UpdatePasswordDto } from '../dtos/password.dto';
import { Account } from '../entities/Account.entity';
import { AccountToRole } from '../entities/AccountToRole.entity';
import { Role } from '../entities/Role.entity';
import { RoleEnum } from '../models/roles.model';

@Injectable()
export class AccountsService {
  constructor(
    @InjectRepository(Account) private accountRepo: Repository<Account>,
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Role) private roleRepo: Repository<Role>,
    @InjectRepository(AccountToRole)
    private accToRoleRepo: Repository<AccountToRole>,
  ) {}

  async create(data: CreateUserAccountDto, transaction: QueryRunner) {
    // hash the password
    const hashPassword = await bcrypt.hash(data.password, 10);
    // create account
    const newAccount = this.accountRepo.create({ email: data.email });
    newAccount.password = hashPassword;
    // save account
    const savedAccount = await transaction.manager.save(newAccount);
    // get id role
    const roleId = data.isTeacher ? RoleEnum.TEACHER : RoleEnum.STUDENT;
    const role = await this.roleRepo.findOne({ where: { roleId } });
    // save role
    const userToRole = this.accToRoleRepo.create({
      roleId: role.roleId,
      accountId: savedAccount.accountId,
    });
    // save the userToRole
    await transaction.manager.save(userToRole);
    // create user
    const newCustomer = this.userRepo.create(data);
    this.userRepo.merge(newCustomer, { userId: savedAccount.accountId });
    // save the user
    await transaction.manager.save(newCustomer);
  }

  async findById(accountId: number) {
    return this.accountRepo.findOne({
      where: { accountId },
      relations: ['accountToRoles', 'user'],
    });
  }

  async findByEmail(email: string) {
    return this.accountRepo.findOne({
      where: { email },
      relations: ['accountToRoles', 'user'],
    });
  }

  async setCurrentRefreshToken(accountId: number, refreshToken: string) {
    const currentHashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    await this.accountRepo.update(accountId, {
      currentHashedRefreshToken,
      lastLoginAt: () => 'CURRENT_TIMESTAMP',
    });
  }

  // change password with recovery token
  // this method is used for auth module
  async changePassword(
    accountId: number,
    token: string,
    data: ChangePasswordDto,
  ) {
    // get account by id
    const account = await this.accountRepo.findOne({ where: { accountId } });
    // check if account exists
    if (!account) {
      return ResponseClient.failed(`Not permissions`, HttpStatus.FORBIDDEN);
    }
    if (!account.recoveryToken) {
      return ResponseClient.failed(`Not permissions`, HttpStatus.FORBIDDEN);
    }
    // compare the tokens
    if (token !== account.recoveryToken) {
      return ResponseClient.failed(`Not permissions`, HttpStatus.FORBIDDEN);
    }
    // hash the new password
    const hashedPassword = await bcrypt.hash(data.password, 10);
    // update the password
    account.password = hashedPassword;
    // delete the recovery token
    account.recoveryToken = null;
    // save the user
    try {
      await this.accountRepo.save(account);
      return ResponseClient.success('Contraseña actualizada');
    } catch (error) {
      return ResponseClient.failed(
        'Error al guardar la nueva contraseña',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async saveNewPassword(payload: UpdatePasswordDto, accountId: number) {
    const account = await this.accountRepo.findOne({ where: { accountId } });
    if (!account) {
      return ResponseClient.failed(
        `No existe el usuario`,
        HttpStatus.NOT_FOUND,
      );
    }
    const isSame = await bcrypt.compare(payload.password, account.password);
    if (!isSame) {
      return ResponseClient.failed(
        `No coinciden la contraseña actual`,
        HttpStatus.NOT_FOUND,
      );
    }
    const hashedPassword = await bcrypt.hash(payload.newPassword, 10);
    account.password = hashedPassword;
    try {
      await this.accountRepo.save(account);
      return ResponseClient.success('Contraseña actualizada');
    } catch (error) {
      return ResponseClient.failed(
        'Error al guardar la nueva contraseña',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async removeRefreshTokenAndExpoPushToken(accountId: number) {
    await this.accountRepo.update(accountId, {
      currentHashedRefreshToken: null,
    });
  }

  async getUserIfRefreshTokenMatches(accountId: number, refreshToken: string) {
    const account = await this.accountRepo.findOne({
      where: { accountId },
      relations: ['accountToRoles', 'user'],
    });
    if (!account.currentHashedRefreshToken) {
      return ResponseClient.failed(
        'Tú sesión a expirado, vuelve a iniciar sesión',
        HttpStatus.FORBIDDEN,
      );
    }
    const isMatch = await bcrypt.compare(
      refreshToken,
      account.currentHashedRefreshToken,
    );
    if (isMatch) return account;
  }

  // saved token
  async saveRecoveryToken(email: string, recoveryToken: string) {
    try {
      return this.accountRepo.update({ email }, { recoveryToken });
    } catch (error) {
      return null;
    }
  }
}
