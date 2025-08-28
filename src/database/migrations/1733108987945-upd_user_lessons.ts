import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdUserLessons1733108987945 implements MigrationInterface {
    name = 'UpdUserLessons1733108987945'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_lessons" DROP CONSTRAINT "PK_e8e8a32a31661537f30f4be373b"`);
        await queryRunner.query(`ALTER TABLE "user_lessons" DROP COLUMN "id"`);
        await queryRunner.query(`ALTER TABLE "user_lessons" ADD CONSTRAINT "PK_1cccd2255b1d6870859926ac3d8" PRIMARY KEY ("user_id", "lesson_id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_lessons" DROP CONSTRAINT "PK_1cccd2255b1d6870859926ac3d8"`);
        await queryRunner.query(`ALTER TABLE "user_lessons" ADD "id" SERIAL NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_lessons" ADD CONSTRAINT "PK_e8e8a32a31661537f30f4be373b" PRIMARY KEY ("id")`);
    }

}
