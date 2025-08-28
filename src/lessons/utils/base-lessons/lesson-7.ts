import { QuestionType } from 'src/evaluations/entities/Question.entity';
import { ILesson } from '../types';

export const Lesson7: ILesson = {
  title: 'Canchis Yachay',
  description:
    'En esta unidad aprenderá como se dicen los verbos más utilizados en Kichwa Además, El estudiante logrará entender cómo se realiza la conjugación de los verbos en tiempo presente.',
  picture: '/static/images/leccion-7.png',
  order: 7,
  isDraft: false,
  glossaries: [
    {
      title: 'Verbos más utilizados',
      content: [
        { spanish: 'Hablar', kichwa: 'Parlana' },
        { spanish: 'Enseñar', kichwa: 'Yachachina' },
        { spanish: 'Cortar', kichwa: 'Cuchuna' },
        { spanish: 'Cocinar', kichwa: 'Yanuna' },
        { spanish: 'Sentarse', kichwa: 'Tiyarina' },
        { spanish: 'Escribir', kichwa: 'Killkana/escribina' },
        { spanish: 'Pensar', kichwa: 'Yuyana' },
        { spanish: 'Tener', kichwa: 'Charina' },
        { spanish: 'Vender', kichwa: 'Jatuna' },
        { spanish: 'Comer', kichwa: 'Mikuna' },
        { spanish: 'Mirar', kichwa: 'Rikuna' },
        { spanish: 'Contar', kichwa: 'Yupana' },
        { spanish: 'Morder', kichwa: 'Kanina' },
        { spanish: 'Pintar', kichwa: 'Pintana' },
        { spanish: 'Leer', kichwa: 'Liyina' },
        { spanish: 'Aprender', kichwa: 'Yachana' },
        { spanish: 'Amar', kichwa: 'Kuyana' },
        { spanish: 'Creer', kichwa: 'Krina' },
        { spanish: 'Seguir', kichwa: 'Katina' },
        { spanish: 'Acercarse', kichwa: 'Kuchuyana' },
        { spanish: 'Enviar', kichwa: 'Kachana' },
        { spanish: 'Guiar', kichwa: 'Pushana' },
        { spanish: 'Ser', kichwa: 'Kana' },
        { spanish: 'Decir', kichwa: 'Nina' },
        { spanish: 'Recordar', kichwa: 'Yuyarina' },
        { spanish: 'Morir', kichwa: 'Wañuna' },
      ],
    },
    {
      title: 'Terminaciones para los verbos según los pronombres',
      content: [
        { spanish: 'Ñuka (Yo)', kichwa: '-ni' },
        { spanish: 'Kan/Kikin (Tú)', kichwa: '-nki' },
        { spanish: 'Pay (Él/Ella)', kichwa: '-n' },
        { spanish: 'Ñukanchik (Nosotros)', kichwa: '-nchik' },
        { spanish: 'Kankuna/Kikinkuna (Ustedes)', kichwa: '-nkichik' },
        { spanish: 'Paykuna (Ellos/Ellas)', kichwa: '-nkuna/-n' },
      ],
    },
    {
      title: 'Conjugación del verbo ser en presente',
      content: [
        { spanish: 'Ñuka kani (Yo soy)', kichwa: 'Yo soy' },
        { spanish: 'Kan kanki (Tú eres)', kichwa: 'Tú eres' },
        { spanish: 'Kikin kanki (Usted es)', kichwa: 'Usted es' },
        { spanish: 'Pay kan (Él es, Ella es)', kichwa: 'Él es, Ella es' },
        {
          spanish: 'Ñukanchik kanchik (Nosotros somos)',
          kichwa: 'Nosotros somos',
        },
        {
          spanish: 'Kankuna kankichik (Ustedes son, informal)',
          kichwa: 'Ustedes son (informal)',
        },
        {
          spanish: 'Kikinkuna Kankichik (Ustedes son, informal)',
          kichwa: 'Ustedes son (informal)',
        },
        { spanish: 'Paykuna kan/kankuna (Ellos son)', kichwa: 'Ellos son' },
      ],
    },
    {
      title: 'Estructura de oraciones',
      content: [
        { spanish: 'Mi nombre es Juan', kichwa: 'Ñuca shuti Juanmican' },
        {
          spanish: 'Tú tienes una casa grande',
          kichwa: 'Kanka jatun wasuyujmi cangui',
        },
        {
          spanish: 'Él vive en Galápagos',
          kichwa: 'Paica Galapagospimi causan',
        },
        {
          spanish: 'Nosotros somos 4 hijos',
          kichwa: 'Ñucanchikca chushcu churicunami canchik',
        },
        {
          spanish: 'Ustedes son profesores',
          kichwa: 'Cancunaca yachachijcunami canguichij',
        },
        {
          spanish: 'Ellos tienen un perro',
          kichwa: 'Paicunaca shuj ashcuyujmi',
        },
        {
          spanish: 'El alumno escribe con el lápiz',
          kichwa: 'Yachajca lapizhuanmi quishcacun',
        },
        {
          spanish: 'El chico está aprendiendo',
          kichwa: 'Chai wambraca yachacunmi',
        },
        { spanish: 'El profesor enseña', kichwa: 'Paica Yachachinmi' },
        {
          spanish: 'Los alumnos se sientan',
          kichwa: 'Chai Yachajcunaca tiyarinmi',
        },
      ],
    },
  ],
  resources: [
    {
      name: 'Verbos más utilizados',
      url: '/static/pdfs/lesson-7/verbos.pdf',
    },
    {
      name: 'Terminaciones para los verbos según los pronombres',
      url: '/static/pdfs/lesson-7/terminaciones.pdf',
    },
    {
      name: 'Conjugación del verbo ser en presente',
      url: '/static/pdfs/lesson-7/conjugacion.pdf',
    },
    {
      name: 'Estructura de oraciones',
      url: '/static/pdfs/lesson-7/oraciones.pdf',
    },
  ],
  evaluations: [
    {
      title: 'Lección 7',
      description: 'Descripción 7',
      questions: [
        {
          title: 'Hablar se dice yachachina',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: 'Cocinar se dice yanuna',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'Pensar se dice yuyana',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'Comer se dice mikuna',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'Amar se dice yachana',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: 'Mi nombre es Juan _____________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Ñuka shuti Juanmican', isRight: true }],
        },
        {
          title: 'El vive en Quito _____________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Paica Quitopimi causan', isRight: true }],
        },
        {
          title: 'El profesor enseña _____________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Paica yachachinmi', isRight: true }],
        },
        {
          title: 'Ellos tienen un perro _____________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Paicunaca shuj ashcuyujmi', isRight: true }],
        },
        {
          title: 'Nosotros somos 4 hijos _____________',
          type: QuestionType.COMPLETE,
          options: [
            { text: 'Ñucanchikca chuscu churicunami canchik', isRight: true },
          ],
        },
      ],
    },
  ],
};
