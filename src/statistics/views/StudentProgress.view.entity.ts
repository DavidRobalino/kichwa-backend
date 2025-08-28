// Esta clase define una vista de base de datos llamada 'student_progress_view',
// que calcula el progreso de los estudiantes basado en sus interacciones con las lecciones, recursos, glosarios y evaluaciones.
// Para cada estudiante, la vista cuenta el número de lecciones, recursos, glosarios y evaluaciones con los que han interactuado,
// agrupados por el ID de usuario.

import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  name: 'student_progress_view',
  expression: `SELECT 
	ui.user_id, 
	count (ui.lesson_id) lessons, 
	count (ui.resource_id) resources, 
	count (ui.glossary_id) glossaries, 
	count (ui.evaluation_id) evaluations
FROM user_interactions as ui
group by ui.user_id`,
})
export class StudentProgressView {
  @ViewColumn({ name: 'user_id' })
  userId: number;

  @ViewColumn({ name: 'lessons' })
  lessons: number;

  @ViewColumn({ name: 'resources' })
  resources: number;

  @ViewColumn({ name: 'glossaries' })
  glossaries: number;

  @ViewColumn({ name: 'evaluations' })
  evaluations: number;
}
