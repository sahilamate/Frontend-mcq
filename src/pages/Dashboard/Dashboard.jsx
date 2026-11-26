import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  Target,
  Trophy,
  BookOpen,
  Flame,
  Play,
  SlidersHorizontal,
  ClipboardCheck,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { allMcqQuestions } from '../../data/index';
import { SUBJECTS } from '../../data/subjects';
import {
  computeOverallSummary,
  computeSubjectStats,
  getWeakAndStrongTopics,
} from '../../utils/analytics';
import { getTodayKey } from '../../utils/formatters';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import './Dashboard.css';

export function Dashboard() {
  const navigate = useNavigate();
  const { state } = useApp();

  const summary = useMemo(
    () => computeOverallSummary(allMcqQuestions, state),
    [state]
  );

  const subjectStats = useMemo(
    () => computeSubjectStats(allMcqQuestions, state.attemptedQuestions),
    [state.attemptedQuestions]
  );

  const { weakTopics, strongTopics } = useMemo(
    () => getWeakAndStrongTopics(state.attemptedQuestions),
    [state.attemptedQuestions]
  );

  const todayKey = getTodayKey();
  const todayDaily = state.dailyChallenge.history.find((h) => h.date === todayKey);

  return (
    <div className="dashboard">
      {/* Welcome Banner */}
      <div className="dash-hero">
        <div>
          <h1 className="dash-title">Frontend Assessment Mastery</h1>
          <p className="dash-subtitle">
            Practice 750+ curated MCQs, 45 coding labs, and take the exact 3h 5m (115 marks) offline assessment simulation.
          </p>
        </div>
        <div className="dash-hero-actions">
          <Button variant="primary" onClick={() => navigate('/mock-exam')}>
            <ClipboardCheck size={17} />
            Start Real Mock Exam
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/practice/html?mode=daily')}
          >
            <Flame size={17} />
            Daily Challenge
          </Button>
        </div>
      </div>

      {/* Top 8 Metric Cards */}
      <div className="dash-metrics-grid">
        <Card className="metric-card" padding="sm">
          <div className="metric-top">
            <span className="metric-label">Total Questions</span>
            <BookOpen size={17} className="icon-primary" />
          </div>
          <div className="metric-value">{summary.totalAvailable}</div>
          <div className="metric-sub">Across 5 subjects</div>
        </Card>

        <Card className="metric-card" padding="sm">
          <div className="metric-top">
            <span className="metric-label">Attempted</span>
            <Target size={17} className="icon-purple" />
          </div>
          <div className="metric-value">{summary.totalAttempted}</div>
          <div className="metric-sub">
            {summary.totalAvailable > 0
              ? Math.round((summary.totalAttempted / summary.totalAvailable) * 100)
              : 0}
            % bank covered
          </div>
        </Card>

        <Card className="metric-card" padding="sm">
          <div className="metric-top">
            <span className="metric-label">Correct</span>
            <CheckCircle2 size={17} className="icon-success" />
          </div>
          <div className="metric-value">{summary.totalCorrect}</div>
          <div className="metric-sub">Accuracy: {summary.accuracy}%</div>
        </Card>

        <Card className="metric-card" padding="sm">
          <div className="metric-top">
            <span className="metric-label">Incorrect</span>
            <XCircle size={17} className="icon-danger" />
          </div>
          <div className="metric-value">{summary.totalIncorrect}</div>
          <div className="metric-sub">
            {state.incorrectQuestionIds.length} in retry list
          </div>
        </Card>

        <Card className="metric-card" padding="sm">
          <div className="metric-top">
            <span className="metric-label">Tests Completed</span>
            <ClipboardCheck size={17} className="icon-primary" />
          </div>
          <div className="metric-value">{summary.totalTests}</div>
          <div className="metric-sub">Practice &amp; Mock exams</div>
        </Card>

        <Card className="metric-card" padding="sm">
          <div className="metric-top">
            <span className="metric-label">Average Score</span>
            <TrendingUp size={17} className="icon-warning" />
          </div>
          <div className="metric-value">{summary.averageScore}%</div>
          <div className="metric-sub">Across all tests</div>
        </Card>

        <Card className="metric-card" padding="sm">
          <div className="metric-top">
            <span className="metric-label">Highest Score</span>
            <Trophy size={17} className="icon-success" />
          </div>
          <div className="metric-value">{summary.highestScore}%</div>
          <div className="metric-sub">Personal best</div>
        </Card>

        <Card className="metric-card" padding="sm">
          <div className="metric-top">
            <span className="metric-label">Daily Streak</span>
            <Flame size={17} className="icon-warning" />
          </div>
          <div className="metric-value">{state.dailyChallenge.streak}d</div>
          <div className="metric-sub">
            {todayDaily
              ? `Today: ${todayDaily.accuracy}% (${todayDaily.score}/${todayDaily.total})`
              : 'Today: Not completed'}
          </div>
        </Card>
      </div>

      {/* Subject Cards */}
      <div>
        <h2 className="dash-section-title">Subjects &amp; Practice Banks</h2>
        <div className="subjects-grid">
          {SUBJECTS.map((sub) => {
            const st = subjectStats.find((s) => s.subject === sub.id) || {
              total: 0,
              attempted: 0,
              accuracy: 0,
              progressPercent: 0,
              difficultyCounts: { Easy: 0, Medium: 0, Hard: 0 },
            };

            return (
              <Card key={sub.id} className="subject-card">
                <div className="subject-card-head">
                  <div>
                    <h3 className="subject-name">{sub.name}</h3>
                    <p className="subject-desc">{sub.description}</p>
                  </div>
                  <Badge variant="primary">{st.total} MCQs</Badge>
                </div>

                <div className="subject-progress-row">
                  <div className="subject-progress-labels">
                    <span>
                      Progress: {st.attempted}/{st.total} ({st.progressPercent}%)
                    </span>
                    <span>Accuracy: {st.accuracy}%</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${st.progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="subject-diff-row">
                  <Badge variant="success">Easy: {st.difficultyCounts.Easy}</Badge>
                  <Badge variant="warning">Medium: {st.difficultyCounts.Medium}</Badge>
                  <Badge variant="danger">Hard: {st.difficultyCounts.Hard}</Badge>
                </div>

                <div className="subject-actions">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate(`${sub.route}?mode=full`)}
                  >
                    <Play size={14} />
                    Start Practice
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => navigate(`${sub.route}?mode=topic`)}
                  >
                    <SlidersHorizontal size={14} />
                    Topic-wise
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate('/mock-exam')}
                  >
                    Mock Test
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Weak & Strong Topics + Daily Practice Progress */}
      <div className="dash-insights-grid">
        <Card>
          <div className="insight-head">
            <AlertTriangle size={18} className="icon-warning" />
            <h3>Weak Topics to Improve</h3>
          </div>
          {weakTopics.length === 0 ? (
            <p className="insight-empty">
              No weak topics detected yet. Start practicing MCQs to see which topics need more attention.
            </p>
          ) : (
            <div className="topic-pill-list">
              {weakTopics.slice(0, 8).map((t) => (
                <div key={`${t.subject}-${t.topic}`} className="topic-row">
                  <span>
                    <strong>{t.subject}:</strong> {t.topic}
                  </span>
                  <Badge variant="danger">{t.accuracy}%</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="insight-head">
            <CheckCircle2 size={18} className="icon-success" />
            <h3>Strong Topics</h3>
          </div>
          {strongTopics.length === 0 ? (
            <p className="insight-empty">
              Score 75% or higher in a topic to see it listed as a strong topic here.
            </p>
          ) : (
            <div className="topic-pill-list">
              {strongTopics.slice(0, 8).map((t) => (
                <div key={`${t.subject}-${t.topic}`} className="topic-row">
                  <span>
                    <strong>{t.subject}:</strong> {t.topic}
                  </span>
                  <Badge variant="success">{t.accuracy}%</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="insight-head">
            <Flame size={18} className="icon-primary" />
            <h3>Daily Practice Progress</h3>
          </div>
          {todayDaily ? (
            <div className="daily-status-box">
              <Badge variant="success">Completed Today</Badge>
              <p className="daily-score">
                Score: <strong>{todayDaily.score}/{todayDaily.total}</strong> ({todayDaily.accuracy}%)
              </p>
              <p className="insight-empty">
                Current Streak: {state.dailyChallenge.streak} day(s). Come back tomorrow to keep your streak!
              </p>
            </div>
          ) : (
            <div className="daily-status-box">
              <Badge variant="warning">Pending Today</Badge>
              <p className="insight-empty">
                Take today&apos;s mixed 15-question challenge across HTML, CSS, JS, React, and Production.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate('/practice/html?mode=daily')}
              >
                Start Daily Challenge
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
