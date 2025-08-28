import {
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Column,
  Entity,
  OneToMany,
} from 'typeorm';

import { AccountToRole } from './AccountToRole.entity';

@Entity({ name: 'roles' })
export class Role {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  roleId: number;

  @Column({ name: 'name', type: 'varchar', length: 32 })
  name: string;

  @Column({ name: 'description', type: 'varchar', length: 64 })
  description: string;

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
  @OneToMany(() => AccountToRole, (userToRole) => userToRole.role)
  userToRoles: AccountToRole[];
}
