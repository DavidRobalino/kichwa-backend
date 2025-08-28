// Esta clase define una vista de base de datos llamada 'evaluation_scores_view', 
// que calcula el puntaje más alto alcanzado por los estudiantes en cada lección, 
// y clasifica a los estudiantes en tres categorías: aquellos con puntajes mayores o iguales a 14 ('score_gte_14'), 
// aquellos con puntajes menores a 14 ('score_lt_14'), y aquellos que no tienen evaluación registrada ('no_evaluation').
// La consulta SQL utiliza subconsultas para obtener el puntaje más alto de cada estudiante en una evaluación, 
// y luego agrupa los resultados por lección.

import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  name: 'evaluation_scores_view',
  expression: `WITH MaxScores AS (SELECT ue.user_id,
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
GROUP BY ss.lesson_id`,
})
export class EvaluationScoresView {
  @ViewColumn({ name: 'lesson_id' })
  lessonId: number;

  @ViewColumn({ name: 'score_gte_14' })
  scoreGte14: number;

  @ViewColumn({ name: 'score_lt_14' })
  scoreLt14: number;

  @ViewColumn({ name: 'no_evaluation' })
  noEvaluation: number;
}
