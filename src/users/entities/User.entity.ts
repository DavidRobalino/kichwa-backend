import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Account } from 'src/auth/entities/Account.entity';
import { UserEvaluation } from 'src/evaluations/entities/UserEvaluation.entity';
import { WeeklyLog } from './WeeklyLog.entity';
import { CourseUser } from './CourseUser.entity';
import { UserLesson } from './UserLesson.entity';
import { UserInteraction } from './UserInteraction.entity';

@Entity({ name: 'users' })
export class User {
  @PrimaryColumn({ name: 'id', type: 'int' })
  userId: number;

  @Column({ name: 'first_name', type: 'varchar', length: 20 })
  firstName: string;

  @Column({ name: 'last_name', type: 'varchar', length: 20 })
  lastName: string;

  @Column({ name: 'username', type: 'varchar', length: 50 })
  username: string;

  @Column({ name: 'avatar', type: 'text', nullable: true, default: null })
  avatar: string;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  /* relations */
  // accounts -> users
  @OneToOne(() => Account, (account) => account.user)
  @JoinColumn({ name: 'id' })
  account: Account;

  @OneToMany(() => UserEvaluation, (userEvaluations) => userEvaluations.user)
  userEvaluations: UserEvaluation[];

  @OneToMany(() => WeeklyLog, (weeklyLogs) => weeklyLogs.user)
  weeklyLogs: WeeklyLog[];

  @OneToMany(() => CourseUser, (courseUsers) => courseUsers.user)
  courseUsers: CourseUser[];

  @OneToMany(() => UserLesson, (userLessons) => userLessons.user)
  userLessons: UserLesson[];

  @OneToMany(() => UserInteraction, (userInteractions) => userInteractions.user)
  userInteractions: UserInteraction[];
}
