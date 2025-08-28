import { MigrationInterface, QueryRunner } from "typeorm";

export class UptStudentEvaluations1733426426657 implements MigrationInterface {
    name = 'UptStudentEvaluations1733426426657'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "student_answers" DROP CONSTRAINT "FK_1d0d159cc70575706e53e03bee3"`);
        await queryRunner.query(`ALTER TABLE "student_answers" DROP CONSTRAINT "FK_73364bc17fd058214277c9e9003"`);
        await queryRunner.query(`ALTER TABLE "student_question_options" DROP CONSTRAINT "FK_1ff66aca0d0b387c402eb4a66f0"`);
        await queryRunner.query(`ALTER TABLE "student_answers" DROP COLUMN "answer_text"`);
        await queryRunner.query(`ALTER TABLE "student_answers" DROP COLUMN "correct_answer"`);
        await queryRunner.query(`ALTER TABLE "student_answers" ADD "options" json NOT NULL DEFAULT '[]'`);
        await queryRunner.query(`ALTER TABLE "student_answers" ALTER COLUMN "question_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "user_evaluations" DROP COLUMN "score"`);
        await queryRunner.query(`ALTER TABLE "user_evaluations" ADD "score" numeric NOT NULL`);
        await queryRunner.query(`ALTER TABLE "student_answers" ADD CONSTRAINT "FK_73364bc17fd058214277c9e9003" FOREIGN KEY ("question_id") REFERENCES "questions"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_answers" ADD CONSTRAINT "FK_1d0d159cc70575706e53e03bee3" FOREIGN KEY ("student_evaluation_id") REFERENCES "user_evaluations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "student_answers" DROP CONSTRAINT "FK_1d0d159cc70575706e53e03bee3"`);
        await queryRunner.query(`ALTER TABLE "student_answers" DROP CONSTRAINT "FK_73364bc17fd058214277c9e9003"`);
        await queryRunner.query(`ALTER TABLE "user_evaluations" DROP COLUMN "score"`);
        await queryRunner.query(`ALTER TABLE "user_evaluations" ADD "score" smallint NOT NULL`);
        await queryRunner.query(`ALTER TABLE "student_answers" ALTER COLUMN "question_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "student_answers" DROP COLUMN "options"`);
        await queryRunner.query(`ALTER TABLE "student_answers" ADD "correct_answer" text NOT NULL`);
        await queryRunner.query(`ALTER TABLE "student_answers" ADD "answer_text" text NOT NULL`);
        await queryRunner.query(`ALTER TABLE "student_question_options" ADD CONSTRAINT "FK_1ff66aca0d0b387c402eb4a66f0" FOREIGN KEY ("student_answer_id") REFERENCES "student_answers"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_answers" ADD CONSTRAINT "FK_73364bc17fd058214277c9e9003" FOREIGN KEY ("question_id") REFERENCES "questions"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_answers" ADD CONSTRAINT "FK_1d0d159cc70575706e53e03bee3" FOREIGN KEY ("student_evaluation_id") REFERENCES "user_evaluations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
