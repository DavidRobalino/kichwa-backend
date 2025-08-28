// Esta clase define una vista de base de datos llamada 'joined_students_notes_view',
// que extrae la información de los estudiantes que están inscritos en un curso y sus evaluaciones,
// incluyendo el nombre y apellido del estudiante, el ID de la lección y el puntaje más alto alcanzado por el estudiante 
// en las evaluaciones asociadas a esa lección. La consulta SQL se encarga de unir las tablas de lecciones, cursos, 
// usuarios y evaluaciones para obtener estos datos.

import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  name: 'joined_students_notes_view',
  expression: `select 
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
                left join evaluations e on lessons.id = e.lesson_id`,
})
export class JoinedStudentsNotesView {
  @ViewColumn({ name: 'user_id' })
  userId: number;

  @ViewColumn({ name: 'lesson_id' })
  lessonId: number;

  @ViewColumn({ name: 'first_name' })
  firstName: number;

  @ViewColumn({ name: 'last_name' })
  lastName: number;

  @ViewColumn({ name: 'highest_score' })
  highestScore: number;
}
