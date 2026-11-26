import { htmlQuestions } from './html/index.js';
import { cssQuestions } from './css/index.js';
import { jsQuestions } from './javascript/index.js';
import { reactQuestions } from './react/index.js';
import { productionQuestions } from './production/index.js';

export const allMcqQuestions = [
  ...htmlQuestions,
  ...cssQuestions,
  ...jsQuestions,
  ...reactQuestions,
  ...productionQuestions,
];

export function getQuestionsBySubject(subject) {
  return allMcqQuestions.filter((q) => q.subject === subject);
}

export {
  htmlQuestions,
  cssQuestions,
  jsQuestions,
  reactQuestions,
  productionQuestions,
};
