import { Expose } from 'class-transformer';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Evaluation } from 'src/evaluations/entities/Evaluation.entity';
import { UserInteraction } from 'src/users/entities/UserInteraction.entity';
import { UserLesson } from 'src/users/entities/UserLesson.entity';
import { Course } from './Course.entity';
import { Glossary } from './Glossary.entity';
import { Resource } from './Resource.entity';

@Entity({ name: 'lessons' })
export class Lesson {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  id: number;

  @Column({ name: 'course_id', type: 'int' })
  courseId: number;

  @Column({ name: 'title', type: 'varchar', length: 255 })
  title: string;

  @Column({ name: 'description', type: 'varchar', length: 255 })
  description: string;

  @Column({ name: 'picture', type: 'text', nullable: true, default: null })
  picture: string;

  @Column({ name: 'order', type: 'int' })
  order: number;

  @Column({ name: 'is_draft', type: 'boolean', default: true })
  isDraft: boolean;

  @Expose()
  get isUnlocked() {
    if (!this.userLesson) return false;
    return this.userLesson.isUnlocked;
  }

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

  @DeleteDateColumn({
    name: 'deleted_at',
    type: 'timestamptz',
    default: null,
  })
  deletedAt: Date;

  @ManyToOne(() => Course, (course) => course.lessons)
  @JoinColumn({ name: 'course_id' })
  course: Course;

  @OneToMany(() => Resource, (resource) => resource.lesson)
  resources: Resource[];

  @OneToMany(() => Glossary, (glossary) => glossary.lesson)
  glossaries: Glossary[];

  @OneToMany(() => Evaluation, (evaluation) => evaluation.lesson)
  evaluations: Evaluation[];

  @OneToOne(() => UserLesson, (userLessons) => userLessons.lesson)
  userLesson: UserLesson;

  @OneToMany(
    () => UserInteraction,
    (userInteractions) => userInteractions.lesson,
  )
  userInteractions: UserInteraction[];
}
