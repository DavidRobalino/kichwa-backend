import { QuestionType } from 'src/evaluations/entities/Question.entity';
import { ILesson } from '../types';

export const Lesson12: ILesson = {
  title: 'Chunka Ishkay Yachay',
  description:
    'En esta unidad aprenderá más vocabulario para poder usar en el día a día. Aprenderá como hacer comparaciones usando las partículas.',
  picture: '/static/images/leccion-12.png',
  order: 12,
  isDraft: false,
  glossaries: [
    {
      title: 'Verbos',
      content: [
        { spanish: 'Esperar', kichwa: 'Shuyana' },
        { spanish: 'Pararse', kichwa: 'Shayarina' },
        { spanish: 'Descansar', kichwa: 'Samana' },
        { spanish: 'Sentarse', kichwa: 'Tiyarina' },
        { spanish: 'Quebrar, romper', kichwa: 'Pakina' },
        { spanish: 'Reunir, recoger', kichwa: 'Tantachina' },
        { spanish: 'Aumentar, multiplicar', kichwa: 'Mirachina' },
        { spanish: 'Reunirse', kichwa: 'Tantanakuna' },
        { spanish: 'Mentir', kichwa: 'Llullana' },
        { spanish: 'Dividir', kichwa: 'Rakina' },
        { spanish: 'Pelear', kichwa: 'Makanakuna' },
        { spanish: 'Soñar', kichwa: 'Muskuna' },
        { spanish: 'Jugar', kichwa: 'Pukllana' },
        { spanish: 'Cortar', kichwa: 'Kuchuna' },
        { spanish: 'Acabar, destruir', kichwa: 'Tukuchina' },
        { spanish: 'Acabarse, terminarse', kichwa: 'Tukurina' },
        { spanish: 'Cocinar', kichwa: 'Yanuna' },
      ],
    },
    {
      title: 'Vocabulario',
      content: [
        { spanish: 'Entonces', kichwa: 'Shinaka' },
        { spanish: 'Pecado', kichwa: 'Jucha' },
        { spanish: 'Otra vez', kichwa: 'Kutin' },
        { spanish: 'Largo tiempo', kichwa: 'Unay' },
        { spanish: 'Reunión', kichwa: 'Tantanakuy' },
        { spanish: 'Otro', kichwa: 'Shuktak' },
        { spanish: 'Algunos', kichwa: 'Wakin' },
        { spanish: 'Cada uno', kichwa: 'Shuk shuk' },
        { spanish: 'Este otro', kichwa: 'Kayshuk' },
        { spanish: 'Ese otro', kichwa: 'Cahyshuk' },
        { spanish: 'A veces, de vez en cuando', kichwa: 'Wakinpi' },
      ],
    },
    {
      title: 'Comparaciones',
      content: [
        {
          spanish: 'Miguel es más grande que Juan (usando -manta y ashtawan)',
          kichwa: 'Miguelka Juanmanta ashtawan jatunmi kan',
        },
        {
          spanish: 'Miguel es más grande que Juan (usando -ta y yalli)',
          kichwa: 'Miguelka Juanta yalli jatunmi kan',
        },
        {
          spanish: 'Miguel es igual de grande que Juan (usando -shina)',
          kichwa: 'Miguelka Juan shinami uchilla kan',
        },
      ],
    },
    {
      title: 'Partículas',
      content: [
        {
          spanish: 'Yachachik (el que o la que enseña)',
          kichwa: "Personifica el verbo, significa 'el que' o 'la que'",
        },
        {
          spanish: 'Allipacha (excelente)',
          kichwa: 'Denota lo completo o plenitud',
        },
        { spanish: '¿Imlayatak?', kichwa: '¿De qué clase o tipo?' },
        { spanish: '¿Pay shamunkacha?', kichwa: '¿Él quizás?' },
        { spanish: 'Yakunayami', kichwa: 'Dar ganas de, tengo sed' },
        {
          spanish: 'Discipulokunantinmi rirka',
          kichwa: 'Fue junto con sus discípulos',
        },
        {
          spanish: 'Ñukanchikka payraykumi chayta rurarkanchik',
          kichwa: 'Nosotros hicimos eso por ella',
        },
        { spanish: 'Imapash', kichwa: 'Lo que sea' },
        { spanish: 'Mana Imapash', kichwa: 'Nada en absoluto' },
        { spanish: 'Pipash', kichwa: 'Quien sea' },
        { spanish: 'Maykanpash', kichwa: 'Cual sea' },
        { spanish: 'Imashinapash', kichwa: 'Como sea' },
      ],
    },
  ],
  resources: [
    {
      name: 'Verbos',
      url: '/static/pdfs/lesson-12/verbos.pdf',
    },
    {
      name: 'Vocabulario',
      url: '/static/pdfs/lesson-12/vocabulario.pdf',
    },
    {
      name: 'Comparaciones',
      url: '/static/pdfs/lesson-12/comparaciones.pdf',
    },
    {
      name: 'Partículas',
      url: '/static/pdfs/lesson-12/particulas.pdf',
    },
  ],
  evaluations: [
    {
      title: 'Lección 12',
      description: 'Responda las siguientes preguntas',
      questions: [
        {
          title: 'Esperar se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'shuyana', isRight: true },
            { text: 'shayarina', isRight: false },
            { text: 'samana', isRight: false },
            { text: 'muskuna', isRight: false },
          ],
        },
        {
          title: 'Mentir se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'rakina', isRight: false },
            { text: 'muskuna', isRight: false },
            { text: 'llullana', isRight: true },
            { text: 'samana', isRight: false },
          ],
        },
        {
          title: 'Jugar se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'pukllana', isRight: true },
            { text: 'kuchuna', isRight: false },
            { text: 'yanuna', isRight: false },
            { text: 'tukurina', isRight: false },
          ],
        },
        {
          title: 'Pelear se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'tukuchina', isRight: false },
            { text: 'makanakuna', isRight: true },
            { text: 'tukurina', isRight: false },
            { text: 'yanuna', isRight: false },
          ],
        },
        {
          title: 'Reunir se dice:',
          type: QuestionType.MULTIPLE_CHOICE,
          options: [
            { text: 'tukurina', isRight: false },
            { text: 'makanakuna', isRight: true },
            { text: 'pakina', isRight: false },
            { text: 'chachina', isRight: false },
          ],
        },
        {
          title: 'La particula K denota lo completo o plenitud',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: 'La particula naya significa dar ganas de',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'La particula pash se usa para formar pronombres indefinidos',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: false },
            { text: 'Verdadero', isRight: true },
          ],
        },
        {
          title: 'La particula ntin  indica motivo, objeto o causa',
          type: QuestionType.TRUE_FALSE,
          options: [
            { text: 'Falso', isRight: true },
            { text: 'Verdadero', isRight: false },
          ],
        },
        {
          title: 'La particula chari se utiliza para expresar duda',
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
