import { MigrationInterface, QueryRunner } from "typeorm";

export class StudentWeeklyLogsView1733623168411 implements MigrationInterface {
    name = 'StudentWeeklyLogsView1733623168411'

    public async up(queryRunner: QueryRunner): Promise<void> {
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

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DELETE FROM "typeorm_metadata" WHERE "type" = $1 AND "name" = $2 AND "schema" = $3`, ["VIEW","student_weekly_logs","public"]);
        await queryRunner.query(`DROP VIEW "student_weekly_logs"`);
    }

}
