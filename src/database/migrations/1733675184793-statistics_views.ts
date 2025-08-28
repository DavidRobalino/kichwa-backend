import { MigrationInterface, QueryRunner } from "typeorm";

export class StatisticsViews1733675184793 implements MigrationInterface {
    name = 'StatisticsViews1733675184793'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "schema" = $3`, ["VIEW","student_weekly_logs","public"]);
        await queryRunner.query(`DROP VIEW "student_weekly_logs"`);
        await queryRunner.query(`CREATE VIEW "student_weekly_logs_view" AS 
    SELECT 
        user_id,       
        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 0) AS sunday_count,
        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 1) AS monday_count,
        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 2) AS tuesday_count,
        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 3) AS wednesday_count,
        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 4) AS thursday_count,
        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 5) AS friday_count,
        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 6) AS saturday_count
    FROM weekly_logs
    WHERE register_at >= date_trunc('week', CURRENT_DATE) 
	    AND register_at < date_trunc('week', CURRENT_DATE) + interval '7 days' 
    GROUP BY user_id;`);
        await queryRunner.query(`INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES (DEFAULT, $1, DEFAULT, $2, $3, $4)`, ["public","VIEW","student_weekly_logs_view","SELECT \n        user_id,       \n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 0) AS sunday_count,\n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 1) AS monday_count,\n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 2) AS tuesday_count,\n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 3) AS wednesday_count,\n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 4) AS thursday_count,\n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 5) AS friday_count,\n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 6) AS saturday_count\n    FROM weekly_logs\n    WHERE register_at >= date_trunc('week', CURRENT_DATE) \n\t    AND register_at < date_trunc('week', CURRENT_DATE) + interval '7 days' \n    GROUP BY user_id;"]);
        await queryRunner.query(`CREATE VIEW "evaluation_scores_view" AS WITH MaxScores AS (SELECT ue.user_id,
                          ue.evaluation_id,
                          MAX(ue.score) AS highest_score
                   FROM user_evaluations ue
                   GROUP BY ue.user_id, ue.evaluation_id),
     StudentScores AS (SELECT u.id                  AS student_id,
                              lessons.id            AS lesson_id,
                              MAX(ms.highest_score) AS highest_score
                       FROM lessons
                                INNER JOIN courses c ON c.id = lessons.course_id
                                INNER JOIN course_users cu ON cu.course_id = c.id
                                LEFT JOIN users u ON cu.user_id = u.id
                                LEFT JOIN evaluations e ON lessons.id = e.lesson_id
                                LEFT JOIN MaxScores ms ON e.id = ms.evaluation_id AND ms.user_id = u.id
                       GROUP BY u.id, lessons.id)
SELECT ss.lesson_id,
       COUNT(CASE WHEN ss.highest_score >= 14 THEN 1 END)                                 AS score_gte_14,
       COUNT(CASE WHEN ss.highest_score < 14 AND ss.highest_score IS NOT NULL THEN 1 END) AS score_lt_14,
       COUNT(CASE WHEN ss.highest_score IS NULL THEN 1 END)                               AS no_evaluation
FROM StudentScores ss
GROUP BY ss.lesson_id`);
        await queryRunner.query(`INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES (DEFAULT, $1, DEFAULT, $2, $3, $4)`, ["public","VIEW","evaluation_scores_view","WITH MaxScores AS (SELECT ue.user_id,\n                          ue.evaluation_id,\n                          MAX(ue.score) AS highest_score\n                   FROM user_evaluations ue\n                   GROUP BY ue.user_id, ue.evaluation_id),\n     StudentScores AS (SELECT u.id                  AS student_id,\n                              lessons.id            AS lesson_id,\n                              MAX(ms.highest_score) AS highest_score\n                       FROM lessons\n                                INNER JOIN courses c ON c.id = lessons.course_id\n                                INNER JOIN course_users cu ON cu.course_id = c.id\n                                LEFT JOIN users u ON cu.user_id = u.id\n                                LEFT JOIN evaluations e ON lessons.id = e.lesson_id\n                                LEFT JOIN MaxScores ms ON e.id = ms.evaluation_id AND ms.user_id = u.id\n                       GROUP BY u.id, lessons.id)\nSELECT ss.lesson_id,\n       COUNT(CASE WHEN ss.highest_score >= 14 THEN 1 END)                                 AS score_gte_14,\n       COUNT(CASE WHEN ss.highest_score < 14 AND ss.highest_score IS NOT NULL THEN 1 END) AS score_lt_14,\n       COUNT(CASE WHEN ss.highest_score IS NULL THEN 1 END)                               AS no_evaluation\nFROM StudentScores ss\nGROUP BY ss.lesson_id"]);
        await queryRunner.query(`CREATE VIEW "joined_students_notes_view" AS select 
       u.id                      AS user_id,
       lessons.id                AS lesson_id,
       u.first_name,
       u.last_name,
       (SELECT MAX(ue.score)
        FROM user_evaluations ue
        WHERE ue.evaluation_id = e.id
          and ue.user_id = u.id) AS highest_score
        from lessons
                inner join courses c on c.id = lessons.course_id
                inner join course_users cu on cu.course_id = c.id
                left join users u on cu.user_id = u.id
                left join evaluations e on lessons.id = e.lesson_id`);
        await queryRunner.query(`INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES (DEFAULT, $1, DEFAULT, $2, $3, $4)`, ["public","VIEW","joined_students_notes_view","select \n       u.id                      AS user_id,\n       lessons.id                AS lesson_id,\n       u.first_name,\n       u.last_name,\n       (SELECT MAX(ue.score)\n        FROM user_evaluations ue\n        WHERE ue.evaluation_id = e.id\n          and ue.user_id = u.id) AS highest_score\n        from lessons\n                inner join courses c on c.id = lessons.course_id\n                inner join course_users cu on cu.course_id = c.id\n                left join users u on cu.user_id = u.id\n                left join evaluations e on lessons.id = e.lesson_id"]);
        await queryRunner.query(`CREATE VIEW "answer_hits_failures_view" AS WITH MaxScores AS (SELECT ue.user_id,
                          ue.evaluation_id,
                          MAX(ue.score) AS highest_score
                   FROM user_evaluations ue
                   GROUP BY ue.user_id, ue.evaluation_id),
     FilteredAnswers AS (SELECT sa.question_id,
                                e.lesson_id,
                                sa.is_correct
                         FROM student_answers sa
                                  INNER JOIN user_evaluations ue ON sa.student_evaluation_id = ue.id
                                  INNER JOIN evaluations e ON ue.evaluation_id = e.id
                                  INNER JOIN MaxScores ms
                                             ON ue.user_id = ms.user_id
                                                 AND ue.evaluation_id = ms.evaluation_id
                                                 AND ue.score = ms.highest_score)
