import { QuestionType } from 'src/evaluations/entities/Question.entity';
import { ILesson } from '../types';

export const Lesson11: ILesson = {
  title: 'Chunka Shuk Yachay',
  description:
    'En esta unidad aprenderá a conjugar los verbos en tiempo FUTURO. Además, aprenderá más partículas que se usan en el Kichwa y también conocerá el uso de las oraciones imperativas.',
  picture: '/static/images/leccion-11.png',
  order: 11,
  isDraft: false,
  glossaries: [
    {
      title: 'Futuro: terminación de los verbos según los pronombres',
      content: [
        { spanish: 'Yo (acción)', kichwa: 'Ñuka -sha' },
        { spanish: 'Tú (acción)', kichwa: 'Kan, Kikin -nki' },
        { spanish: 'Él/Ella (acción)', kichwa: 'Pay -nka' },
        { spanish: 'Nosotros (acción)', kichwa: 'Ñukanchik -shun' },
        { spanish: 'Ustedes (acción)', kichwa: 'Kankuna, Kikinkuna -nkichik' },
        { spanish: 'Ellos/Ellas (acción)', kichwa: 'Paykuna -nkakuna/-nka' },
      ],
    },
    {
      title: 'Vocabulario',
      content: [
        { spanish: 'Cuánto, cuántos', kichwa: 'Mashna' },
        { spanish: 'Inicuo', kichwa: 'Millay' },
        { spanish: 'Muchacho, joven masculino', kichwa: 'Wampra' },
        { spanish: 'Muchacha, joven, femenino', kichwa: 'Kuytsa' },
        { spanish: 'Arriba/encima', kichwa: 'Jawa' },
        { spanish: 'Abajo/debajo', kichwa: 'Ura' },
        { spanish: 'Adentro', kichwa: 'Ukupi' },
        { spanish: 'Afuera', kichwa: 'Kancha' },
        { spanish: 'Izquierda', kichwa: 'Lluki lado' },
        { spanish: 'Derecha', kichwa: 'Alli lado' },
        { spanish: 'Más', kichwa: 'Ashtawan' },
        { spanish: 'Animal', kichwa: 'Wiwa' },
        { spanish: 'No, todavía', kichwa: 'Manarak' },
      ],
    },
    {
      title: 'Verbos',
      content: [
        { spanish: 'Mostrar', kichwa: 'Rikuchina' },
        { spanish: 'Regalar', kichwa: 'Karana' },
        { spanish: 'Comprar', kichwa: 'Rantina' },
        { spanish: 'Vender', kichwa: 'Katuna' },
        { spanish: 'Salir', kichwa: 'Lluksina' },
        { spanish: 'Faltar, no haber', kichwa: 'Illna' },
        { spanish: 'Dar', kichwa: 'Kuna' },
        { spanish: 'Caminar', kichwa: 'Purina' },
        { spanish: 'Recordar', kichwa: 'Yuyarina' },
        { spanish: 'Correr', kichwa: 'Kallpana' },
        { spanish: 'Gobernar, mandar', kichwa: 'Mandana' },
        { spanish: 'Cuidar', kichwa: 'Cuidana' },
        { spanish: 'Edificar, construir', kichwa: 'Shayachina' },
        { spanish: 'Nombrar', kichwa: 'Shutichina' },
      ],
    },
    {
      title: 'Oraciones imperativas',
      content: [
        { spanish: '¡Ven!', kichwa: '¡Shamuy!' },
        { spanish: '¡Come!', kichwa: '¡Mikuy!' },
        { spanish: '¡Mire por favor!', kichwa: '¡Rikupay!' },
        { spanish: '¡Vengan!', kichwa: '¡Shamuychik!' },
        { spanish: '¡Coman!', kichwa: '¡Mikuychik!' },
        { spanish: '¡Vean, por favor!', kichwa: '¡Rikupaychik!' },
        { spanish: '¡Vé!', kichwa: '¡Ri!' },
        { spanish: '¡Sal!', kichwa: '¡Llukshi!' },
        { spanish: '¡Ve!', kichwa: '¡Ri!' },
        { spanish: '¡Sal!', kichwa: '¡Llukshi!' },
        { spanish: '¡Vengan!', kichwa: '¡Richik!' },
        { spanish: '¡Coman!', kichwa: '¡Mikuychik!' },
      ],
    },
    {
      title: 'Partículas',
      content: [
        { spanish: 'Paylla shamurka', kichwa: 'Él vino solo' },
        { spanish: 'Mamalla', kichwa: 'mamita' },
        { spanish: '¡Rikuylla!', kichwa: 'Mira no más' },
        { spanish: 'Llakilla', kichwa: 'tristemente' },
        { spanish: 'Shinallatakmi', kichwa: 'así mismo, exactamente' },
        { spanish: 'Ñukallatak', kichwa: 'yo mismo' },
        { spanish: 'Wawkipura', kichwa: 'Entre hermanos' },
        { spanish: 'Umasapa', kichwa: 'Cabezón' },
        { spanish: 'Rukuyana', kichwa: 'Llegar a ser viejo' },
        { spanish: 'Kawsanakuna', kichwa: 'Vivir junto con otros' },
      ],
    },
  ],
  resources: [
    {
      name: 'Futuro: terminación de los verbos según los pronombres',
      url: '/static/pdfs/lesson-11/verbos-futuro.pdf',
    },
    {
      name: 'Vocabulario',
      url: '/static/pdfs/lesson-11/vocabulario.pdf',
    },
    {
      name: 'Verbos',
      url: '/static/pdfs/lesson-11/verbos.pdf',
    },
    {
      name: 'Oraciones imperativas',
      url: '/static/pdfs/lesson-11/oraciones-imperativas.pdf',
    },
    {
      name: 'Partículas',
      url: '/static/pdfs/lesson-11/particulas.pdf',
    },
  ],
  evaluations: [
    {
      title: 'Lección 11',
      description: 'Descripción 11',
      questions: [
        {
          title: 'Muchachi ________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'wampra', isRight: true }],
        },
        {
          title: 'Adentro ________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'ukupi', isRight: true }],
        },
        {
          title: 'Animal ________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'wiwa', isRight: true }],
        },
        {
          title: 'Regalar ________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'karana', isRight: true }],
        },
        {
          title: 'Caminar ________',
          type: QuestionType.COMPLETE,
          options: [{ text: 'purina', isRight: true }],
        },
        {
          title:
            'La particula pura significa entre y da la idea de cooperación',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'La particula mari  se usa con las partes del cuerpo',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title:
            'La particula sapa  indica la idea de algo absoluto o definitivo',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: 'La particula ya  significa llegar a ser',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'La particula naku no se usa en verbos',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
      ],
    },
  ],
};
