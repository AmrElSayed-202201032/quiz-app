export interface Question {
  question: string;
  options: string[];
  answer: string;
}

export const QUESTIONS: Question[] = [
  {
    question: 'What is the capital of France?',
    options: ['Paris', 'London', 'Berlin', 'Madrid'],
    answer: 'Paris'
  },
  {
    question: 'What is 2 + 2?',
    options: ['3', '4', '5', '6'],
    answer: '4'
  },
  {
    question: 'Which language is Angular written in?',
    options: ['Java', 'Python', 'TypeScript', 'C#'],
    answer: 'TypeScript'
  }
];
