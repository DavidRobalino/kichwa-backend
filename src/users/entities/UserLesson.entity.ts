import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Lesson } from 'src/lessons/entities/Lesson.entity';
import { User } from './User.entity';

@Entity({ name: 'user_lessons' })
export class UserLesson {
  @PrimaryColumn({ name: 'user_id', type: 'int' })
  userId: number;

  @PrimaryColumn({ name: 'lesson_id', type: 'int' })
  lessonId: number;

  @Column({ name: 'is_unlocked', type: 'boolean' })
  isUnlocked: boolean;

  @Column({ name: 'completed_at', type: 'timestamptz', nullable: true })
  completedAt: Date;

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

  @ManyToOne(() => User, (user) => user.userLessons)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToOne(() => Lesson, (lesson) => lesson.userLesson)
  @JoinColumn({ name: 'lesson_id' })
  lesson: Lesson;
}
