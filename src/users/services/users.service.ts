import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { DataSource, Repository } from 'typeorm';

import { Account } from 'src/auth/entities/Account.entity';
import { AccountToRole } from 'src/auth/entities/AccountToRole.entity';
import { QueryPaginatorService } from 'src/common/services/query-paginator.service';
import { FilterParamsDto } from 'src/common/types/FilterParams.dto';
import { ResponseClient } from 'src/common/types/ResponseClient';
import { PublicFilesService } from 'src/files/services/public-files.service';
import { UpdateUserAccountDto } from '../dtos/user.dto';
import { User } from '../entities/User.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Account) private accountRepo: Repository<Account>,
    @InjectRepository(AccountToRole)
    private accountToRoleRepo: Repository<AccountToRole>,
    private connection: DataSource,
    private paginationService: QueryPaginatorService,
    private publicFilesService: PublicFilesService,
  ) {}

  async findAll(params?: FilterParamsDto) {
    const { limit, page, q } = params;
    const searchParams = { firstName: q, lastName: q };
    const paginatorUsers = await this.paginationService.paginate({
      repository: this.userRepo,
      page,
      limit,
      sort: 'userId',
      searchParams,
      customQueryCallback: (queryBuilder) => {
        queryBuilder.innerJoinAndSelect('entity.account', 'account');
        queryBuilder.innerJoinAndSelect(
          'account.accountToRoles',
          'accountToRoles',
        );
        queryBuilder.innerJoinAndSelect('accountToRoles.role', 'role');
      },
    });
    return ResponseClient.success(paginatorUsers);
  }

  async findById(userId: number) {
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
        'No existe el usuario',
        HttpStatus.NOT_FOUND,
      );
    }
    return ResponseClient.success(user);
  }

  async update(
    userId: number,
    file: Express.Multer.File,
    data: UpdateUserAccountDto,
    userSubId: number,
  ) {
    const publicFile = await this.publicFilesService.savePublicFile(file);
    if (Number(userId) === Number(userSubId)) {
      return ResponseClient.failed(
        'No puedes editar tú información así, en su lugar usa editar perfil',
        HttpStatus.BAD_REQUEST,
      );
    }
    const user = await this.userRepo.findOne({ where: { userId } });
    if (!user) {
      return ResponseClient.failed(
        'No existe este usuario',
        HttpStatus.NOT_FOUND,
      );
    }
    // instanced the transaction
    const transaction = this.connection.createQueryRunner();
    await transaction.connect();
    await transaction.startTransaction();
    this.userRepo.merge(user, data.user);
    if (publicFile) {
      this.userRepo.merge(user, { avatar: publicFile.url });
    }
    const account = await this.accountRepo.findOne({
      where: { accountId: userId },
    });
    if (data.account?.password.length > 0) {
      const hashPassword = await bcrypt.hash(data.account.password, 10);
      data.account.password = hashPassword;
    }
    try {
      await transaction.manager.save(user);
      if (data.account) {
        this.accountRepo.merge(account, data.account);
        await transaction.manager.save(account);
      }
      await transaction.commitTransaction();
    } catch (error) {
      console.log(error);
      await transaction.rollbackTransaction();
      return ResponseClient.failed(error.message, HttpStatus.BAD_REQUEST);
    } finally {
      await transaction.release();
    }
    return ResponseClient.success(user);
  }

  async delete(userId: number, userSubId: number) {
    if (Number(userId) === Number(userSubId)) {
      return ResponseClient.failed(
        'No puedes eliminar tú propia cuenta, contacta con soporte',
        HttpStatus.BAD_REQUEST,
      );
    }
    const user = await this.userRepo.findOne({ where: { userId } });
    if (!user) {
      return ResponseClient.failed(
        'No existe el usuario',
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.userRepo.remove(user);
      await this.accountToRoleRepo.delete({ accountId: userId });
      await this.accountRepo.delete({ accountId: userId });
    } catch (error) {
      console.log(error);
      return ResponseClient.customFailed(error, HttpStatus.BAD_REQUEST);
    }
    return ResponseClient.success(user);
  }
}
