const STORAGE_KEY = 'frontend_prep_mastery_v1';

export const DEFAULT_PROGRESS_STATE = {
  theme: 'light',
  attemptedQuestions: {}, // { [questionId]: { selectedOption, isCorrect, timestamp, subject, topic, difficulty } }
  incorrectQuestionIds: [], // Array of questionIds currently in the incorrect bank
  bookmarkedIds: [], // Array of questionIds
  difficultIds: [], // Array of questionIds marked as difficult
  notes: {}, // { [questionId]: "student note text" }
  testHistory: [], // Array of completed tests & mock exams
  codingProgress: {
    jsSolvedIds: [],
    jsSavedCode: {}, // { [problemId]: code }
    reactSolvedIds: [],
    reactSavedCode: {}, // { [problemId]: { jsx, css } }
  },
  dailyChallenge: {
    lastCompletedDate: null,
    streak: 0,
    history: [], // { date, score, total, accuracy }
  },
};

export function loadProgressState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS_STATE,
      ...parsed,
      codingProgress: {
        ...DEFAULT_PROGRESS_STATE.codingProgress,
        ...(parsed.codingProgress || {}),
      },
      dailyChallenge: {
        ...DEFAULT_PROGRESS_STATE.dailyChallenge,
        ...(parsed.dailyChallenge || {}),
      },
    };
  } catch {
    return DEFAULT_PROGRESS_STATE;
  }
}

export function saveProgressState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Could not save progress to LocalStorage:', err);
  }
}

export function clearProgressState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Could not clear LocalStorage:', err);
  }
}