SELECT fa.lesson_id,
       fa.question_id,
       COUNT(CASE WHEN fa.is_correct = TRUE THEN 1 END)  AS hits,
       COUNT(CASE WHEN fa.is_correct = FALSE THEN 1 END) AS failures
FROM FilteredAnswers fa
GROUP BY fa.lesson_id, fa.question_id
ORDER BY fa.lesson_id ASC, fa.question_id ASC;`);
        await queryRunner.query(`INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES (DEFAULT, $1, DEFAULT, $2, $3, $4)`, ["public","VIEW","answer_hits_failures_view","WITH MaxScores AS (SELECT ue.user_id,\n                          ue.evaluation_id,\n                          MAX(ue.score) AS highest_score\n                   FROM user_evaluations ue\n                   GROUP BY ue.user_id, ue.evaluation_id),\n     FilteredAnswers AS (SELECT sa.question_id,\n                                e.lesson_id,\n                                sa.is_correct\n                         FROM student_answers sa\n                                  INNER JOIN user_evaluations ue ON sa.student_evaluation_id = ue.id\n                                  INNER JOIN evaluations e ON ue.evaluation_id = e.id\n                                  INNER JOIN MaxScores ms\n                                             ON ue.user_id = ms.user_id\n                                                 AND ue.evaluation_id = ms.evaluation_id\n                                                 AND ue.score = ms.highest_score)\nSELECT fa.lesson_id,\n       fa.question_id,\n       COUNT(CASE WHEN fa.is_correct = TRUE THEN 1 END)  AS hits,\n       COUNT(CASE WHEN fa.is_correct = FALSE THEN 1 END) AS failures\nFROM FilteredAnswers fa\nGROUP BY fa.lesson_id, fa.question_id\nORDER BY fa.lesson_id ASC, fa.question_id ASC;"]);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "schema" = $3`, ["VIEW","answer_hits_failures_view","public"]);
        await queryRunner.query(`DROP VIEW "answer_hits_failures_view"`);
        await queryRunner.query(`DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "schema" = $3`, ["VIEW","joined_students_notes_view","public"]);
        await queryRunner.query(`DROP VIEW "joined_students_notes_view"`);
        await queryRunner.query(`DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "schema" = $3`, ["VIEW","evaluation_scores_view","public"]);
        await queryRunner.query(`DROP VIEW "evaluation_scores_view"`);
        await queryRunner.query(`DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "schema" = $3`, ["VIEW","student_weekly_logs_view","public"]);
        await queryRunner.query(`DROP VIEW "student_weekly_logs_view"`);
        await queryRunner.query(`CREATE VIEW "student_weekly_logs" AS 
            SELECT 
                user_id,       
                COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 0) AS sunday_count,
                COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 1) AS monday_count,
                COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 2) AS tuesday_count,
                COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 3) AS wednesday_count,
                COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 4) AS thursday_count,
                COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 5) AS friday_count,
                COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 6) AS saturday_count
            FROM weekly_logs
            WHERE register_at >= date_trunc('week', CURRENT_DATE) 
                AND register_at < date_trunc('week', CURRENT_DATE) + interval '7 days' 
            GROUP BY user_id;`);
        await queryRunner.query(`INSERT INTO "typeorm_metadata"("database", "schema", "table", "type", "name", "value") VALUES (DEFAULT, $1, DEFAULT, $2, $3, $4)`, ["public","VIEW","student_weekly_logs","SELECT \n        user_id,       \n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 0) AS sunday_count,\n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 1) AS monday_count,\n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 2) AS tuesday_count,\n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 3) AS wednesday_count,\n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 4) AS thursday_count,\n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 5) AS friday_count,\n        COUNT(*) FILTER (WHERE EXTRACT(dow FROM register_at) = 6) AS saturday_count\n    FROM weekly_logs\n    WHERE register_at >= date_trunc('week', CURRENT_DATE) \n\t    AND register_at < date_trunc('week', CURRENT_DATE) + interval '7 days' \n    GROUP BY user_id;"]);    
    }

}
