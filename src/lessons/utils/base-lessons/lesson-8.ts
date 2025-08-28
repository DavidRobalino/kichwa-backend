import { QuestionType } from 'src/evaluations/entities/Question.entity';
import { ILesson } from '../types';

export const Lesson8: ILesson = {
  title: 'Pusak Yachay',
  description:
    'En esta unidad aprenderá de los Antónimos más comunes en el idioma de Kichwa Podrá aumentar su conocimiento en cuanto a los verbos y también aprenderá como se dicen varias expresiones útiles en Kichwa.',
  picture: '/static/images/leccion-8.png',
  order: 8,
  isDraft: false,
  glossaries: [
    {
      title: 'Adjetivos',
      content: [
        { spanish: 'Dulce', kichwa: 'Mishki' },
        { spanish: 'Amargo', kichwa: 'Jayak' },
        {
          spanish: 'Bonito, hermoso, magnífico',
          kichwa: 'Sumak/Kuyaylla/Alhaja',
        },
        { spanish: 'Feo', kichwa: 'Mana Sumak' },
        { spanish: 'Bueno', kichwa: 'Alli' },
        { spanish: 'Malo', kichwa: 'Mana Alli/nalli' },
        { spanish: 'Nuevo', kichwa: 'Mushuk' },
        { spanish: 'Viejo (para personas)', kichwa: 'Ruku' },
        { spanish: 'Viejo (para cosas)', kichwa: 'Mawka' },
        { spanish: 'Enfermo', kichwa: 'Unkushka' },
        { spanish: 'Cansado', kichwa: 'Shaykushka' },
        { spanish: 'Lejos', kichwa: 'Karu' },
        { spanish: 'Cerca', kichwa: 'Kuchu' },
        { spanish: 'Rápido/pronto', kichwa: 'Ucha/ukta' },
        { spanish: 'Lento, despacio', kichwa: 'Allimanta' },
        { spanish: 'Inútil', kichwa: 'Yanka' },
        { spanish: 'Sucio', kichwa: 'Mapa' },
      ],
    },
    {
      title: 'Antónimos',
      content: [
        { spanish: 'Dentro/Fuera', kichwa: 'Uku/Kancha' },
        { spanish: 'Debajo/Encima', kichwa: 'Uku/Jawa' },
        { spanish: 'Pesado/Liviano', kichwa: 'Yashak/Pankalla' },
        { spanish: 'Detrás/Delante', kichwa: 'Washak/Ñawpa' },
        { spanish: 'Cerca/Lejos', kichwa: 'Kuchu/Karu' },
        { spanish: 'Tonto/Inteligente', kichwa: 'Muspa/Yuyaysapa' },
        { spanish: 'Pobre/Rico', kichwa: 'Wakcha/Charik' },
        { spanish: 'Vacío/Lleno', kichwa: 'Chushak/Junta' },
        { spanish: 'Despacio/Rápido', kichwa: 'Allimanta/Utka(Ucha)' },
        { spanish: 'Bonito/Feo', kichwa: 'Sumak/Mana Sumak' },
        { spanish: 'Bueno/Malo', kichwa: 'Alli/Mana Alli-Millay' },
        { spanish: 'Sucio/Limpio', kichwa: 'Mapa/Limpio' },
        { spanish: 'Fuerte/Débil', kichwa: 'Sinchi/Irki' },
        { spanish: 'Difícil/Fácil', kichwa: 'Sinchi/Jawalla' },
        { spanish: 'Nuevo/Viejo', kichwa: 'Mushuk/Mawka' },
        { spanish: 'Joven/Anciano (mujer)', kichwa: 'Kuytsa/Paya' },
        { spanish: 'Joven/Anciano', kichwa: 'Wampra/Ruku' },
        { spanish: 'Gordo/Flaco', kichwa: 'Wira/Tsala' },
        { spanish: 'Grande/Pequeño', kichwa: 'Jatun/Uchilla' },
      ],
    },
    {
      title: 'Verbos ',
      content: [
        { spanish: 'Dormir', kichwa: 'Puñuna' },
        { spanish: 'Caminar', kichwa: 'Purina' },
        { spanish: 'Comer', kichwa: 'Mikuna' },
        { spanish: 'Oír', kichwa: 'Uyana' },
        { spanish: 'Bailar', kichwa: 'Tushuna' },
        { spanish: 'Ver', kichwa: 'Rikuna' },
        { spanish: 'Bañarse', kichwa: 'Armana' },
        { spanish: 'Mojarse', kichwa: 'Shutujyana' },
        { spanish: 'Vivir', kichwa: 'Kawsana' },
        { spanish: 'Entrar', kichwa: 'Yaykuna' },
        { spanish: 'Poner', kichwa: 'Churay' },
        { spanish: 'Hacer', kichwa: 'Rurana' },
      ],
    },
    {
      title: 'Expresiones útiles',
      content: [
        { spanish: 'Dormir', kichwa: 'Puñuna' },
        { spanish: 'Caminar', kichwa: 'Purina' },
        { spanish: 'Comer', kichwa: 'Mikuna' },
        { spanish: 'Oír', kichwa: 'Uyana' },
        { spanish: 'Bailar', kichwa: 'Tushuna' },
        { spanish: 'Ver', kichwa: 'Rikuna' },
        { spanish: 'Bañarse', kichwa: 'Armana' },
        { spanish: 'Mojarse', kichwa: 'Shutujyana' },
        { spanish: 'Vivir', kichwa: 'Kawsana' },
        { spanish: 'Entrar', kichwa: 'Yaykuna' },
        { spanish: 'Poner', kichwa: 'Churay' },
        { spanish: 'Hacer', kichwa: 'Rurana' },
      ],
    },
  ],
  resources: [
    {
      name: 'Adjetivos',
      url: '/static/pdfs/lesson-8/adjetivos.pdf',
    },
    {
      name: 'Antónimos',
      url: '/static/pdfs/lesson-8/antonimos.pdf',
    },
    {
      name: 'Verbos',
      url: '/static/pdfs/lesson-8/verbos.pdf',
    },
    {
      name: 'Expresiones útiles',
      url: '/static/pdfs/lesson-8/expresiones.pdf',
    },
  ],
  evaluations: [
    {
      title: 'Lección 8',
      description: 'Descripción 8',
      questions: [
        {
          title: 'Dulce se dice :',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'mishki', isRight: true },
            { text: 'jayak', isRight: false },
            { text: 'mana allí', isRight: false },
            { text: 'karu', isRight: false },
          ],
        },
        {
          title: 'Nuevo se dice :',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'ruku', isRight: false },
            { text: 'karu', isRight: false },
            { text: 'mushuk', isRight: true },
            { text: 'mana allí', isRight: false },
          ],
        },
        {
          title: 'Sucio se dice :',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'kuchu', isRight: false },
            { text: 'mapa', isRight: true },
            { text: 'yanka', isRight: false },
            { text: 'ukta', isRight: false },
          ],
        },
        {
          title: 'Lento se dice :',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'ukta', isRight: false },
            { text: 'mana sumak', isRight: false },
            { text: 'allimanta', isRight: true },
            { text: 'yanka', isRight: false },
          ],
        },
        {
          title: 'Lejos se dice :',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'karu', isRight: true },
            { text: 'unkushka', isRight: false },
            { text: 'mushuk', isRight: false },
            { text: 'ukta', isRight: false },
          ],
        },
        {
          title: 'Dentro/Fuera se dice Uku/kancha',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'Cerca/Lejos se dice Washa/Ñawpa',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: 'Pobre/Rico se dice Kuchu/Karu',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: '¿Qué quiere? Se dice ¿Imamatak munanki?',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'Gracias se dice Katuway',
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
