import { MigrationInterface, QueryRunner } from "typeorm";

export class UptLessons1732395209534 implements MigrationInterface {
    name = 'UptLessons1732395209534'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "lessons" DROP COLUMN "lesson_order"`);
        await queryRunner.query(`ALTER TABLE "lessons" ADD "description" character varying(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "lessons" ADD "order" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "lessons" ADD "is_draft" boolean NOT NULL DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "lessons" DROP COLUMN "is_draft"`);
        await queryRunner.query(`ALTER TABLE "lessons" DROP COLUMN "order"`);
        await queryRunner.query(`ALTER TABLE "lessons" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "lessons" ADD "lesson_order" integer NOT NULL`);
    }

}
