import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  Clock,
  Award,
  RotateCcw,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { formatTime } from '../../utils/formatters';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import './TestResultView.css';

export function TestResultView({
  title,
  results, // [{ question, selectedOption }]
  timeTakenSeconds,
  onRetry,
  onBack,
}) {
  const [showReview, setShowReview] = useState(false);

  const total = results.length;
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;

  const topicMap = {};
  const diffMap = {
    Easy: { total: 0, correct: 0 },
    Medium: { total: 0, correct: 0 },
    Hard: { total: 0, correct: 0 },
  };
  const subjectMap = {};

  results.forEach(({ question, selectedOption }) => {
    const isAnswered = selectedOption !== null && selectedOption !== undefined;
    const isCorrect = isAnswered && selectedOption === question.correctAnswer;

    if (!isAnswered) unanswered += 1;
    else if (isCorrect) correct += 1;
    else incorrect += 1;

    // Topic breakdown
    if (!topicMap[question.topic]) {
      topicMap[question.topic] = {
        topic: question.topic,
        subject: question.subject,
        total: 0,
        correct: 0,
      };
    }
    topicMap[question.topic].total += 1;
    if (isCorrect) topicMap[question.topic].correct += 1;

    // Difficulty breakdown
    if (diffMap[question.difficulty]) {
      diffMap[question.difficulty].total += 1;
      if (isCorrect) diffMap[question.difficulty].correct += 1;
    }

    // Subject breakdown
    if (!subjectMap[question.subject]) {
      subjectMap[question.subject] = { subject: question.subject, total: 0, correct: 0 };
    }
    subjectMap[question.subject].total += 1;
    if (isCorrect) subjectMap[question.subject].correct += 1;
  });

  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  const topicList = Object.values(topicMap).map((t) => ({
    ...t,
    accuracy: Math.round((t.correct / t.total) * 100),
  }));

  const recommendedTopics = topicList
    .filter((t) => t.accuracy < 70)
    .sort((a, b) => a.accuracy - b.accuracy);

  return (
    <div className="test-result">
      <div className="result-header">
        <div>
          <h2 className="result-title">{title} — Results</h2>
          <p className="result-sub">
            Review your score, topic breakdown, and next recommended topics.
          </p>
        </div>
        <div className="result-actions">
          {onBack && (
            <Button variant="secondary" onClick={onBack}>
              <ArrowLeft size={16} />
              Back to Modes
            </Button>
          )}
          {onRetry && (
            <Button variant="primary" onClick={onRetry}>
              <RotateCcw size={16} />
              Practice Again
            </Button>
          )}
        </div>
      </div>

      {/* Top Summary Cards */}
      <div className="result-stats-grid">
        <Card className="result-stat-card" padding="sm">
          <Award size={20} className="icon-primary" />
          <div className="stat-val">
            {correct}/{total}
          </div>
          <div className="stat-lbl">Score ({accuracy}%)</div>
        </Card>
        <Card className="result-stat-card" padding="sm">
          <CheckCircle2 size={20} className="icon-success" />
          <div className="stat-val">{correct}</div>
          <div className="stat-lbl">Correct</div>
        </Card>
        <Card className="result-stat-card" padding="sm">
          <XCircle size={20} className="icon-danger" />
          <div className="stat-val">{incorrect}</div>
          <div className="stat-lbl">Incorrect</div>
        </Card>
        <Card className="result-stat-card" padding="sm">
          <MinusCircle size={20} className="icon-muted" />
          <div className="stat-val">{unanswered}</div>
          <div className="stat-lbl">Unanswered</div>
        </Card>
        <Card className="result-stat-card" padding="sm">
          <Clock size={20} className="icon-purple" />
          <div className="stat-val">{formatTime(timeTakenSeconds)}</div>
          <div className="stat-lbl">Time Taken</div>
        </Card>
      </div>

      {/* Charts & Breakdown */}
      <div className="result-details-grid">
        <Card>
          <h3 className="section-heading">Topic-Wise Performance</h3>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={topicList} margin={{ top: 10, right: 16, left: -16, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis
                  dataKey="topic"
                  tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                <Tooltip />
                <Bar dataKey="accuracy" name="Accuracy %" fill="var(--accent-primary)" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="section-heading">Difficulty &amp; Subject Breakdown</h3>
          <div className="breakdown-list">
            {Object.entries(diffMap).map(([level, data]) => {
              if (data.total === 0) return null;
              const pct = Math.round((data.correct / data.total) * 100);
              return (
                <div key={level} className="breakdown-row">
                  <div className="breakdown-info">
                    <span>{level}</span>
                    <span>
                      {data.correct}/{data.total} ({pct}%)
                    </span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <h4 className="sub-heading">Recommended Next Topics</h4>
          {recommendedTopics.length === 0 ? (
            <p className="good-msg">
              Great job! You scored 70% or higher in every topic in this test.
            </p>
          ) : (
            <div className="rec-topics">
              {recommendedTopics.map((t) => (
                <Badge key={t.topic} variant="warning">
                  {t.topic} ({t.accuracy}%)
                </Badge>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Question-by-Question Review */}
      <Card>
        <div className="review-toggle-row">
          <h3 className="section-heading" style={{ marginBottom: 0 }}>
            Answer Review ({total} Questions)
          </h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowReview((v) => !v)}
          >
            {showReview ? (
              <>
                Hide Review <ChevronUp size={16} />
              </>
            ) : (
              <>
                Show Detailed Review <ChevronDown size={16} />
              </>
            )}
          </Button>
        </div>

        {showReview && (
          <div className="review-list">
            {results.map(({ question, selectedOption }, idx) => {
              const isAnswered =
                selectedOption !== null && selectedOption !== undefined;
              const isCorrect =
                isAnswered && selectedOption === question.correctAnswer;

              return (
                <div key={question.id} className="review-item">
                  <div className="review-item-head">
                    <span className="review-q-num">Q{idx + 1}</span>
                    <Badge variant="neutral">{question.topic}</Badge>
                    {isCorrect ? (
                      <Badge variant="success">Correct</Badge>
                    ) : isAnswered ? (
                      <Badge variant="danger">Incorrect</Badge>
                    ) : (
                      <Badge variant="warning">Unanswered</Badge>
                    )}
                  </div>
                  <p className="review-q-text">{question.question}</p>
                  {question.code && (
                    <pre className="code-block">{question.code}</pre>
                  )}
                  <div className="review-answers">
                    <div>
                      <strong>Your Answer:</strong>{' '}
                      {isAnswered
                        ? `${String.fromCharCode(65 + selectedOption)}. ${
                            question.options[selectedOption]
                          }`
                        : 'Not answered'}
                    </div>
                    <div className="review-right-ans">
                      <strong>Correct Answer:</strong>{' '}
                      {String.fromCharCode(65 + question.correctAnswer)}.{' '}
                      {question.options[question.correctAnswer]}
                    </div>
                  </div>
                  <p className="review-exp">{question.explanation}</p>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
