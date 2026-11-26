import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  DEFAULT_PROGRESS_STATE,
  loadProgressState,
  saveProgressState,
  clearProgressState,
} from '../utils/storage';
import { getTodayKey, getYesterdayKey } from '../utils/formatters';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(() => loadProgressState());

  useEffect(() => {
    saveProgressState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme || 'light');
  }, [state.theme]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const recordQuestionAttempt = useCallback((question, selectedOption) => {
    const isCorrect = selectedOption === question.correctAnswer;
    setState((prev) => {
      const nextAttempted = {
        ...prev.attemptedQuestions,
        [question.id]: {
          selectedOption,
          isCorrect,
          timestamp: new Date().toISOString(),
          subject: question.subject,
          topic: question.topic,
          difficulty: question.difficulty,
        },
      };

      const incorrectSet = new Set(prev.incorrectQuestionIds);
      if (!isCorrect) {
        incorrectSet.add(question.id);
      }

      return {
        ...prev,
        attemptedQuestions: nextAttempted,
        incorrectQuestionIds: Array.from(incorrectSet),
      };
    });
  }, []);

  const recordBatchTestResult = useCallback((testSummary, questionResults) => {
    setState((prev) => {
      const nextAttempted = { ...prev.attemptedQuestions };
      const incorrectSet = new Set(prev.incorrectQuestionIds);

      questionResults.forEach(({ question, selectedOption }) => {
        if (selectedOption === null || selectedOption === undefined) return;
        const isCorrect = selectedOption === question.correctAnswer;
        nextAttempted[question.id] = {
          selectedOption,
          isCorrect,
          timestamp: new Date().toISOString(),
          subject: question.subject,
          topic: question.topic,
          difficulty: question.difficulty,
        };
        if (!isCorrect) {
          incorrectSet.add(question.id);
        }
      });

      const nextHistory = [
        {
          id: `TEST-${Date.now()}`,
          date: new Date().toISOString(),
          ...testSummary,
        },
        ...prev.testHistory,
      ].slice(0, 100);

      let nextDaily = prev.dailyChallenge;
      if (testSummary.isDailyChallenge) {
        const today = getTodayKey();
        const yesterday = getYesterdayKey();
        const alreadyDoneToday = prev.dailyChallenge.lastCompletedDate === today;
        const nextStreak = alreadyDoneToday
          ? prev.dailyChallenge.streak
          : prev.dailyChallenge.lastCompletedDate === yesterday
          ? prev.dailyChallenge.streak + 1
          : 1;

        nextDaily = {
          lastCompletedDate: today,
          streak: nextStreak,
          history: [
            {
              date: today,
              score: testSummary.score,
              total: testSummary.totalMarks,
              accuracy: testSummary.percentage,
            },
            ...prev.dailyChallenge.history.filter((h) => h.date !== today),
          ].slice(0, 30),
        };
      }

      return {
        ...prev,
        attemptedQuestions: nextAttempted,
        incorrectQuestionIds: Array.from(incorrectSet),
        testHistory: nextHistory,
        dailyChallenge: nextDaily,
      };
    });
  }, []);

  const removeFromIncorrect = useCallback((questionId) => {
    setState((prev) => ({
      ...prev,
      incorrectQuestionIds: prev.incorrectQuestionIds.filter((id) => id !== questionId),
    }));
  }, []);

  const toggleBookmark = useCallback((questionId) => {
    setState((prev) => {
      const exists = prev.bookmarkedIds.includes(questionId);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedIds, questionId],
      };
    });
  }, []);

  const toggleDifficult = useCallback((questionId) => {
    setState((prev) => {
      const exists = prev.difficultIds.includes(questionId);
      return {
        ...prev,
        difficultIds: exists
          ? prev.difficultIds.filter((id) => id !== questionId)
          : [...prev.difficultIds, questionId],
      };
    });
  }, []);

  const saveNote = useCallback((questionId, text) => {
    setState((prev) => {
      const nextNotes = { ...prev.notes };
      if (!text.trim()) {
        delete nextNotes[questionId];
      } else {
        nextNotes[questionId] = text;
      }
      return { ...prev, notes: nextNotes };
    });
  }, []);

  const saveJsCode = useCallback((problemId, code, solved = false) => {
    setState((prev) => {
      const solvedSet = new Set(prev.codingProgress.jsSolvedIds);
      if (solved) solvedSet.add(problemId);
      return {
        ...prev,
        codingProgress: {
          ...prev.codingProgress,
          jsSolvedIds: Array.from(solvedSet),
          jsSavedCode: {
            ...prev.codingProgress.jsSavedCode,
            [problemId]: code,
          },
        },
      };
    });
  }, []);

  const saveReactCode = useCallback((problemId, jsx, css, solved = false) => {
    setState((prev) => {
      const solvedSet = new Set(prev.codingProgress.reactSolvedIds);
      if (solved) solvedSet.add(problemId);
      return {
        ...prev,
        codingProgress: {
          ...prev.codingProgress,
          reactSolvedIds: Array.from(solvedSet),
          reactSavedCode: {
            ...prev.codingProgress.reactSavedCode,
            [problemId]: { jsx, css },
          },
        },
      };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    clearProgressState();
    setState((prev) => ({
      ...DEFAULT_PROGRESS_STATE,
      theme: prev.theme,
    }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        toggleTheme,
        recordQuestionAttempt,
        recordBatchTestResult,
        removeFromIncorrect,
        toggleBookmark,
        toggleDifficult,
        saveNote,
        saveJsCode,
        saveReactCode,
        resetAllProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
