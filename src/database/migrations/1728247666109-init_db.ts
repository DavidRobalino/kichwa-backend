import { MigrationInterface, QueryRunner } from "typeorm";

export class InitDb1728247666109 implements MigrationInterface {
    name = 'InitDb1728247666109'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "accounts" ("id" SERIAL NOT NULL, "email" character varying(150) NOT NULL, "password" text NOT NULL, "recovery_token" text, "refresh_token" text, "is_active" boolean NOT NULL DEFAULT true, "external_doctor_id" integer, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "last_login_at" TIMESTAMP WITH TIME ZONE, CONSTRAINT "unique_doctor_id" UNIQUE ("external_doctor_id", "id"), CONSTRAINT "unique_account_email" UNIQUE ("email"), CONSTRAINT "PK_5a7a02c20412299d198e097a8fe" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "account_role" ("role_id" integer NOT NULL, "account_id" integer NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_769a92b0cf8acea684503433aa1" PRIMARY KEY ("role_id", "account_id"))`);
        await queryRunner.query(`CREATE TABLE "roles" ("id" SERIAL NOT NULL, "name" character varying(32) NOT NULL, "description" character varying(64) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_c1433d71a4838793a49dcad46ab" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "account_role" ADD CONSTRAINT "FK_9a9f1af0ee8fab2683a16e8df7e" FOREIGN KEY ("account_id") REFERENCES "accounts"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "account_role" ADD CONSTRAINT "FK_8fc1d56b9c10594179b5d0762f6" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "account_role" DROP CONSTRAINT "FK_8fc1d56b9c10594179b5d0762f6"`);
        await queryRunner.query(`ALTER TABLE "account_role" DROP CONSTRAINT "FK_9a9f1af0ee8fab2683a16e8df7e"`);
        await queryRunner.query(`DROP TABLE "roles"`);
        await queryRunner.query(`DROP TABLE "account_role"`);
        await queryRunner.query(`DROP TABLE "accounts"`);
    }

}
