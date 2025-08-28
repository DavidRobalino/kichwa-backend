// Esta clase define una vista de base de datos llamada 'student_weekly_logs_view',
// que calcula la cantidad de registros de actividad de un estudiante durante cada día de la semana (de domingo a sábado).
// Los registros se filtran para solo incluir aquellos de la semana actual, y se cuentan las actividades realizadas por cada estudiante
// en cada uno de los días de la semana, agrupados por el ID de usuario.

import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  name: 'student_weekly_logs_view',
  expression: `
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
    GROUP BY user_id;`,
})
export class StudentWeeklyLogsView {
  @ViewColumn({ name: 'user_id' })
  userId: number;

  @ViewColumn({ name: 'sunday_count' })
  sundayCount: number;

  @ViewColumn({ name: 'monday_count' })
  mondayCount: number;

  @ViewColumn({ name: 'tuesday_count' })
  tuesdayCount: number;

  @ViewColumn({ name: 'wednesday_count' })
  wednesdayCount: number;

  @ViewColumn({ name: 'thursday_count' })
  thursdayCount: number;

  @ViewColumn({ name: 'friday_count' })
  fridayCount: number;

  @ViewColumn({ name: 'saturday_count' })
  saturdayCount: number;
}
