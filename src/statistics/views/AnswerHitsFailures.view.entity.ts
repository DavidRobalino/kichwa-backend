// Esta clase define una vista de base de datos llamada 'answer_hits_failures_view', 
// que calcula la cantidad de respuestas correctas ('hits') y incorrectas ('failures') 
// por cada pregunta en una lección, basándose en las respuestas de los estudiantes y el puntaje más alto obtenido por cada estudiante en una evaluación. 
// Utiliza una consulta SQL compleja con subconsultas para filtrar las respuestas correctas e incorrectas, 
// agrupándolas por lección y pregunta, y ordenándolas por lección y pregunta.

import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  name: 'answer_hits_failures_view',
  expression: `WITH MaxScores AS (SELECT ue.user_id,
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
ORDER BY fa.lesson_id ASC, fa.question_id ASC;`,
})
export class AnswerHitsFailuresView {
  @ViewColumn({ name: 'lesson_id' })
  lessonId: number;

  @ViewColumn({ name: 'question_id' })
  questionId: number;

  @ViewColumn({ name: 'hits' })
  hits: number;

  @ViewColumn({ name: 'failures' })
  failures: number;
}
