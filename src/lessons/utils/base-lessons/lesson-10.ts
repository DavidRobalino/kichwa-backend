import { QuestionType } from 'src/evaluations/entities/Question.entity';
import { ILesson } from '../types';

export const Lesson10: ILesson = {
  title: 'Chunka Yachay',
  description:
    'En esta unidad aprenderá a conjugar los verbos en tiempo pasado, para ello lo hare usando el Verbo Decir (Nina) Además, aprenderá a usar las Partículas y también seguirá aumentando su conocimiento con mas Verbos.',
  picture: '/static/images/leccion-10.png',
  order: 10,
  isDraft: false,
  glossaries: [
    {
      title:
        'Terminación para los verbos según los pronombres en Tiempo Pasado',
      content: [
        { kichwa: 'Ñuka -rkani', spanish: 'Yo (pasado)' },
        { kichwa: 'Kan, Kikin -rkanki', spanish: 'Tú/Usted (pasado)' },
        { kichwa: 'Pay -rka', spanish: 'Él/Ella (pasado)' },
        { kichwa: 'Ñukanchik -rkanchik', spanish: 'Nosotros (pasado)' },
        {
          kichwa: 'Kankuna, Kikinkuna -rkankichik',
          spanish: 'Ustedes (pasado)',
        },
        { kichwa: 'Paykuna -rkakuna/-rka', spanish: 'Ellos/Ellas (pasado)' },
      ],
    },
    {
      title: 'Conjugación del verbo decir en Tiempo Pasado',
      content: [
        { kichwa: 'Ñuka nirkani', spanish: 'Yo dije' },
        { kichwa: 'Kan/kikin nirkanki', spanish: 'Tú dijiste' },
        { kichwa: 'Pay nirka', spanish: 'Él dijo' },
        { kichwa: 'Ñukanchik nirkanchik', spanish: 'Nosotros dijimos' },
        {
          kichwa: 'Kankuna/ kikinkuna nirkankichik',
          spanish: 'Ustedes dijeron',
        },
        { kichwa: 'Paykuna nirka/ nirkakuna', spanish: 'Ellos dijeron' },
      ],
    },
    {
      title: 'Verbos',
      content: [
        { spanish: 'Querer', kichwa: 'Kuyana/Munana' },
        { spanish: 'acción de estar listo, ya', kichwa: 'Ñachu' },
        { spanish: 'Sentarse', kichwa: 'Chachina' },
        { spanish: 'Reventar', kichwa: 'Tukyay' },
        { spanish: 'Dar', kichwa: 'Kuna' },
        { spanish: 'Tener', kichwa: 'Charina' },
        { spanish: 'Venir', kichwa: 'Shamuna' },
        { spanish: 'Ir', kichwa: 'Rina' },
        { spanish: 'Permitir', kichwa: 'Sakina' },
        { spanish: 'Saber', kichwa: 'Yachana' },
        { spanish: 'Poder', kichwa: 'Pudina' },
        { spanish: 'Crear', kichwa: 'Ushana' },
        { spanish: 'Crecer', kichwa: 'Wiñana' },
        { spanish: 'Aprender', kichwa: 'Yachakuna' },
        { spanish: 'Existir', kichwa: 'Tiyana' },
        { spanish: 'Creer', kichwa: 'Krina' },
        { spanish: 'Poner', kichwa: 'Churana' },
        { spanish: 'Lavar la cara o manos', kichwa: 'Mayllana' },
        { spanish: 'Lavar ropa', kichwa: 'Takshana' },
      ],
    },
    {
      title: 'Partículas',
      content: [
        {
          spanish:
            'Indica la dirección hacia la cual la persona u objeto se dirige.\n¿A dónde vas? A mi casa.',
          kichwa: '-man\n ¿Maymantak rinki? Wasiman',
        },
        {
          spanish:
            'Se coloca entre la raíz del verbo y su terminación para mostrar respeto.\n¿Cómo te llamas? ',
          kichwa: '-pa\n ¿Ima shutitak kapanki?',
        },
        {
          spanish:
            'En medio del verbo indica que una persona esta haciendo que otra complete la acción.\nHacer que otro coma',
          kichwa: '-chi\n Mikuchina',
        },
        {
          spanish:
            'Significa para indicando propósito.\nYo voy allá para verlo.',
          kichwa: '-kapak\n Ñukata payta rikunkapakmi chayman rini.',
        },
        {
          spanish: 'Denota dueño o posedor.\nHombre casado',
          kichwa: '-yuk Warmiyuk',
        },
        {
          spanish:
            'Se utiliza para re enfatizar la orden.\n Es mas fuerte que Shamuy',
          kichwa: '-yari\n Shamuyari',
        },
        {
          spanish: 'Significa probablemente\nTal vez él habló.\n',
          kichwa: '-cha/chari>\n Paycha rimarka',
        },
        {
          spanish: 'Significa hasta.\nVamos hasta Quito',
          kichwa: '-Kama\n Quitokamami rinchik.',
        },
      ],
    },
  ],
  resources: [
    {
      name: 'Terminación para los verbos según los pronombres en Tiempo Pasado',
      url: '/static/pdfs/lesson-10/pasado-pronombres.pdf',
    },
    {
      name: 'Conjugación del verbo decir en Tiempo Pasado',
      url: '/static/pdfs/lesson-10/pasado-decir.pdf',
    },
    {
      name: 'Verbos',
      url: '/static/pdfs/lesson-10/verbos.pdf',
    },
    {
      name: 'Partículas',
      url: '/static/pdfs/lesson-10/particulas.pdf',
    },
  ],
  evaluations: [
    {
      title: 'Lección 10',
      description: 'Descripción 10',
      questions: [
        {
          title: 'La particula man se usa para mostrar respeto',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: 'La particula kapak significa para indicando proposito',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'La particula cha/chari significa hasta',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: 'La particula yuk denota dueño p posedor',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'La particula yari se usa para re enfatizar la orden',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'Querer se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'ñachu', isRight: false },
            { text: 'chachina', isRight: false },
            { text: 'kuyana', isRight: true },
            { text: 'sakina', isRight: false },
          ],
        },
        {
          title: 'Dar se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'kuna', isRight: true },
            { text: 'charina', isRight: false },
            { text: 'rina', isRight: false },
            { text: 'ñachu', isRight: false },
          ],
        },
        {
          title: 'Creer se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'pudina', isRight: false },
            { text: 'krina', isRight: true },
            { text: 'churana', isRight: false },
            { text: 'ñachu', isRight: false },
          ],
        },
        {
          title: 'Aprender se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'yachakuna', isRight: true },
            { text: 'tiyana', isRight: false },
            { text: 'sakina', isRight: false },
            { text: 'mayllana', isRight: false },
          ],
        },
        {
          title: 'Lavar ropa se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'mayllana', isRight: false },
            { text: 'munana', isRight: false },
            { text: 'takshana', isRight: true },
            { text: 'sakina', isRight: false },
          ],
        },
      ],
    },
  ],
};
