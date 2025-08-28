// Esta clase contiene utilidades para mezclar aleatoriamente las preguntas y opciones dentro de una evaluación.
// - El método `shuffleArray` toma un array y lo mezcla aleatoriamente sin modificar el array original.
// - El método `shuffle` toma una evaluación, mezcla las preguntas dentro de la evaluación y, si las preguntas son de tipo "multiple choice", también mezcla las opciones de esas preguntas.

import { Evaluation } from 'src/evaluations/entities/Evaluation.entity';
import { QuestionType } from 'src/evaluations/entities/Question.entity';

export class ShuffledEvaluationUtils {
  private static shuffleArray<T>(array: T[]) {
    // create a copy of the array to avoid mutating the original array
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      // generate a random index between 0 and i (inclusive)
      const j = Math.floor(Math.random() * (i + 1));
      // swap elements at index i and j
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }

  static shuffle(evaluation: Evaluation) {
    const questions = this.shuffleArray(evaluation.questions);
    evaluation.questions = questions.map((question) => {
      if (question.type === QuestionType.MULTIPLE_CHOICE) {
        return { ...question, options: this.shuffleArray(question.options) };
      }
      return question;
    });
    return evaluation;
  }
}
