import { MigrationInterface, QueryRunner } from "typeorm";

export class StudentBadgesView1733619163690 implements MigrationInterface {
    name = 'StudentBadgesView1733619163690'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE VIEW "student_badges_view" AS 
  SELECT 
    ui.user_id, 
    COUNT(ui.lesson_id) AS lessons, 
    COUNT(DISTINCT ui.evaluation_id) AS evaluations,
    COUNT(*) FILTER (WHERE ue.score BETWEEN 14 AND 19) AS evaluations_in_range,
    COUNT(*) FILTER (WHERE ue.score = 20) AS evaluations_perfect_score
  FROM user_interactions AS ui
  LEFT JOIN user_evaluations AS ue 
    ON ui.user_id = ue.user_id AND ui.evaluation_id = ue.evaluation_id
  GROUP BY ui.user_id;`);
        await queryRunner.query(`INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES (DEFAULT, $1, DEFAULT, $2, $3, $4)`, ["public","VIEW","student_badges_view","SELECT \n    ui.user_id, \n    COUNT(ui.lesson_id) AS lessons, \n    COUNT(DISTINCT ui.evaluation_id) AS evaluations,\n    COUNT(*) FILTER (WHERE ue.score BETWEEN 14 AND 19) AS evaluations_in_range,\n    COUNT(*) FILTER (WHERE ue.score = 20) AS evaluations_perfect_score\n  FROM user_interactions AS ui\n  LEFT JOIN user_evaluations AS ue \n    ON ui.user_id = ue.user_id AND ui.evaluation_id = ue.evaluation_id\n  GROUP BY ui.user_id;"]);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "schema" = $3`, ["VIEW","student_badges_view","public"]);
        await queryRunner.query(`DROP VIEW "student_badges_view"`);
    }

}
