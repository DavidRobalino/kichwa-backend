import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';

import { Evaluation } from 'src/evaluations/entities/Evaluation.entity';
import { Glossary } from 'src/lessons/entities/Glossary.entity';
import { Lesson } from 'src/lessons/entities/Lesson.entity';
import { Resource } from 'src/lessons/entities/Resource.entity';
import { User } from './User.entity';

export enum ActionType {
  VIEW_LESSON = 'view_lesson',
  DOWNLOAD_RESOURCE = 'download_resource',
  VIEW_GLOSSARY = 'view_glossary',
  COMPLETE_EVALUATION = 'complete_evaluation',
}

export const UNIQUE_USER_LESSON_INTERACTION = 'unique_user_lesson_interaction';
export const UNIQUE_USER_RESOURCE_INTERACTION =
  'unique_user_resource_interaction';
export const UNIQUE_USER_GLOSSARY_INTERACTION =
  'unique_user_glossary_interaction';
export const UNIQUE_USER_EVALUATION_INTERACTION =
  'unique_user_evaluation_interaction';

@Entity({ name: 'user_interactions' })
@Unique(UNIQUE_USER_LESSON_INTERACTION, ['userId', 'lessonId'])
@Unique(UNIQUE_USER_RESOURCE_INTERACTION, ['userId', 'resourceId'])
@Unique(UNIQUE_USER_GLOSSARY_INTERACTION, ['userId', 'glossaryId'])
@Unique(UNIQUE_USER_EVALUATION_INTERACTION, ['userId', 'evaluationId'])
export class UserInteraction {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  id: number;

  @Column({ name: 'user_id', type: 'int' })
  userId: number;

  @Column({ name: 'lesson_id', type: 'int', nullable: true })
  lessonId: number;

  @Column({ name: 'resource_id', type: 'int', nullable: true })
  resourceId: number;

  @Column({ name: 'glossary_id', type: 'int', nullable: true })
  glossaryId: number;

  @Column({ name: 'evaluation_id', type: 'int', nullable: true })
  evaluationId: number;

  @Column({ name: 'action_type', type: 'enum', enum: ActionType })
  type: ActionType;

  @Column({
    name: 'action_timestamp',
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  actionTimestamp: Date;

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

  @ManyToOne(() => User, (user) => user.userInteractions)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Lesson, (lesson) => lesson.userInteractions)
  @JoinColumn({ name: 'lesson_id' })
  lesson: Lesson;

  @ManyToOne(() => Resource, (resource) => resource.userInteractions)
  @JoinColumn({ name: 'resource_id' })
  resource: Resource;

  @ManyToOne(() => Glossary, (glossaries) => glossaries.userInteractions)
  @JoinColumn({ name: 'glossary_id' })
  glossaries: Glossary;

  @ManyToOne(() => Evaluation, (evaluation) => evaluation.userInteractions)
  @JoinColumn({ name: 'evaluation_id' })
  evaluation: Evaluation;
}
