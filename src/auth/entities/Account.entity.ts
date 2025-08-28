import { Exclude, Expose } from 'class-transformer';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';

import { User } from 'src/users/entities/User.entity';
import { AccountToRole } from './AccountToRole.entity';

export const UNIQUE_ACCOUNT_EMAIL = 'unique_account_email';

@Entity({ name: 'accounts' })
@Unique(UNIQUE_ACCOUNT_EMAIL, ['email'])
export class Account {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  accountId: number;

  @Column({ name: 'email', type: 'varchar', length: 150, nullable: false })
  email: string;

  @Exclude() // Exclude from serialization
  @Column({ name: 'password', type: 'text', nullable: false })
  password: string;

  @Exclude()
  @Column({ name: 'recovery_token', type: 'text', nullable: true })
  recoveryToken: string;

  @Exclude()
  @Column({ name: 'refresh_token', type: 'text', nullable: true })
  currentHashedRefreshToken?: string;

  @Column({
    name: 'is_active',
    type: 'boolean',
    default: true,
    nullable: false,
  })
  isActive: boolean;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // @Exclude()
  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  @Column({ name: 'last_login_at', type: 'timestamptz', nullable: true })
  lastLoginAt: Date;

  @Expose()
  get roles() {
    if (this.accountToRoles) {
      const userRoles = this.accountToRoles as AccountToRole[];
      if (!userRoles[0].role) return null;
      const rolNames = [];
      userRoles.forEach((userRole) => {
        rolNames.push(userRole.role.name || 'none');
      });
      return rolNames;
    }
    return null;
  }

  /* relations */
  // accounts -> user_role
  @Exclude()
  @OneToMany(() => AccountToRole, (userToRole) => userToRole.account)
  accountToRoles: Promise<AccountToRole[]> | AccountToRole[];

  // accounts -> users
  @OneToOne(() => User, (user) => user.account)
  user: User;
}
