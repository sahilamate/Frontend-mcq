import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  SlidersHorizontal,
  Layers,
  Shuffle,
  AlertTriangle,
  XCircle,
  Flame,
  Play,
  Trash2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { allMcqQuestions, getQuestionsBySubject } from '../../data/index';
import { SUBJECTS, SUBJECT_BY_ROUTE } from '../../data/subjects';
import { getWeakAndStrongTopics } from '../../utils/analytics';
import { shuffleArray, getTodayKey } from '../../utils/formatters';
import { McqExamEngine } from '../../components/mcq/McqExamEngine';
import { TestResultView } from '../../components/mcq/TestResultView';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import './SubjectPracticePage.css';

const COUNTS = [10, 20, 30, 50, 100];

export function SubjectPracticePage() {
  const { subjectSlug } = useParams();
  const [searchParams] = useSearchParams();
  const { state, recordBatchTestResult, removeFromIncorrect } = useApp();

  const subjectId = SUBJECT_BY_ROUTE[subjectSlug] || 'HTML';
  const subjectMeta = SUBJECTS.find((s) => s.id === subjectId);
  const subjectQuestions = useMemo(
    () => getQuestionsBySubject(subjectId),
    [subjectId]
  );

  const initialMode = searchParams.get('mode') || 'topic';
  const [activeMode, setActiveMode] = useState(initialMode);

  // Mode A & C settings
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [questionCount, setQuestionCount] = useState(20);
  const [timedFullMode, setTimedFullMode] = useState(true);

  // Active test state
  const [activeSession, setActiveSession] = useState(null);
  const [completedResult, setCompletedResult] = useState(null);

  useEffect(() => {
    setActiveSession(null);
    setCompletedResult(null);
    setSelectedTopic('All');
    setSelectedDifficulty('All');
    const m = searchParams.get('mode');
    if (m) setActiveMode(m);
  }, [subjectId, searchParams]);

  const { weakTopics } = useMemo(
    () => getWeakAndStrongTopics(state.attemptedQuestions),
    [state.attemptedQuestions]
  );

  const subjectIncorrectQuestions = useMemo(
    () =>
      subjectQuestions.filter((q) =>
        state.incorrectQuestionIds.includes(q.id)
      ),
    [subjectQuestions, state.incorrectQuestionIds]
  );

  const startSession = (title, questionsList, durationSeconds = null, isDailyChallenge = false) => {
    if (!questionsList.length) return;
    setCompletedResult(null);
    setActiveSession({
      title,
      questions: questionsList,
      durationSeconds,
      isDailyChallenge,
    });
  };

  const handleStartTopicPractice = () => {
    let pool = [...subjectQuestions];
    if (selectedTopic !== 'All') {
      pool = pool.filter((q) => q.topic === selectedTopic);
    }
    if (selectedDifficulty !== 'All') {
      pool = pool.filter((q) => q.difficulty === selectedDifficulty);
    }
    const chosen = shuffleArray(pool).slice(0, questionCount);
    startSession(
      `${subjectMeta.name} — ${selectedTopic === 'All' ? 'All Topics' : selectedTopic}`,
      chosen,
      null
    );
  };

  const handleStartFullPractice = () => {
    const duration = timedFullMode ? 90 * 60 : null;
    startSession(`${subjectMeta.name} — Full 150 MCQs`, subjectQuestions, duration);
  };

  const handleStartRandomPractice = () => {
    let pool = [...subjectQuestions];
    if (selectedDifficulty !== 'All') {
      pool = pool.filter((q) => q.difficulty === selectedDifficulty);
    }
    const chosen = shuffleArray(pool).slice(0, questionCount);
    startSession(`${subjectMeta.name} — Random ${chosen.length} MCQs`, chosen, null);
  };

  const handleStartWeakPractice = () => {
    const weakTopicNames = new Set(
      weakTopics.filter((t) => t.subject === subjectId).map((t) => t.topic)
    );
    const pool = subjectQuestions.filter(
      (q) =>
        weakTopicNames.has(q.topic) ||
        state.incorrectQuestionIds.includes(q.id) ||
        !state.attemptedQuestions[q.id]
    );
    const chosen = shuffleArray(pool).slice(0, 20);
    startSession(`${subjectMeta.name} — Weak Topics Practice`, chosen, null);
  };

  const handleStartIncorrectPractice = () => {
    startSession(
      `${subjectMeta.name} — Incorrect Questions Retry`,
      subjectIncorrectQuestions,
      null
    );
  };

  const handleStartDailyChallenge = () => {
    // 3 questions from each of the 5 subjects = 15 mixed questions
    const subjects = ['HTML', 'CSS', 'JavaScript', 'React', 'Production'];
    const mixed = subjects.flatMap((sub) =>
      shuffleArray(allMcqQuestions.filter((q) => q.subject === sub)).slice(0, 3)
    );
    startSession(`Daily Challenge (${getTodayKey()})`, mixed, 15 * 60, true);
  };

  const handleCompleteTest = ({ results, timeTakenSeconds }) => {
    const total = results.length;
    const correct = results.filter(
      (r) => r.selectedOption !== null && r.selectedOption === r.question.correctAnswer
    ).length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

    recordBatchTestResult(
      {
        title: activeSession.title,
        subject: activeSession.isDailyChallenge ? 'Mixed' : subjectId,
        score: correct,
        totalMarks: total,
        percentage,
        timeTakenSeconds,
        isDailyChallenge: activeSession.isDailyChallenge,
      },
      results
    );

    setCompletedResult({
      title: activeSession.title,
      results,
      timeTakenSeconds,
    });
    setActiveSession(null);
  };

  if (activeSession) {
    return (
      <McqExamEngine
        title={activeSession.title}
        questions={activeSession.questions}
        mode="practice"
        durationSeconds={activeSession.durationSeconds}
        onComplete={handleCompleteTest}
        onCancel={() => setActiveSession(null)}
      />
    );
  }

  if (completedResult) {
    return (
      <TestResultView
        title={completedResult.title}
        results={completedResult.results}
        timeTakenSeconds={completedResult.timeTakenSeconds}
        onBack={() => setCompletedResult(null)}
        onRetry={() => {
          const qs = completedResult.results.map((r) => r.question);
          startSession(completedResult.title, qs, null);
        }}
      />
    );
  }

  const modes = [
    { id: 'topic', label: 'Topic-wise', icon: SlidersHorizontal },
    { id: 'full', label: 'Full 150 MCQs', icon: Layers },
    { id: 'random', label: 'Random Mix', icon: Shuffle },
    { id: 'weak', label: 'Weak Topics', icon: AlertTriangle },
    { id: 'incorrect', label: `Incorrect (${subjectIncorrectQuestions.length})`, icon: XCircle },
    { id: 'daily', label: 'Daily Challenge', icon: Flame },
  ];

  return (
    <div className="practice-hub">
      <div className="hub-header">
        <div>
          <h1 className="hub-title">{subjectMeta.fullName}</h1>
          <p className="hub-sub">{subjectMeta.description}</p>
        </div>
        <Badge variant="primary" size="md">
          {subjectQuestions.length} Questions Available
        </Badge>
      </div>

      {/* Mode Selector Tabs */}
      <div className="mode-tabs">
        {modes.map((m) => {
          const Icon = m.icon;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveMode(m.id)}
              className={`mode-tab ${activeMode === m.id ? 'active' : ''}`}
            >
              <Icon size={16} />
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Mode A: Topic-wise Practice */}
      {activeMode === 'topic' && (
        <Card className="mode-panel">
          <h3>Topic-wise Practice</h3>
          <p className="mode-desc">
            Choose a specific topic, difficulty level, and number of questions.
          </p>

          <div className="mode-form-grid">
            <div className="form-field">
              <label>Topic</label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
              >
                <option value="All">All Topics ({subjectMeta.topics.length})</option>
                {subjectMeta.topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label>Difficulty</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
              >
                <option value="All">All Levels</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="form-field">
              <label>Number of Questions</label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
              >
                {COUNTS.map((c) => (
                  <option key={c} value={c}>
                    {c} Questions
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Button variant="primary" onClick={handleStartTopicPractice}>
            <Play size={16} />
            Start Topic Practice
          </Button>
        </Card>
      )}

      {/* Mode B: Full Subject Practice */}
      {activeMode === 'full' && (
        <Card className="mode-panel">
          <h3>Full Subject Practice ({subjectQuestions.length} MCQs)</h3>
          <p className="mode-desc">
            Practice every single question in {subjectMeta.name} with full question navigation, mark for review, and explanations.
          </p>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={timedFullMode}
              onChange={(e) => setTimedFullMode(e.target.checked)}
            />
            <span>Enable 90-minute countdown timer</span>
          </label>

          <Button variant="primary" onClick={handleStartFullPractice}>
            <Play size={16} />
            Start Full {subjectQuestions.length}-Question Practice
          </Button>
        </Card>
      )}

      {/* Mode C: Random Practice */}
      {activeMode === 'random' && (
        <Card className="mode-panel">
          <h3>Random Practice</h3>
          <p className="mode-desc">
            Generate a fresh random set of questions with zero duplicates.
          </p>

          <div className="mode-form-grid">
            <div className="form-field">
              <label>Difficulty</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
              >
                <option value="All">Mixed Difficulty</option>
                <option value="Easy">Easy Only</option>
                <option value="Medium">Medium Only</option>
                <option value="Hard">Hard Only</option>
              </select>
            </div>

            <div className="form-field">
              <label>Question Count</label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
              >
                {COUNTS.map((c) => (
                  <option key={c} value={c}>
                    {c} Questions
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Button variant="primary" onClick={handleStartRandomPractice}>
            <Shuffle size={16} />
            Start Random Set
          </Button>
        </Card>
      )}

      {/* Mode D: Weak Topic Practice */}
      {activeMode === 'weak' && (
        <Card className="mode-panel">
          <h3>Weak Topic Practice</h3>
          <p className="mode-desc">
            Automatically focuses on topics where your accuracy is below 65%, previously incorrect questions, and unattempted topics.
          </p>

          <Button variant="primary" onClick={handleStartWeakPractice}>
            <AlertTriangle size={16} />
            Practice Weak Topics (20 Questions)
          </Button>
        </Card>
      )}

      {/* Mode E: Incorrect Questions Practice */}
      {activeMode === 'incorrect' && (
        <Card className="mode-panel">
          <div className="incorrect-head">
            <div>
              <h3>Incorrect Questions ({subjectIncorrectQuestions.length})</h3>
              <p className="mode-desc">
                Retry questions you answered wrong and remove them once you master them.
              </p>
            </div>
            {subjectIncorrectQuestions.length > 0 && (
              <Button variant="primary" onClick={handleStartIncorrectPractice}>
                <Play size={16} />
                Practice All Incorrect
              </Button>
            )}
          </div>

          {subjectIncorrectQuestions.length === 0 ? (
            <p className="empty-note">
              You have no incorrect questions in {subjectMeta.name} right now!
            </p>
          ) : (
            <div className="incorrect-list">
              {subjectIncorrectQuestions.map((q) => (
                <div key={q.id} className="incorrect-item">
                  <div className="incorrect-item-main">
                    <div className="incorrect-badges">
                      <Badge variant="neutral">{q.topic}</Badge>
                      <Badge variant="danger">{q.difficulty}</Badge>
                    </div>
                    <p className="incorrect-q">{q.question}</p>
                    <p className="incorrect-ans">
                      <strong>Correct Answer:</strong>{' '}
                      {String.fromCharCode(65 + q.correctAnswer)}.{' '}
                      {q.options[q.correctAnswer]}
                    </p>
                    <p className="incorrect-exp">{q.explanation}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeFromIncorrect(q.id)}
                    title="Mark as mastered and remove"
                  >
                    <Trash2 size={14} />
                    Mastered
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Mode F: Daily Challenge */}
      {activeMode === 'daily' && (
        <Card className="mode-panel">
          <h3>Daily Mixed Challenge</h3>
          <p className="mode-desc">
            15 timed questions (3 from each subject: HTML, CSS, JavaScript, React, and Production Ready). Complete it daily to build your streak!
          </p>
          <div className="daily-meta-row">
            <Badge variant="warning">Current Streak: {state.dailyChallenge.streak} days</Badge>
            <Badge variant="primary">15 Questions • 15 Minutes</Badge>
          </div>
          <Button variant="primary" onClick={handleStartDailyChallenge}>
            <Flame size={16} />
            Start Today&apos;s Challenge
          </Button>
        </Card>
      )}
    </div>
  );
}
