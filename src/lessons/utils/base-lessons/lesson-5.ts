import { QuestionType } from 'src/evaluations/entities/Question.entity';
import { ILesson } from '../types';

export const Lesson5: ILesson = {
  title: 'Pishka Yachay',
  description:
    'En esta unidad aprenderá el vocabulario respectivo sobre las cosas de la casa y del aula.',
  picture: '/static/images/leccion-5.png',
  order: 5,
  isDraft: false,
  glossaries: [
    {
      title: 'Cosas de la casa',
      content: [
        { spanish: 'Casa', kichwa: 'Wasi' },
        { spanish: 'Suelo', kichwa: 'Pamba' },
        { spanish: 'Pared', kichwa: 'Pirka' },
        { spanish: 'Puerta', kichwa: 'Punku' },
        { spanish: 'Ventana', kichwa: 'Tuku' },
        { spanish: 'Leña', kichwa: 'Yanta' },
        { spanish: 'Fuego', kichwa: 'Nina' },
        { spanish: 'Fósforo', kichwa: 'Pakuyla' },
        { spanish: 'Mesa', kichwa: 'Pataku' },
        { spanish: 'Silla', kichwa: 'Tiyarina' },
        { spanish: 'Cucharón', kichwa: 'Mama wisha' },
        { spanish: 'Cuchara', kichwa: 'Wisha' },
        { spanish: 'Olla', kichwa: 'Manka' },
        { spanish: 'Almohada', kichwa: 'Kawitu' },
        { spanish: 'Cama', kichwa: 'Sawna' },
        { spanish: 'Cobija', kichwa: 'Katana' },
        { spanish: 'Ducha', kichwa: 'Armana Uku' },
      ],
    },
    {
      title: 'Partes de la casa',
      content: [
        { spanish: 'Cocina', kichwa: 'Yanuna Uku' },
        { spanish: 'Baño', kichwa: 'Ishpana Uku' },
        { spanish: 'Dormitorio', kichwa: 'Puñuna Uku' },
      ],
    },
    {
      title: 'Cosas del aula',
      content: [
        { spanish: 'Profesor', kichwa: 'Yachachijk' },
        { spanish: 'Estudiante', kichwa: 'Yachakuk' },
        { spanish: 'Pupitre', kichwa: 'Banco tiyarina' },
        { spanish: 'Libro', kichwa: 'Kamu' },
        { spanish: 'Silla', kichwa: 'Tiyarina' },
        { spanish: 'Mesa', kichwa: 'Pataku' },
        { spanish: 'Bandera', kichwa: 'Wipala' },
        { spanish: 'Pizarrón', kichwa: 'Killkana Pirka' },
        { spanish: 'Lápiz', kichwa: 'Killkana Kaspi' },
      ],
    },
  ],
  resources: [
    {
      name: 'Cosas de la casa',
      url: '/static/pdfs/lesson-5/cosas-casa.pdf',
    },
    {
      name: 'Partes de la casa',
      url: '/static/pdfs/lesson-5/partes-casa.pdf',
    },
    {
      name: 'Cosas del aula',
      url: '/static/pdfs/lesson-5/cosas-aula.pdf',
    },
  ],
  evaluations: [
    {
      title: 'Lección 5',
      description: 'Descripción 5',
      questions: [
        {
          title: 'Cocina se dice Yanuna Uku',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'Profesor se dice yachakuk',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: 'Olla se dice manka',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'Casa se dice Yanta',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: 'Baño se dice Puñuna Uku',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: 'Casa ______',
          type: QuestionType.COMPLETE,
          options: [{ text: 'wasi', isRight: true }],
        },
        {
          title: 'Dormitorio ______',
          type: QuestionType.COMPLETE,
          options: [{ text: 'ishpana uku', isRight: true }],
        },
        {
          title: 'Libro ______',
          type: QuestionType.COMPLETE,
          options: [{ text: 'kamu', isRight: true }],
        },
        {
          title: 'Lápiz ______',
          type: QuestionType.COMPLETE,
          options: [{ text: 'killkana kaspi', isRight: true }],
        },
        {
          title: 'Bandera ______',
          type: QuestionType.COMPLETE,
          options: [{ text: 'wipala', isRight: true }],
        },
      ],
    },
  ],
};
