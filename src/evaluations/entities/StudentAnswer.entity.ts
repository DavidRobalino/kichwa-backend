import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Question } from './Question.entity';
import { UserEvaluation } from './UserEvaluation.entity';

export enum StudentAnswerType {
  MULTIPLE_CHOICE = 'multiple_choice',
  COMPLETE = 'complete',
  TRUE_FALSE = 'true_false',
}

export interface IAnswerOptions {
  text: string;
  isRight: boolean;
  isChoose: boolean;
}

@Entity({ name: 'student_answers' })
export class StudentAnswer {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  id: number;

  @Column({ name: 'student_evaluation_id', type: 'int' })
  studentEvaluationId: number;

  @Column({ name: 'question_id', type: 'int', nullable: true })
  questionId: number;

  @Column({ name: 'question_text', type: 'text' })
  questionText: string;

  @Column({ name: 'type', type: 'enum', enum: StudentAnswerType })
  type: StudentAnswerType;

  @Column({ name: 'options', type: 'json', default: [] })
  options: IAnswerOptions[];

  @Column({ name: 'is_correct', type: 'boolean' })
  isCorrect: boolean;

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

  @ManyToOne(() => Question, (question) => question.studentAnswers, {
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'question_id' })
  question: Question;

  @ManyToOne(
    () => UserEvaluation,
    (userEvaluation) => userEvaluation.studentAnswers,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn({ name: 'student_evaluation_id' })
  userEvaluation: UserEvaluation;
}
