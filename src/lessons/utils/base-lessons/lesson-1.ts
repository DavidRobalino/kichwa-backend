import { QuestionType } from 'src/evaluations/entities/Question.entity';
import { ILesson } from '../types';

export const Lesson1: ILesson = {
  title: 'Shuk Yachay',
  description:
    'En esta unidad aprenderás las expresiones comúnmente utilizadas en el idioma Kichwa, y las partes básicas de las oraciones como son los pronombres, y los artículos',
  picture: '/static/images/leccion-1.png',
  order: 1,
  isDraft: false,
  glossaries: [
    {
      title: 'Expresiones útiles',
      content: [
        { spanish: 'Buenos Días', kichwa: 'Alli punlla' },
        { spanish: 'Buenas Tardes', kichwa: 'Alli chishi' },
        { spanish: 'Buenas Noches', kichwa: 'Alli tuta' },
        { spanish: '¿Cuál es tu nombre?', kichwa: 'Ima shuti kanki' },
        { spanish: 'Mi nombre es:', kichwa: 'Ñuka shutimi kan:' },
        { spanish: '¿Cómo estás?', kichwa: 'Imanalla kanki' },
        { spanish: 'Bien', kichwa: 'Allilla' },
        { spanish: 'Mas o menos', kichwa: 'Shina Shinalla' },
        { spanish: 'Mal', kichwa: 'Mana Allichu' },
        { spanish: 'No estoy bien', kichwa: 'Mana allichu kani' },
        { spanish: '¿Dónde vives?', kichwa: 'Maipi kawsanwi' },
        { spanish: 'Yo vivo en', kichwa: 'Ñukaka ……. kawsani' },
      ],
    },
    {
      title: 'Pronombres personales',
      content: [
        { spanish: 'Yo', kichwa: 'Ñuca' },
        { spanish: 'Tú', kichwa: 'Can' },
        { spanish: 'Él', kichwa: 'Pai' },
        { spanish: 'Ella', kichwa: 'Pai' },
        { spanish: 'Nosotros', kichwa: 'Ñucanchij' },
        { spanish: 'Ellos', kichwa: 'Paicuna' },
      ],
    },
    {
      title: 'Artículos',
      content: [
        { spanish: 'El', kichwa: 'Chai' },
        { spanish: 'La', kichwa: 'Chai' },
        { spanish: 'Las', kichwa: 'Chai al final usar la palabra Cuna' },
        { spanish: 'Los', kichwa: 'Chai al final usar la palabra Cuna' },
        { spanish: 'Un', kichwa: 'Shuj' },
        { spanish: 'Una', kichwa: 'Shuj' },
        { spanish: 'Unos', kichwa: 'Achca' },
        { spanish: 'Unas', kichwa: 'Achca' },
      ],
    },
  ],
  resources: [
    {
      name: 'Expresiones útiles',
      url: '/static/pdfs/lesson-1/expresiones.pdf',
    },
    {
      name: 'Pronombres personales',
      url: '/static/pdfs/lesson-1/pronombres.pdf',
    },
    { name: 'Artículos', url: '/static/pdfs/lesson-1/articulos.pdf' },
  ],
  evaluations: [
    {
      title: 'Lección 1',
      description: 'Descripción 1',
      questions: [
        {
          title: 'Alli ________. (Buenos días)',
          type: QuestionType.COMPLETE,
          options: [{ text: 'punlla', isRight: true }],
        },
        {
          title: '_____ shuti David mikan. (Mi nombre es David)',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Ñuka', isRight: true }],
        },
        {
          title: '___ sisa. (La flor)',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Chai', isRight: true }],
        },
        {
          title: '___ tanda. (El pan)',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Chai', isRight: true }],
        },
        {
          title: 'Imanalla ______. (¿Cómo estás?)',
          type: QuestionType.COMPLETE,
          options: [{ text: 'Kanki', isRight: true }],
        },
        {
          title: 'Alli punlla significa buenas tardes.',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: 'Maipi kawsanwi significa ¿Dónde vives?',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'Yo vivo en Quito se dice: Ñukaka Quito kawsani',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'Nosotros se dice Paicuna.',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title:
            'Cuando nos preguntan ¿Ima shuti kanki?, debemos responder: Ñuka shuti David kan_____.',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
      ],
    },
  ],
};
