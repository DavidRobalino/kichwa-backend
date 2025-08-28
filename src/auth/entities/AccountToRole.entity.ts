import {
  Entity,
  PrimaryColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Role } from './Role.entity';
import { Account } from './Account.entity';

@Entity({ name: 'account_role' })
export class AccountToRole {
  @PrimaryColumn({ name: 'role_id', type: 'int' })
  roleId: number;

  @PrimaryColumn({ name: 'account_id', type: 'int' })
  accountId: number;

  // @Exclude()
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

  /* relations */
  // users -> user_role
  @ManyToOne(() => Account, (account) => account.accountToRoles)
  @JoinColumn({ name: 'account_id' })
  account: Account;

  // roles -> user_role
  @ManyToOne(() => Role)
  @JoinColumn({ name: 'role_id' })
  role: Role;
}
