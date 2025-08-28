import { MigrationInterface, QueryRunner } from "typeorm";

export class UptUserLessons1733498884885 implements MigrationInterface {
    name = 'UptUserLessons1733498884885'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_lessons" ALTER COLUMN "completed_at" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_lessons" ALTER COLUMN "completed_at" SET NOT NULL`);
    }

}
