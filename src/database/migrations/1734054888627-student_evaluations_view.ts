import { MigrationInterface, QueryRunner } from "typeorm";

export class StudentEvaluationsView1734054888627 implements MigrationInterface {
    name = 'StudentEvaluationsView1734054888627'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE VIEW "student_evaluations_view" AS WITH RankedEvaluations AS (SELECT ue.id                                                                        AS user_evaluation_id,
                                  ue.user_id,
                                  l.course_id,
                                  l.title,
                                  ue.evaluation_id,
                                  ue.score,
                                  ROW_NUMBER()
                                  OVER (PARTITION BY ue.user_id, ue.evaluation_id ORDER BY ue.created_at DESC) AS rn
                           FROM user_evaluations ue
                                    INNER JOIN evaluations e ON ue.evaluation_id = e.id
                                    INNER JOIN lessons l ON e.lesson_id = l.id)
SELECT r.user_id,
       r.course_id,
       r.evaluation_id,
       r.title,
       MAX(r.score)         AS max_score,
       COUNT(*)             AS attempts,
       r.user_evaluation_id AS last_attempt_id
FROM RankedEvaluations r
WHERE r.rn = 1
GROUP BY r.user_id, r.course_id, r.evaluation_id, r.title, r.user_evaluation_id
ORDER BY r.user_id, r.evaluation_id`);
        await queryRunner.query(`INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES (DEFAULT, $1, DEFAULT, $2, $3, $4)`, ["public","VIEW","student_evaluations_view","WITH RankedEvaluations AS (SELECT ue.id                                                                        AS user_evaluation_id,\n                                  ue.user_id,\n                                  l.course_id,\n                                  l.title,\n                                  ue.evaluation_id,\n                                  ue.score,\n                                  ROW_NUMBER()\n                                  OVER (PARTITION BY ue.user_id, ue.evaluation_id ORDER BY ue.created_at DESC) AS rn\n                           FROM user_evaluations ue\n                                    INNER JOIN evaluations e ON ue.evaluation_id = e.id\n                                    INNER JOIN lessons l ON e.lesson_id = l.id)\nSELECT r.user_id,\n       r.course_id,\n       r.evaluation_id,\n       r.title,\n       MAX(r.score)         AS max_score,\n       COUNT(*)             AS attempts,\n       r.user_evaluation_id AS last_attempt_id\nFROM RankedEvaluations r\nWHERE r.rn = 1\nGROUP BY r.user_id, r.course_id, r.evaluation_id, r.title, r.user_evaluation_id\nORDER BY r.user_id, r.evaluation_id"]);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "schema" = $3`, ["VIEW","student_evaluations_view","public"]);
        await queryRunner.query(`DROP VIEW "student_evaluations_view"`);
    }

}
