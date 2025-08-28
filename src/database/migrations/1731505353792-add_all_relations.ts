import { MigrationInterface, QueryRunner } from "typeorm";

export class AddAllRelations1731505353792 implements MigrationInterface {
    name = 'AddAllRelations1731505353792'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "course_users" ("user_id" integer NOT NULL, "course_id" integer NOT NULL, "is_teacher" boolean NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_5ecf248343c9237dcfcb6c5964e" PRIMARY KEY ("user_id", "course_id"))`);
        await queryRunner.query(`CREATE TABLE "courses" ("id" SERIAL NOT NULL, "name" character varying(50) NOT NULL, "picture" text, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_3f70a487cc718ad8eda4e6d58c9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "glossaries" ("id" SERIAL NOT NULL, "lesson_id" integer NOT NULL, "title" character varying(255) NOT NULL, "content" json NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_ad2942fcc7161c744bba0b5ee36" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."user_interactions_action_type_enum" AS ENUM('view_lesson', 'download_resource', 'view_glossary', 'complete_evaluation')`);
        await queryRunner.query(`CREATE TABLE "user_interactions" ("id" SERIAL NOT NULL, "user_id" integer NOT NULL, "lesson_id" integer NOT NULL, "resource_id" integer NOT NULL, "glossary_id" integer NOT NULL, "evaluation_id" integer NOT NULL, "action_type" "public"."user_interactions_action_type_enum" NOT NULL, "action_timestamp" TIMESTAMP WITH TIME ZONE NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_173313ad3f40a2ae74b48f82dd7" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "resources" ("id" SERIAL NOT NULL, "lesson_id" integer NOT NULL, "name" character varying(255) NOT NULL, "url" text NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_632484ab9dff41bba94f9b7c85e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "user_lessons" ("id" SERIAL NOT NULL, "user_id" integer NOT NULL, "lesson_id" integer NOT NULL, "is_unlocked" boolean NOT NULL, "completed_at" TIMESTAMP WITH TIME ZONE NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_e8e8a32a31661537f30f4be373b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "lessons" ("id" SERIAL NOT NULL, "course_id" integer NOT NULL, "title" character varying(255) NOT NULL, "picture" text, "lesson_order" integer NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_9b9a8d455cac672d262d7275730" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "evaluations" ("id" SERIAL NOT NULL, "lesson_id" integer NOT NULL, "title" character varying(255) NOT NULL, "description" text NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_f683b433eba0e6dae7e19b29e29" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "correct_answers" ("id" SERIAL NOT NULL, "question_id" integer NOT NULL, "correct_answer" text NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_9774845e27d0898d99c97ed81ec" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "options" ("id" SERIAL NOT NULL, "question_id" integer NOT NULL, "option_text" text NOT NULL, "is_correct" boolean NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_d232045bdb5c14d932fba18d957" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."questions_type_enum" AS ENUM('multiple_choice', 'complete', 'true_false')`);
        await queryRunner.query(`CREATE TABLE "questions" ("id" SERIAL NOT NULL, "evaluation_id" integer NOT NULL, "title" text NOT NULL, "type" "public"."questions_type_enum" NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_08a6d4b0f49ff300bf3a0ca60ac" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "student_question_options" ("id" SERIAL NOT NULL, "student_answer_id" integer NOT NULL, "option_text" character varying(255) NOT NULL, "is_correct" boolean NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_991263e14d9062c156b182e8621" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "student_answers" ("id" SERIAL NOT NULL, "student_evaluation_id" integer NOT NULL, "question_id" integer NOT NULL, "question_text" text NOT NULL, "answer_text" text NOT NULL, "correct_answer" text NOT NULL, "is_correct" boolean NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_a3c7acfdbb35f59fc85e8cf5df0" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "user_evaluations" ("id" SERIAL NOT NULL, "user_id" integer NOT NULL, "evaluation_id" integer NOT NULL, "start_time" TIMESTAMP WITH TIME ZONE NOT NULL, "end_time" TIMESTAMP WITH TIME ZONE NOT NULL, "score" smallint NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_2c1c94b6ae2d0a82de660171041" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "weekly_logs" ("id" SERIAL NOT NULL, "user_id" integer NOT NULL, "register_at" TIMESTAMP WITH TIME ZONE NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_0f62f13bdeb5cb2c9c3ea1c4a9c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "course_users" ADD CONSTRAINT "FK_f007e18d8424da235dd03a4e5d0" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "course_users" ADD CONSTRAINT "FK_eede1bfc8fc620f4d21a7855d5e" FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "glossaries" ADD CONSTRAINT "FK_fd58bc421fd1fcca9fc557bb356" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_8165cbaf68d8c40e80bda6468a7" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_5dcc06a511e0c54e7c6fa548f8a" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_57ea85677f6f6aa7051d0e99b95" FOREIGN KEY ("resource_id") REFERENCES "resources"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_aaa817d457acbf03600e01fdcf0" FOREIGN KEY ("glossary_id") REFERENCES "glossaries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_interactions" ADD CONSTRAINT "FK_70d2948821ec7977c3476f46282" FOREIGN KEY ("evaluation_id") REFERENCES "evaluations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "resources" ADD CONSTRAINT "FK_8f294aae89a7693f9cec1a6723a" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_lessons" ADD CONSTRAINT "FK_23d86671266c94d90e7e5a9844d" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_lessons" ADD CONSTRAINT "FK_1ec25283d0c9c2c1de634786caa" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "lessons" ADD CONSTRAINT "FK_3c4e299cf8ed04093935e2e22fe" FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "evaluations" ADD CONSTRAINT "FK_fe870ba82dbc5566aacb045993e" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "correct_answers" ADD CONSTRAINT "FK_1bae619311f6f63c219c3d066f3" FOREIGN KEY ("question_id") REFERENCES "questions"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "options" ADD CONSTRAINT "FK_2bdd03245b8cb040130fe16f21d" FOREIGN KEY ("question_id") REFERENCES "questions"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "questions" ADD CONSTRAINT "FK_79eedc8544550a8022fc7befbba" FOREIGN KEY ("evaluation_id") REFERENCES "evaluations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_question_options" ADD CONSTRAINT "FK_1ff66aca0d0b387c402eb4a66f0" FOREIGN KEY ("student_answer_id") REFERENCES "student_answers"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_answers" ADD CONSTRAINT "FK_73364bc17fd058214277c9e9003" FOREIGN KEY ("question_id") REFERENCES "questions"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "student_answers" ADD CONSTRAINT "FK_1d0d159cc70575706e53e03bee3" FOREIGN KEY ("student_evaluation_id") REFERENCES "user_evaluations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_evaluations" ADD CONSTRAINT "FK_0d42feed6da5b45d71e5581b8bc" FOREIGN KEY ("evaluation_id") REFERENCES "evaluations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_evaluations" ADD CONSTRAINT "FK_51b6640c0129dbec4aed6ee800c" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "weekly_logs" ADD CONSTRAINT "FK_0f62f13bdeb5cb2c9c3ea1c4a9c" FOREIGN KEY ("id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "weekly_logs" DROP CONSTRAINT "FK_0f62f13bdeb5cb2c9c3ea1c4a9c"`);
        await queryRunner.query(`ALTER TABLE "user_evaluations" DROP CONSTRAINT "FK_51b6640c0129dbec4aed6ee800c"`);
        await queryRunner.query(`ALTER TABLE "user_evaluations" DROP CONSTRAINT "FK_0d42feed6da5b45d71e5581b8bc"`);
        await queryRunner.query(`ALTER TABLE "student_answers" DROP CONSTRAINT "FK_1d0d159cc70575706e53e03bee3"`);
        await queryRunner.query(`ALTER TABLE "student_answers" DROP CONSTRAINT "FK_73364bc17fd058214277c9e9003"`);
        await queryRunner.query(`ALTER TABLE "student_question_options" DROP CONSTRAINT "FK_1ff66aca0d0b387c402eb4a66f0"`);
        await queryRunner.query(`ALTER TABLE "questions" DROP CONSTRAINT "FK_79eedc8544550a8022fc7befbba"`);
        await queryRunner.query(`ALTER TABLE "options" DROP CONSTRAINT "FK_2bdd03245b8cb040130fe16f21d"`);
        await queryRunner.query(`ALTER TABLE "correct_answers" DROP CONSTRAINT "FK_1bae619311f6f63c219c3d066f3"`);
        await queryRunner.query(`ALTER TABLE "evaluations" DROP CONSTRAINT "FK_fe870ba82dbc5566aacb045993e"`);
        await queryRunner.query(`ALTER TABLE "lessons" DROP CONSTRAINT "FK_3c4e299cf8ed04093935e2e22fe"`);
        await queryRunner.query(`ALTER TABLE "user_lessons" DROP CONSTRAINT "FK_1ec25283d0c9c2c1de634786caa"`);
        await queryRunner.query(`ALTER TABLE "user_lessons" DROP CONSTRAINT "FK_23d86671266c94d90e7e5a9844d"`);
        await queryRunner.query(`ALTER TABLE "resources" DROP CONSTRAINT "FK_8f294aae89a7693f9cec1a6723a"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_70d2948821ec7977c3476f46282"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_aaa817d457acbf03600e01fdcf0"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_57ea85677f6f6aa7051d0e99b95"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_5dcc06a511e0c54e7c6fa548f8a"`);
        await queryRunner.query(`ALTER TABLE "user_interactions" DROP CONSTRAINT "FK_8165cbaf68d8c40e80bda6468a7"`);
        await queryRunner.query(`ALTER TABLE "glossaries" DROP CONSTRAINT "FK_fd58bc421fd1fcca9fc557bb356"`);
        await queryRunner.query(`ALTER TABLE "course_users" DROP CONSTRAINT "FK_eede1bfc8fc620f4d21a7855d5e"`);
        await queryRunner.query(`ALTER TABLE "course_users" DROP CONSTRAINT "FK_f007e18d8424da235dd03a4e5d0"`);
        await queryRunner.query(`DROP TABLE "weekly_logs"`);
        await queryRunner.query(`DROP TABLE "user_evaluations"`);
        await queryRunner.query(`DROP TABLE "student_answers"`);
        await queryRunner.query(`DROP TABLE "student_question_options"`);
        await queryRunner.query(`DROP TABLE "questions"`);
        await queryRunner.query(`DROP TYPE "public"."questions_type_enum"`);
        await queryRunner.query(`DROP TABLE "options"`);
        await queryRunner.query(`DROP TABLE "correct_answers"`);
        await queryRunner.query(`DROP TABLE "evaluations"`);
        await queryRunner.query(`DROP TABLE "lessons"`);
        await queryRunner.query(`DROP TABLE "user_lessons"`);
        await queryRunner.query(`DROP TABLE "resources"`);
        await queryRunner.query(`DROP TABLE "user_interactions"`);
        await queryRunner.query(`DROP TYPE "public"."user_interactions_action_type_enum"`);
        await queryRunner.query(`DROP TABLE "glossaries"`);
        await queryRunner.query(`DROP TABLE "courses"`);
        await queryRunner.query(`DROP TABLE "course_users"`);
    }

}
