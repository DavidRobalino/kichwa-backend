import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { User } from 'src/users/entities/User.entity';
import { Evaluation } from './Evaluation.entity';
import { StudentAnswer } from './StudentAnswer.entity';

@Entity({ name: 'user_evaluations' })
export class UserEvaluation {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  id: number;

  @Column({ name: 'user_id', type: 'int' })
  userId: number;

  @Column({ name: 'evaluation_id', type: 'int' })
  evaluationId: number;

  @Column({ name: 'start_time', type: 'timestamptz' })
  startTime: Date;

  @Column({ name: 'end_time', type: 'timestamptz' })
  endTime: Date;

  @Column({ name: 'score', type: 'decimal' })
  score: number;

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

  @OneToMany(
    () => StudentAnswer,
    (studentAnswers) => studentAnswers.userEvaluation,
  )
  studentAnswers: StudentAnswer[];

  @ManyToOne(() => Evaluation, (evaluation) => evaluation.userEvaluations)
  @JoinColumn({ name: 'evaluation_id' })
  evaluation: Evaluation;

  @ManyToOne(() => User, (user) => user.userEvaluations)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
