import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdAccount1730739069195 implements MigrationInterface {
    name = 'UpdAccount1730739069195'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "accounts" DROP CONSTRAINT "unique_doctor_id"`);
        await queryRunner.query(`ALTER TABLE "accounts" DROP COLUMN "external_doctor_id"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "accounts" ADD "external_doctor_id" integer`);
        await queryRunner.query(`ALTER TABLE "accounts" ADD CONSTRAINT "unique_doctor_id" UNIQUE ("id", "external_doctor_id")`);
    }

}
