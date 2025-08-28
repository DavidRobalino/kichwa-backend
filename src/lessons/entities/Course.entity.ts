import { Exclude, Expose } from 'class-transformer';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { CourseUser } from 'src/users/entities/CourseUser.entity';
import { Lesson } from './Lesson.entity';
import { HashIdsUtils } from 'src/utils/HashIds.util';

@Entity({ name: 'courses' })
export class Course {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  id: number;

  @Column({ name: 'name', type: 'varchar', length: 50 })
  name: string;

  @Column({ name: 'picture', type: 'text', nullable: true, default: null })
  picture: string;

  @Expose()
  get courseCode() {
    if (!this.id) return null;
    return HashIdsUtils.encode(this.id);
  }

  @Expose()
  get teacherName() {
    if (!this.courseUsers) return null;
    if (this.courseUsers.length === 0) return null;
    const courseUser = this.courseUsers.find((data) => data.isTeacher);
    if (!courseUser) return null;
    if (!courseUser.user) return null;
    return `${courseUser.user.firstName} ${courseUser.user.lastName}`;
  }

  @Expose()
  get teacherId() {
    if (!this.courseUsers) return null;
    if (this.courseUsers.length === 0) return null;
    const courseUser = this.courseUsers.find((data) => data.isTeacher);
    if (!courseUser) return null;
    return courseUser.userId;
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

  @OneToMany(() => Lesson, (lesson) => lesson.course)
  lessons: Lesson[];

  @Exclude()
  @OneToMany(() => CourseUser, (courseUsers) => courseUsers.course)
  courseUsers: CourseUser[];
}
