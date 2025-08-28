import { MigrationInterface, QueryRunner } from "typeorm";

export class UptStudentEvaluationsV21733426982492 implements MigrationInterface {
    name = 'UptStudentEvaluationsV21733426982492'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."student_answers_type_enum" AS ENUM('multiple_choice', 'complete', 'true_false')`);
        await queryRunner.query(`ALTER TABLE "student_answers" ADD "type" "public"."student_answers_type_enum" NOT NULL`);
        await queryRunner.query(`DROP TABLE "student_question_options"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "student_answers" DROP COLUMN "type"`);
        await queryRunner.query(`DROP TYPE "public"."student_answers_type_enum"`);
        await queryRunner.query(`CREATE TABLE "student_question_options" ("id" SERIAL NOT NULL, "student_answer_id" integer NOT NULL, "option_text" character varying(255) NOT NULL, "is_correct" boolean NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_991263e14d9062c156b182e8621" PRIMARY KEY ("id"))`);
    }

}
