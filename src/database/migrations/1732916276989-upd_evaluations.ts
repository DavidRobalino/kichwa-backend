import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdEvaluations1732916276989 implements MigrationInterface {
    name = 'UpdEvaluations1732916276989'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "resources" DROP CONSTRAINT "FK_8f294aae89a7693f9cec1a6723a"`);
        await queryRunner.query(`ALTER TABLE "glossaries" DROP CONSTRAINT "FK_fd58bc421fd1fcca9fc557bb356"`);
        await queryRunner.query(`ALTER TABLE "questions" ADD "options" json NOT NULL DEFAULT '[]'`);
        await queryRunner.query(`ALTER TABLE "glossaries" ALTER COLUMN "content" SET DEFAULT '[]'`);
        await queryRunner.query(`ALTER TABLE "resources" ADD CONSTRAINT "FK_8f294aae89a7693f9cec1a6723a" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "glossaries" ADD CONSTRAINT "FK_fd58bc421fd1fcca9fc557bb356" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "correct_answers" DROP CONSTRAINT "FK_1bae619311f6f63c219c3d066f3"`);
        await queryRunner.query(`ALTER TABLE "options" DROP CONSTRAINT "FK_2bdd03245b8cb040130fe16f21d"`);
        await queryRunner.query(`DROP TABLE "correct_answers"`);
        await queryRunner.query(`DROP TABLE "options"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "glossaries" DROP CONSTRAINT "FK_fd58bc421fd1fcca9fc557bb356"`);
        await queryRunner.query(`ALTER TABLE "resources" DROP CONSTRAINT "FK_8f294aae89a7693f9cec1a6723a"`);
        await queryRunner.query(`ALTER TABLE "glossaries" ALTER COLUMN "content" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "questions" DROP COLUMN "options"`);
        await queryRunner.query(`ALTER TABLE "glossaries" ADD CONSTRAINT "FK_fd58bc421fd1fcca9fc557bb356" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "resources" ADD CONSTRAINT "FK_8f294aae89a7693f9cec1a6723a" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`CREATE TABLE "correct_answers" ("id" SERIAL NOT NULL, "question_id" integer NOT NULL, "correct_answer" text NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_9774845e27d0898d99c97ed81ec" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "options" ("id" SERIAL NOT NULL, "question_id" integer NOT NULL, "option_text" text NOT NULL, "is_correct" boolean NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_d232045bdb5c14d932fba18d957" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "correct_answers" ADD CONSTRAINT "FK_1bae619311f6f63c219c3d066f3" FOREIGN KEY ("question_id") REFERENCES "questions"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "options" ADD CONSTRAINT "FK_2bdd03245b8cb040130fe16f21d" FOREIGN KEY ("question_id") REFERENCES "questions"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
