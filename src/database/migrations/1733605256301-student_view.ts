import { MigrationInterface, QueryRunner } from "typeorm";

export class StudentView1733605256301 implements MigrationInterface {
    name = 'StudentView1733605256301'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE VIEW "student_progress_view" AS SELECT 
	ui.user_id, 
	count (ui.lesson_id) lessons, 
	count (ui.resource_id) resources, 
	count (ui.glossary_id) glossaries, 
	count (ui.evaluation_id) evaluations
FROM user_interactions as ui
group by ui.user_id`);
        await queryRunner.query(`INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES (DEFAULT, $1, DEFAULT, $2, $3, $4)`, ["public","VIEW","student_progress_view","SELECT \n\tui.user_id, \n\tcount (ui.lesson_id) lessons, \n\tcount (ui.resource_id) resources, \n\tcount (ui.glossary_id) glossaries, \n\tcount (ui.evaluation_id) evaluations\nFROM user_interactions as ui\ngroup by ui.user_id"]);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "schema" = $3`, ["VIEW","student_progress_view","public"]);
        await queryRunner.query(`DROP VIEW "student_progress_view"`);
    }

}
