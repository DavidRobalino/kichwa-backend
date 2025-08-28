import { MigrationInterface, QueryRunner } from "typeorm";

export class DeletedAtLesson1738097822858 implements MigrationInterface {
    name = 'DeletedAtLesson1738097822858'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "lessons" ADD "deleted_at" TIMESTAMP WITH TIME ZONE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "lessons" DROP COLUMN "deleted_at"`);
    }

}
