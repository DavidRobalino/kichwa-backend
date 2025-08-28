import {
  Column,
  CreateDateColumn,
  Entity,
  UpdateDateColumn,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';

import { Lesson } from '../../lessons/entities/Lesson.entity';
import { Question } from './Question.entity';
import { UserEvaluation } from './UserEvaluation.entity';
import { UserInteraction } from 'src/users/entities/UserInteraction.entity';

@Entity({ name: 'evaluations' })
export class Evaluation {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  id: number;

  @Column({ name: 'lesson_id', type: 'int' })
  lessonId: number;

  @Column({ name: 'title', type: 'varchar', length: 255 })
  title: string;

  @Column({ name: 'description', type: 'text' })
  description: string;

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

  @ManyToOne(() => Lesson, (lesson) => lesson.evaluations)
  @JoinColumn({ name: 'lesson_id' })
  lesson: Lesson;

  @OneToMany(() => Question, (question) => question.evaluation)
  questions: Question[];

  @OneToMany(
    () => UserEvaluation,
    (userEvaluations) => userEvaluations.evaluation,
  )
  userEvaluations: UserEvaluation[];

  @OneToMany(
    () => UserInteraction,
    (userInteractions) => userInteractions.evaluation,
  )
  userInteractions: UserInteraction[];
}
