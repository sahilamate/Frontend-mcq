export function computeTopicStats(attemptedQuestions) {
  const topicMap = {};

  Object.values(attemptedQuestions).forEach((entry) => {
    const key = `${entry.subject}::${entry.topic}`;
    if (!topicMap[key]) {
      topicMap[key] = {
        subject: entry.subject,
        topic: entry.topic,
        attempted: 0,
        correct: 0,
        incorrect: 0,
      };
    }
    topicMap[key].attempted += 1;
    if (entry.isCorrect) {
      topicMap[key].correct += 1;
    } else {
      topicMap[key].incorrect += 1;
    }
  });

  return Object.values(topicMap).map((item) => ({
    ...item,
    accuracy: item.attempted > 0 ? Math.round((item.correct / item.attempted) * 100) : 0,
  }));
}

export function getWeakAndStrongTopics(attemptedQuestions) {
  const stats = computeTopicStats(attemptedQuestions);
  const weakTopics = stats
    .filter((t) => t.accuracy < 65)
    .sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);

  const strongTopics = stats
    .filter((t) => t.accuracy >= 75)
    .sort((a, b) => b.accuracy - a.accuracy || b.attempted - a.attempted);

  return { weakTopics, strongTopics, allTopicStats: stats };
}

export function computeSubjectStats(allQuestions, attemptedQuestions) {
  const subjects = ['HTML', 'CSS', 'JavaScript', 'React', 'Production'];

  return subjects.map((subject) => {
    const subjectQuestions = allQuestions.filter((q) => q.subject === subject);
    const total = subjectQuestions.length;

    let attempted = 0;
    let correct = 0;
    let incorrect = 0;

    const difficultyCounts = { Easy: 0, Medium: 0, Hard: 0 };

    subjectQuestions.forEach((q) => {
      if (difficultyCounts[q.difficulty] !== undefined) {
        difficultyCounts[q.difficulty] += 1;
      }
      const attempt = attemptedQuestions[q.id];
      if (attempt) {
        attempted += 1;
        if (attempt.isCorrect) correct += 1;
        else incorrect += 1;
      }
    });

    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const progressPercent = total > 0 ? Math.round((attempted / total) * 100) : 0;

    return {
      subject,
      total,
      attempted,
      correct,
      incorrect,
      accuracy,
      progressPercent,
      difficultyCounts,
    };
  });
}

export function computeOverallSummary(allQuestions, state) {
  const attemptedList = Object.values(state.attemptedQuestions);
  const totalAvailable = allQuestions.length;
  const totalAttempted = attemptedList.length;
  const totalCorrect = attemptedList.filter((a) => a.isCorrect).length;
  const totalIncorrect = totalAttempted - totalCorrect;
  const accuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

  const tests = state.testHistory || [];
  const totalTests = tests.length;
  const percentages = tests.map((t) => t.percentage || 0);
  const averageScore =
    totalTests > 0
      ? Math.round(percentages.reduce((sum, p) => sum + p, 0) / totalTests)
      : 0;
  const highestScore = totalTests > 0 ? Math.max(...percentages) : 0;

  return {
    totalAvailable,
    totalAttempted,
    totalCorrect,
    totalIncorrect,
    accuracy,
    totalTests,
    averageScore,
    highestScore,
  };
}

export function computeDifficultyBreakdown(allQuestions, attemptedQuestions) {
  const levels = ['Easy', 'Medium', 'Hard'];
  return levels.map((level) => {
    const qs = allQuestions.filter((q) => q.difficulty === level);
    let attempted = 0;
    let correct = 0;
    qs.forEach((q) => {
      const att = attemptedQuestions[q.id];
      if (att) {
        attempted += 1;
        if (att.isCorrect) correct += 1;
      }
    });
    return {
      difficulty: level,
      total: qs.length,
      attempted,
      correct,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
    };
  });
}
