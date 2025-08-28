// Esta clase define una vista de base de datos llamada 'student_badges_view',
// que calcula y agrupa información sobre las interacciones de los estudiantes con las lecciones y evaluaciones.
// Para cada estudiante, la vista cuenta el número total de lecciones, evaluaciones, evaluaciones dentro de un rango de puntuación (14-19),
// y evaluaciones con puntaje perfecto (20). La consulta SQL une las tablas de interacciones de usuario y evaluaciones para obtener estos datos.

import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  name: 'student_badges_view',
  expression: `
  SELECT 
    ui.user_id, 
    COUNT(ui.lesson_id) AS lessons, 
    COUNT(DISTINCT ui.evaluation_id) AS evaluations,
    COUNT(*) FILTER (WHERE ue.score BETWEEN 14 AND 19) AS evaluations_in_range,
    COUNT(*) FILTER (WHERE ue.score = 20) AS evaluations_perfect_score
  FROM user_interactions AS ui
  LEFT JOIN user_evaluations AS ue 
    ON ui.user_id = ue.user_id AND ui.evaluation_id = ue.evaluation_id
  GROUP BY ui.user_id;`,
})
export class StudentBadgesView {
  @ViewColumn({ name: 'user_id' })
  userId: number;

  @ViewColumn({ name: 'evaluations' })
  evaluations: number;

  @ViewColumn({ name: 'lessons' })
  lessons: number;

  @ViewColumn({ name: 'evaluations_in_range' })
  evaluationsInRange: number;

  @ViewColumn({ name: 'evaluations_perfect_score' })
  evaluationsPerfectScore: number;
}
