import { MigrationInterface, QueryRunner } from "typeorm";

export class UptInteractionsUniques1733410817163 implements MigrationInterface {
    name = 'UptInteractionsUniques1733410817163'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "check_interaction"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "unique_user_interaction"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "unique_user_evaluation_interaction" UNIQUE ("user_id", "evaluation_id")`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "unique_user_glossary_interaction" UNIQUE ("user_id", "glossary_id")`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "unique_user_resource_interaction" UNIQUE ("user_id", "resource_id")`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "unique_user_lesson_interaction" UNIQUE ("user_id", "lesson_id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "unique_user_lesson_interaction"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "unique_user_resource_interaction"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "unique_user_glossary_interaction"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "unique_user_evaluation_interaction"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "unique_user_interaction" UNIQUE ("user_id", "lesson_id", "resource_id", "glossary_id", "evaluation_id")`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "check_interaction" CHECK ((((lesson_id IS NOT NULL) AND (resource_id IS NULL) AND (glossary_id IS NULL) AND (evaluation_id IS NULL)) OR ((lesson_id IS NULL) AND (resource_id IS NOT NULL) AND (glossary_id IS NULL) AND (evaluation_id IS NULL)) OR ((lesson_id IS NULL) AND (resource_id IS NULL) AND (glossary_id IS NOT NULL) AND (evaluation_id IS NULL)) OR ((lesson_id IS NULL) AND (resource_id IS NULL) AND (glossary_id IS NULL) AND (evaluation_id IS NOT NULL))))`);
    }

}
