import { QuestionType } from 'src/evaluations/entities/Question.entity';

interface Glossary {
  title: string;
  content: { spanish: string; kichwa: string }[];
}

interface Resource {
  name: string;
  url: string;
}

interface Option {
  text: string;
  isRight: boolean;
}

interface Question {
  title: string;
  type: QuestionType;
  options: Option[];
}

interface Evaluation {
  title: string;
  description: string;
  questions: Question[];
}

export interface ILesson {
  title: string;
  description: string;
  picture: string;
  order: number;
  isDraft: false;
  glossaries: Glossary[];
  resources: Resource[];
  evaluations: Evaluation[];
}
