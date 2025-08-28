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

import { Evaluation } from './Evaluation.entity';
import { StudentAnswer } from './StudentAnswer.entity';

export enum QuestionType {
  MULTIPLE_CHOICE = 'multiple_choice',
  COMPLETE = 'complete',
  TRUE_FALSE = 'true_false',
}

export interface IQuestionOptions {
  text: string;
  isRight: boolean;
}

@Entity({ name: 'questions' })
export class Question {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  id: number;

  @Column({ name: 'evaluation_id', type: 'int' })
  evaluationId: number;

  @Column({ name: 'title', type: 'text' })
  title: string;

  @Column({ name: 'type', type: 'enum', enum: QuestionType })
  type: QuestionType;

  @Column({ name: 'options', type: 'json', default: [] })
  options: IQuestionOptions[];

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

  @ManyToOne(() => Evaluation, (evaluation) => evaluation.questions)
  @JoinColumn({ name: 'evaluation_id' })
  evaluation: Evaluation;

  @OneToMany(() => StudentAnswer, (studentAnswers) => studentAnswers.question)
  studentAnswers: StudentAnswer[];
}
