import { htmlQuestions } from '../src/data/html/index.js';
import { cssQuestions } from '../src/data/css/index.js';
import { jsQuestions } from '../src/data/javascript/index.js';
import { reactQuestions } from '../src/data/react/index.js';
import { productionQuestions } from '../src/data/production/index.js';
import { SUBJECTS } from '../src/data/subjects.js';

const banks = [
  { name: 'HTML', data: htmlQuestions },
  { name: 'CSS', data: cssQuestions },
  { name: 'JavaScript', data: jsQuestions },
  { name: 'React', data: reactQuestions },
  { name: 'Production', data: productionQuestions },
];

let hasError = false;
const globalIds = new Set();
const globalTexts = new Set();

for (const bank of banks) {
  const subjectMeta = SUBJECTS.find((s) => s.id === bank.name);
  const validTopics = new Set(subjectMeta.topics);
  const diffCounts = { Easy: 0, Medium: 0, Hard: 0 };

  if (bank.data.length !== 150) {
    console.error(`[FAIL] ${bank.name}: expected 150 questions, got ${bank.data.length}`);
    hasError = true;
  }

  bank.data.forEach((q, idx) => {
    if (!q.id || globalIds.has(q.id)) {
      console.error(`[FAIL] ${bank.name}[${idx}]: duplicate or missing id: ${q.id}`);
      hasError = true;
    }
    globalIds.add(q.id);

    const normText = (q.question || '').trim().toLowerCase();
    if (!normText || globalTexts.has(normText)) {
      console.error(`[FAIL] ${bank.name}[${idx}] (${q.id}): duplicate or empty question text`);
      hasError = true;
    }
    globalTexts.add(normText);

    if (q.subject !== bank.name) {
      console.error(`[FAIL] ${q.id}: subject "${q.subject}" !== "${bank.name}"`);
      hasError = true;
    }

    if (!validTopics.has(q.topic)) {
      console.error(`[FAIL] ${q.id}: invalid topic "${q.topic}"`);
      hasError = true;
    }

    if (!['Easy', 'Medium', 'Hard'].includes(q.difficulty)) {
      console.error(`[FAIL] ${q.id}: invalid difficulty "${q.difficulty}"`);
      hasError = true;
    } else {
      diffCounts[q.difficulty] += 1;
    }

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      console.error(`[FAIL] ${q.id}: options must be an array of 4 strings`);
      hasError = true;
    }

    if (![0, 1, 2, 3].includes(q.correctAnswer)) {
      console.error(`[FAIL] ${q.id}: invalid correctAnswer ${q.correctAnswer}`);
      hasError = true;
    }

    if (!q.explanation || typeof q.explanation !== 'string') {
      console.error(`[FAIL] ${q.id}: missing explanation`);
      hasError = true;
    }

    if (!Array.isArray(q.optionExplanations) || q.optionExplanations.length !== 4) {
      console.error(`[FAIL] ${q.id}: optionExplanations must be an array of 4 strings`);
      hasError = true;
    }
  });

  if (diffCounts.Easy !== 40 || diffCounts.Medium !== 65 || diffCounts.Hard !== 45) {
    console.error(
      `[FAIL] ${bank.name}: difficulty split is Easy=${diffCounts.Easy}, Medium=${diffCounts.Medium}, Hard=${diffCounts.Hard} (expected 40/65/45)`
    );
    hasError = true;
  } else {
    console.log(`[PASS] ${bank.name}: 150 questions (40 Easy, 65 Medium, 45 Hard)`);
  }
}

if (hasError) {
  process.exit(1);
}
console.log(`\nALL 750 MCQs VERIFIED SUCCESSFULLY! Unique IDs: ${globalIds.size}`);
