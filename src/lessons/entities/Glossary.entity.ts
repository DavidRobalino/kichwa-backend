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

import { UserInteraction } from 'src/users/entities/UserInteraction.entity';
import { Lesson } from './Lesson.entity';

interface IGlossaryContent {
  kichwa: string;
  spanish: string;
}

@Entity({ name: 'glossaries' })
export class Glossary {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  id: number;

  @Column({ name: 'lesson_id', type: 'int' })
  lessonId: number;

  @Column({ name: 'title', type: 'varchar', length: 255 })
  title: string;

  @Column({ name: 'content', type: 'json', default: [] })
  content: IGlossaryContent[];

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

  @ManyToOne(() => Lesson, (lesson) => lesson.glossaries, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'lesson_id' })
  lesson: Lesson;

  @OneToMany(
    () => UserInteraction,
    (userInteractions) => userInteractions.glossaries,
  )
  userInteractions: UserInteraction[];
}
