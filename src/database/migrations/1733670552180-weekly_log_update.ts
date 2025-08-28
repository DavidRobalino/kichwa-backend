import { MigrationInterface, QueryRunner } from "typeorm";

export class WeeklyLogUpdate1733670552180 implements MigrationInterface {
    name = 'WeeklyLogUpdate1733670552180'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "weekly_logs" DROP CONSTRAINT "unique_user_register_log"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "weekly_logs" ADD CONSTRAINT "unique_user_register_log" UNIQUE ("user_id", "register_at")`);
    }

}
