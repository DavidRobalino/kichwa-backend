import { QuestionType } from 'src/evaluations/entities/Question.entity';
import { ILesson } from '../types';

export const lesson9: ILesson = {
  title: 'Iskun Yachay',
  description:
    'En esta unidad aprenderá como se dicen las partículas en Kichwa y también a saber en qué momento utilizar cada una de ellas. Aumentará su conocimiento del idioma al aprender nuevas palabras con vocabulario.',
  picture: '/static/images/leccion-9.png',
  order: 9,
  isDraft: false,
  glossaries: [
    {
      title: 'Partículas',
      content: [
        {
          kichwa: '-pa\n(Monicapa misi)',
          spanish: 'Da la idea de posesión.\n Ejemplo: El gato de Mónica',
        },
        {
          kichwa: '-pash / -pish\n (Nuka mama taytapash)',
          spanish: "Significan 'y' o 'también'.\n Ejemplo: Mi madre y padre",
        },
        {
          kichwa: '-pi\n (Ñuka wasipi)',
          spanish: "Significa 'en'.\n Ejemplo: En mi casa",
        },
        {
          kichwa: '-mi\n (Juanka rikunmi)',
          spanish:
            'Da énfasis a la palabra a la cual se añade. Ejemplo: Juan sí ve',
        },
        {
          kichwa: '-ka\n (Kanka Kawsankimi)',
          spanish:
            'Identifica quién está ejecutando la acción.\n Ejemplo: Tú vienes',
        },
        {
          kichwa: '-ta\n (Payka ñukata rikunmi)',
          spanish:
            'Identifica quién o qué recibe la acción.\n Ejemplo: Él me ve a mí',
        },
        {
          kichwa: '-chu\n (Kanka allkuta charinkichu?)',
          spanish:
            'Indica que la pregunta espera una respuesta de sí o no.\n Ejemplo: ¿Tú perro tienes?',
        },
        {
          kichwa: '-chu (acompañada de mana) (Paytaka mana juyanchu)\n',
          spanish: 'Significa negación.\n Ejemplo: Él no la ama',
        },
        {
          kichwa: '-tak\n (¿Pitak kan?)',
          spanish:
            'Se añade a las palabras interrogativas como un signo de interrogación verbal.\n Ejemplo: ¿Quién es?',
        },
        {
          kichwa: '-ta\n (Lunestami shamunka)',
          spanish:
            "Significa 'a' cuando hablamos de tiempo.\n Ejemplo: Él viene el lunes",
        },
      ],
    },
    {
      title: 'Pronombres interrogativos',
      content: [
        { kichwa: 'Ima', spanish: 'Qué' },
        { kichwa: 'Maykan', spanish: 'Cuál' },
        { kichwa: 'Pi', spanish: 'Quién' },
        { kichwa: 'Pipactak', spanish: 'De quién' },
        { kichwa: 'Imamanta', spanish: 'Por qué' },
        { kichwa: 'Imashina', spanish: 'Cómo' },
        { kichwa: 'Maypi', spanish: 'En dónde' },
        { kichwa: 'Maymanta', spanish: 'De dónde' },
        { kichwa: 'Mayman', spanish: 'A dónde' },
        { kichwa: 'Maykankuna', spanish: 'Cuáles' },
        { kichwa: 'Ima hora', spanish: 'Cuándo' },
        { kichwa: 'Ari', spanish: 'Sí' },
        { kichwa: 'Mana', spanish: 'No' },
      ],
    },
    {
      title: 'Preguntas',
      content: [
        { kichwa: 'Ima', spanish: 'Qué' },
        { kichwa: 'Maykan', spanish: 'Cuál' },
        { kichwa: 'Pi', spanish: 'Quién' },
        { kichwa: 'Pipactak', spanish: 'De quién' },
        { kichwa: 'Imamanta', spanish: 'Por qué' },
        { kichwa: 'Imashina', spanish: 'Cómo' },
        { kichwa: 'Maypi', spanish: 'En dónde' },
        { kichwa: 'Maymanta', spanish: 'De dónde' },
        { kichwa: 'Mayman', spanish: 'A dónde' },
        { kichwa: 'Maykankuna', spanish: 'Cuáles' },
        { kichwa: 'Ima hora', spanish: 'Cuándo' },
        { kichwa: 'Ari', spanish: 'Sí' },
        { kichwa: 'Mana', spanish: 'No' },
      ],
    },
    {
      title: 'Vocabulario',
      content: [
        { kichwa: 'Ima', spanish: 'Qué' },
        { kichwa: 'Maykan', spanish: 'Cuál' },
        { kichwa: 'Pi', spanish: 'Quién' },
        { kichwa: 'Pipactak', spanish: 'De quién' },
        { kichwa: 'Imamanta', spanish: 'Por qué' },
        { kichwa: 'Imashina', spanish: 'Cómo' },
        { kichwa: 'Maypi', spanish: 'En dónde' },
        { kichwa: 'Maymanta', spanish: 'De dónde' },
        { kichwa: 'Mayman', spanish: 'A dónde' },
        { kichwa: 'Maykankuna', spanish: 'Cuáles' },
        { kichwa: 'Ima hora', spanish: 'Cuándo' },
        { kichwa: 'Ari', spanish: 'Sí' },
        { kichwa: 'Mana', spanish: 'No' },
      ],
    },
  ],
  resources: [
    {
      name: 'Partículas',
      url: '/static/pdfs/lesson-9/particulas.pdf',
    },
    {
      name: 'Pronombres interrogativos',
      url: '/static/pdfs/lesson-9/pronombres.pdf',
    },
    { name: 'Preguntas', url: '/static/pdfs/lesson-9/preguntas.pdf' },
    { name: 'Vocabulario', url: '/static/pdfs/lesson-9/vocabulario.pdf' },
  ],
  evaluations: [
    {
      title: 'Lección 9',
      description: 'Descripción 9',
      questions: [
        {
          title: 'Cual se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'ima', isRight: false },
            { text: 'maykan', isRight: true },
            { text: 'pipactak', isRight: false },
            { text: 'maykan', isRight: false },
          ],
        },
        {
          title: 'Como se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'maykan', isRight: false },
            { text: 'maypi', isRight: false },
            { text: 'imashina', isRight: true },
            { text: 'ima', isRight: false },
          ],
        },
        {
          title: 'A donde se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'maypi', isRight: false },
            { text: 'maymanta', isRight: false },
            { text: 'mayman', isRight: true },
            { text: 'maykankuna', isRight: false },
          ],
        },
        {
          title: 'Cuando se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'ima hora', isRight: true },
            { text: 'mayman', isRight: false },
            { text: 'maykankuna', isRight: false },
            { text: 'maypi', isRight: false },
          ],
        },
        {
          title: 'De quien se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'mayman', isRight: false },
            { text: 'pipactak', isRight: true },
            { text: 'imashina', isRight: false },
            { text: 'maypi', isRight: false },
          ],
        },
        {
          title: '¿Quién es? __________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Pitak kan?', isRight: true }],
        },
        {
          title: '¿De donde eres? __________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Maymantatak kanki?', isRight: true }],
        },
        {
          title: '¿Quién eres? __________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Pitak kanki?', isRight: true }],
        },
        {
          title: '¿A dónde vas? __________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Maymantak rinki?', isRight: true }],
        },
        {
          title: '¿En donde vives? __________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Maypitak kawsanki?', isRight: true }],
        },
      ],
    },
  ],
};
