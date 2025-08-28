import { MigrationInterface, QueryRunner } from "typeorm";

export class UptWeeklyLogs1733490483113 implements MigrationInterface {
    name = 'UptWeeklyLogs1733490483113'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "weekly_logs" DROP CONSTRAINT "FK_0f62f13bdeb5cb2c9c3ea1c4a9c"`);
        await queryRunner.query(`ALTER TABLE "weekly_logs" ADD CONSTRAINT "FK_b4dc06eede0bc611d500343b8ac" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "weekly_logs" DROP CONSTRAINT "FK_b4dc06eede0bc611d500343b8ac"`);
        await queryRunner.query(`ALTER TABLE "weekly_logs" ADD CONSTRAINT "FK_0f62f13bdeb5cb2c9c3ea1c4a9c" FOREIGN KEY ("id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
