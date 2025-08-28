// Este código define una vista en la base de datos llamada `student_evaluations_view`, que combina información sobre las evaluaciones de los estudiantes. La vista utiliza una consulta SQL con una subconsulta para obtener los siguientes datos:
// 1. El ID del estudiante (`user_id`).
// 2. El ID del curso (`course_id`).
// 3. El ID de la evaluación (`evaluation_id`).
// 4. El título de la lección asociada a la evaluación.
// 5. La puntuación máxima obtenida en la evaluación.
// 6. El número de intentos realizados por el estudiante.
// 7. El ID del último intento de evaluación.
// La consulta utiliza una función `ROW_NUMBER()` para ordenar los intentos de evaluación por fecha, asegurando que se obtenga el intento más reciente para cada estudiante y evaluación.
// El resultado de la consulta es usado para crear una entidad `StudentEvaluationsView` en TypeORM, lo que permite acceder a estos datos de manera eficiente en el código de la aplicación.

import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  name: 'student_evaluations_view',
  expression: `WITH RankedEvaluations AS (SELECT ue.id                                                                        AS user_evaluation_id,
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
ORDER BY r.user_id, r.evaluation_id`,
})
export class StudentEvaluationsView {
  @ViewColumn({ name: 'user_id' })
  userId: number;

  @ViewColumn({ name: 'course_id' })
  courseId: number;

  @ViewColumn({ name: 'evaluation_id' })
  evaluationId: number;

  @ViewColumn({ name: 'title' })
  title: string;

  @ViewColumn({ name: 'max_score' })
  maxScore: number;

  @ViewColumn({ name: 'attempts' })
  attempts: number;

  @ViewColumn({ name: 'last_attempt_id' })
  lastAttemptId: number;
}
