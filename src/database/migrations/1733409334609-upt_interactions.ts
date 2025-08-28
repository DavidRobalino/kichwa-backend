import { MigrationInterface, QueryRunner } from "typeorm";

export class UptInteractions1733409334609 implements MigrationInterface {
    name = 'UptInteractions1733409334609'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_5dcc06a511e0c54e7c6fa548f8a"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_57ea85677f6f6aa7051d0e99b95"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_aaa817d457acbf03600e01fdcf0"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_70d2948821ec7977c3476f46282"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ALTER COLUMN "lesson_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ALTER COLUMN "resource_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ALTER COLUMN "glossary_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ALTER COLUMN "evaluation_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ALTER COLUMN "action_timestamp" SET DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "weekly_logs" DROP COLUMN "register_at"`);
        await queryRunner.query(`ALTER TABLE "weekly_logs" ADD "register_at" date NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "check_interaction" CHECK ((lesson_id IS NOT NULL AND resource_id IS NULL AND glossary_id IS NULL AND evaluation_id IS NULL) OR (lesson_id IS NULL AND resource_id IS NOT NULL AND glossary_id IS NULL AND evaluation_id IS NULL) OR (lesson_id IS NULL AND resource_id IS NULL AND glossary_id IS NOT NULL AND evaluation_id IS NULL) OR (lesson_id IS NULL AND resource_id IS NULL AND glossary_id IS NULL AND evaluation_id IS NOT NULL))`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "unique_user_interaction" UNIQUE ("user_id", "lesson_id", "resource_id", "glossary_id", "evaluation_id")`);
        await queryRunner.query(`ALTER TABLE "weekly_logs" ADD CONSTRAINT "unique_user_register_log" UNIQUE ("user_id", "register_at")`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_5dcc06a511e0c54e7c6fa548f8a" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_57ea85677f6f6aa7051d0e99b95" FOREIGN KEY ("resource_id") REFERENCES "resources"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_aaa817d457acbf03600e01fdcf0" FOREIGN KEY ("glossary_id") REFERENCES "glossaries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_70d2948821ec7977c3476f46282" FOREIGN KEY ("evaluation_id") REFERENCES "evaluations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_70d2948821ec7977c3476f46282"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_aaa817d457acbf03600e01fdcf0"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_57ea85677f6f6aa7051d0e99b95"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_5dcc06a511e0c54e7c6fa548f8a"`);
        await queryRunner.query(`ALTER TABLE "weekly_logs" DROP CONSTRAINT "unique_user_register_log"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "unique_user_interaction"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "check_interaction"`);
        await queryRunner.query(`ALTER TABLE "weekly_logs" DROP COLUMN "register_at"`);
        await queryRunner.query(`ALTER TABLE "weekly_logs" ADD "register_at" TIMESTAMP WITH TIME ZONE NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ALTER COLUMN "action_timestamp" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ALTER COLUMN "evaluation_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ALTER COLUMN "glossary_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ALTER COLUMN "resource_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ALTER COLUMN "lesson_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_70d2948821ec7977c3476f46282" FOREIGN KEY ("evaluation_id") REFERENCES "evaluations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_aaa817d457acbf03600e01fdcf0" FOREIGN KEY ("glossary_id") REFERENCES "glossaries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_57ea85677f6f6aa7051d0e99b95" FOREIGN KEY ("resource_id") REFERENCES "resources"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_5dcc06a511e0c54e7c6fa548f8a" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
