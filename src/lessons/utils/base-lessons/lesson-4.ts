import { QuestionType } from 'src/evaluations/entities/Question.entity';
import { ILesson } from '../types';

export const Lesson4: ILesson = {
  title: 'Chusku Yachay',
  description:
    'En esta unidad aprenderá como expresarse con cortesía, además conocerá como despedirse correctamente. El estudiante logrará reconocer los alimentos más utilizados en el idioma Kichwa.',
  picture: '/static/images/leccion-4.png',
  order: 4,
  isDraft: false,
  glossaries: [
    {
      title: 'Cortesías',
      content: [
        { spanish: 'Buenísimo', kichwa: 'Allimi' },
        { spanish: 'Por favor', kichwa: 'Ama shina Kashpa' },
        { spanish: 'Escuche por favor', kichwa: 'Kai favortaca uyay' },
        { spanish: 'Podemos pasar', kichwa: 'Pasay valinchijchu' },
        { spanish: 'Gracias', kichwa: 'Pagui' },
        { spanish: 'Invíteme a entrar', kichwa: '¡Mingachiway!' },
        { spanish: 'Siga adelante, entre por favor.', kichwa: '¡Mingaripay!' },
        { spanish: 'Esta pasando el día', kichwa: 'Ñami punlla pasacun' },
      ],
    },
    {
      title: 'Despedidas',
      content: [
        { spanish: 'Hasta mañana', kichwa: 'Kayakama' },
        {
          spanish: 'Nos vemos otro día',
          kichwa: 'Shuktaj punlla rikunakuchun',
        },
        { spanish: 'Adiós', kichwa: 'Tupashun' },
        { spanish: 'Hasta la tarde', kichwa: 'Chishi caman' },
        {
          spanish: 'Que tenga un buen día',
          kichwa: 'Shuj allí punllata charingui',
        },
        { spanish: 'Hasta pronto', kichwa: 'Shuctak rato kama' },
        { spanish: 'Hasta luego', kichwa: 'Ashta kashkama' },
        { spanish: 'Nos toparemos', kichwa: 'Tuparishun' },
      ],
    },
    {
      title: 'Alimentos',
      content: [
        { spanish: 'Hasta mañana', kichwa: 'Kayakama' },
        {
          spanish: 'Nos vemos otro día',
          kichwa: 'Shuktaj punlla rikunakuchun',
        },
        { spanish: 'Adiós', kichwa: 'Tupashun' },
        { spanish: 'Hasta la tarde', kichwa: 'Chishi caman' },
        {
          spanish: 'Que tenga un buen día',
          kichwa: 'Shuj allí punllata charingui',
        },
        { spanish: 'Hasta pronto', kichwa: 'Shuctak rato kama' },
        { spanish: 'Hasta luego', kichwa: 'Ashta kashkama' },
        { spanish: 'Nos toparemos', kichwa: 'Tuparishun' },
      ],
    },
  ],
  resources: [
    {
      name: 'Cortesías',
      url: '/static/pdfs/lesson-4/cortesias.pdf',
    },
    {
      name: 'Despedidas',
      url: '/static/pdfs/lesson-4/despedidas.pdf',
    },
    { name: 'Alimentos', url: '/static/pdfs/lesson-4/alimentos.pdf' },
  ],
  evaluations: [
    {
      title: 'Lección 4',
      description: 'Descripción 4',
      questions: [
        {
          title: 'Por favor se dice :',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'allimi', isRight: false },
            { text: 'ama shina kashpa', isRight: true },
            { text: 'pagui', isRight: false },
            { text: 'ama shina', isRight: false },
          ],
        },
        {
          title: 'Gracias se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'pagui', isRight: true },
            { text: 'mingaripay', isRight: false },
            { text: 'mingachiway', isRight: false },
            { text: 'pagui', isRight: false },
          ],
        },
        {
          title: 'Escuche por favor se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'mingaripay', isRight: false },
            { text: 'allimi', isRight: false },
            { text: 'kai favortaca uyay', isRight: true },
            { text: 'minga', isRight: false },
          ],
        },
        {
          title: 'Hasta mañana se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'kayakama', isRight: true },
            { text: 'tupashun', isRight: false },
            { text: 'tuparishun', isRight: false },
            { text: 'tupari', isRight: false },
          ],
        },
        {
          title: 'Buenisimo se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'chisi caman', isRight: false },
            { text: 'allimi ', isRight: true },
            { text: 'tuparishun', isRight: false },
            { text: 'allimi ', isRight: false },
          ],
        },
        {
          title: 'Queso _____',
          type: QuestionType.COMPLETE,
          options: [{ text: 'makinchu', isRight: true }],
        },
        {
          title: 'Pan _____',
          type: QuestionType.COMPLETE,
          options: [{ text: 'tanta', isRight: true }],
        },
        {
          title: 'Carne _____',
          type: QuestionType.COMPLETE,
          options: [{ text: 'aicha', isRight: true }],
        },
        {
          title: 'Leche _____',
          type: QuestionType.COMPLETE,
          options: [{ text: 'ñuñu', isRight: true }],
        },
      ],
    },
  ],
};
