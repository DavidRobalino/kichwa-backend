import { QuestionType } from 'src/evaluations/entities/Question.entity';
import { ILesson } from '../types';

export const Lesson6: ILesson = {
  title: 'Sukta Yachay',
  description:
    'En esta unidad conocerá algunas palabras para que pueda aprender como se dice algunas cosas de la naturaleza en Kichwa. El estudiante comenzara aprendiendo algunos adjetivos que se usan en el diario vivir.',
  picture: '/static/images/leccion-6.png',
  order: 6,
  isDraft: false,
  glossaries: [
    {
      title: 'Cosas de la Naturaleza',
      content: [
        { spanish: 'Nube', kichwa: 'Puyu' },
        { spanish: 'Nevado', kichwa: 'Rasu' },
        { spanish: 'Río', kichwa: 'Mayu' },
        { spanish: 'Arco iris', kichwa: 'Kuychi' },
        { spanish: 'Laguna', kichwa: 'Hatun kucha' },
        { spanish: 'Camino', kichwa: 'Ñan' },
        { spanish: 'Cascada', kichwa: 'Pakcha' },
        { spanish: 'Piedra', kichwa: 'Rumi' },
        { spanish: 'Montaña', kichwa: 'Urku' },
        { spanish: 'Rayo', kichwa: 'Illapa' },
        { spanish: 'Corral', kichwa: 'Kincha' },
        { spanish: 'Selva', kichwa: 'Sacha' },
        { spanish: 'Lodo', kichwa: 'Turu' },
        { spanish: 'Paja', kichwa: 'Uksha' },
        { spanish: 'Fuego', kichwa: 'Nina' },
        { spanish: 'Aire', kichwa: 'Wayra' },
        { spanish: 'Hierba', kichwa: 'Kiwa' },
        { spanish: 'Valle', kichwa: 'Pampa' },
        { spanish: 'Lluvia', kichwa: 'Tamya' },
        { spanish: 'Amanecer', kichwa: 'Pacaricun' },
        { spanish: 'Sol', kichwa: 'Inti' },
      ],
    },
    {
      title: 'Clima',
      content: [
        { spanish: '¿Hace buen tiempo?', kichwa: '¿Alli tiempochu?' },
        { spanish: 'Hace buen tiempo', kichwa: 'Alli tiempomi' },
        { spanish: 'Hace mal tiempo', kichwa: 'Mana allí tiempochu' },
        { spanish: 'Hace sol', kichwa: 'Intikunmi' },
        { spanish: 'Hace frío', kichwa: 'Chiirimi' },
        { spanish: 'Hace calor', kichwa: 'Cunucmi' },
        { spanish: 'Hace viento', kichwa: 'Wayrami' },
        { spanish: 'Está lloviendo', kichwa: 'Tamyacunmi' },
        { spanish: 'Está granizando', kichwa: 'Runtucunmi' },
        { spanish: 'Está nevando', kichwa: 'Rasucunmi' },
      ],
    },
    {
      title: 'Planta y Vegetales',
      content: [
        { spanish: 'Ortiga', kichwa: 'Chini' },
        { spanish: 'Flor', kichwa: 'Sisa' },
        { spanish: 'Pasto', kichwa: 'Kiwa' },
        { spanish: 'Madera', kichwa: 'Kaspi' },
        { spanish: 'Clavel', kichwa: 'Wayta' },
        { spanish: 'Árbol', kichwa: 'Yura, kiru' },
        { spanish: 'Penco', kichwa: 'Chawar' },
        { spanish: 'Raíz', kichwa: 'Sapi' },
      ],
    },
    {
      title: 'Adjetivos',
      content: [
        { spanish: 'Pequeño', kichwa: 'Uchilla' },
        { spanish: 'Grande', kichwa: 'Jatun' },
        { spanish: 'Alto', kichwa: 'Jatun' },
        { spanish: 'Delgado', kichwa: 'Chuso' },
        { spanish: 'Gordo', kichwa: 'Huira' },
        { spanish: 'Bravo', kichwa: 'Fiña' },
        { spanish: 'Enojado', kichwa: 'Fama' },
        { spanish: 'Feliz', kichwa: 'Kushilla' },
        { spanish: 'Simpático', kichwa: 'Alaja' },
        { spanish: 'Triste', kichwa: 'Llakilla' },
      ],
    },
  ],
  resources: [
    {
      name: 'Cosas de la Naturaleza',
      url: '/static/pdfs/lesson-6/naturaleza.pdf',
    },
    {
      name: 'Clima',
      url: '/static/pdfs/lesson-6/clima.pdf',
    },
    {
      name: 'Plantas y Vegetales',
      url: '/static/pdfs/lesson-6/plantas.pdf',
    },
    {
      name: 'Adjetivos',
      url: '/static/pdfs/lesson-6/adjetivos.pdf',
    },
  ],
  evaluations: [
    {
      title: 'Lección 6',
      description: 'Descripción 6',
      questions: [
        {
          title: 'Camino ______',
          type: QuestionType.COMPLETE,
          options: [{ text: 'ñan', isRight: true }],
        },
        {
          title: 'Aire ______',
          type: QuestionType.COMPLETE,
          options: [{ text: 'wayra', isRight: true }],
        },
        {
          title: 'Sol ______',
          type: QuestionType.COMPLETE,
          options: [{ text: 'inti', isRight: true }],
        },
        {
          title: 'Fuego ______',
          type: QuestionType.COMPLETE,
          options: [{ text: 'nina', isRight: true }],
        },
        {
          title: 'Lluvia ______',
          type: QuestionType.COMPLETE,
          options: [{ text: 'tamya', isRight: true }],
        },
        {
          title: 'Pequeño se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'sisa', isRight: false },
            { text: 'uchilla', isRight: true },
            { text: 'huira', isRight: false },
            { text: 'fama', isRight: false },
          ],
        },
        {
          title: 'Alto se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'fama', isRight: false },
            { text: 'kushilla', isRight: false },
            { text: 'jatun', isRight: true },
            { text: 'huira', isRight: false },
          ],
        },
        {
          title: 'Hace sol se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'chiirimi', isRight: false },
            { text: 'intikunmi', isRight: true },
            { text: 'wayrami', isRight: false },
            { text: 'wayrami', isRight: false },
          ],
        },
        {
          title: 'Hace sol se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'chiirimi', isRight: false },
            { text: 'intikunmi', isRight: true },
            { text: 'wayrami', isRight: false },
            { text: 'chiirimi', isRight: false },
          ],
        },
        {
          title: 'Hace viento se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'wayrami', isRight: true },
            { text: 'cunucmi', isRight: false },
            { text: 'chiirimi', isRight: false },
            { text: '¿mana allí tiempochu?', isRight: false },
          ],
        },
        {
          title: '¿Hace buen tiempo? se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: '¿alli tiempichu?', isRight: true },
            { text: '¿allí tiempimi?', isRight: false },
            { text: '¿mana allí tiempochu?', isRight: false },
            { text: 'chiirimi', isRight: false },
          ],
        },
      ],
    },
  ],
};
