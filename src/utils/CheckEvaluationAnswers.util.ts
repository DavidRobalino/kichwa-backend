// Esta clase contiene utilidades para revisar y calificar las respuestas de un estudiante en una evaluación.
// - El método `findAnswer` busca una pregunta dentro de las respuestas de la evaluación.
// - El método `reviewAnswers` compara las respuestas del estudiante con las opciones correctas de la evaluación, determinando si las respuestas son correctas o incorrectas.
// - El método `checkAnswers` recibe las respuestas del estudiante y las compara con las respuestas correctas, creando un conjunto de respuestas de estudiante con su validez.
// - El método `calculateScore` calcula el puntaje final basado en la cantidad de respuestas correctas, asignando un puntaje de 20 por cada respuesta correcta y devolviendo el puntaje total.

import { AnswerDto } from 'src/evaluations/dtos/user-evaluation.dto';
import { Question } from 'src/evaluations/entities/Question.entity';
import { StudentAnswer } from 'src/evaluations/entities/StudentAnswer.entity';

export class CheckEvaluationAnswersUtils {
  private findAnswer(questionId: number, answers: Question[]) {
    return answers.find((ans) => ans.id === questionId);
  }

  private reviewAnswers(userAnswer: AnswerDto, evaluationQuestion: Question) {
    const options = userAnswer.options.map((option) => {
      const matchedOption = evaluationQuestion.options.find(
        (evalOption) =>
          evalOption.text.toLowerCase().trim() ===
          option.text.toLowerCase().trim(),
      );
      return {
        ...option,
        isRight: matchedOption ? matchedOption.isRight : false,
      };
    });

    const isCorrect =
      userAnswer.type === 'complete'
        ? options.every((option) =>
            evaluationQuestion.options.some(
              (evalOption) =>
                evalOption.isRight &&
                evalOption.text.toLowerCase().trim() ===
                  option.text.toLowerCase().trim(),
            ),
          )
        : options.every((option) => {
            const matchedOption = evaluationQuestion.options.find(
              (evalOption) => evalOption.text === option.text,
            );
            return matchedOption
              ? matchedOption.isRight === option.isChoose
              : !option.isChoose; // If no corresponding option, unchosen is correct
          });

    return { isCorrect, options };
  }

  checkAnswers(userAnswers: AnswerDto[], evaluationAnswers: Question[]) {
    const studentAnswers: StudentAnswer[] = [];
    userAnswers.forEach((answer) => {
      const rightAnswer = this.findAnswer(answer.questionId, evaluationAnswers);
      if (rightAnswer) {
        const studentAnswer = new StudentAnswer();
        studentAnswer.type = answer.type;
        studentAnswer.questionText = answer.questionText;
        studentAnswer.questionId = answer.questionId;
        studentAnswer.options = [];

        const { isCorrect, options } = this.reviewAnswers(answer, rightAnswer);

        studentAnswer.isCorrect = isCorrect;
        studentAnswer.options = options;

        studentAnswers.push(studentAnswer);
      }
    });
    return studentAnswers;
  }

  calculateScore(answers: StudentAnswer[]) {
    const rightCounter = answers.reduce((prev, curr) => {
      if (curr.isCorrect) return prev + 1;
      return prev;
    }, 0);
    const score = (rightCounter * 20) / answers.length;
    return Number(score.toFixed(2));
  }
}
