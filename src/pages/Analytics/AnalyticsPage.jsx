import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { allMcqQuestions } from '../../data/index';
import {
  computeOverallSummary,
  computeSubjectStats,
  computeDifficultyBreakdown,
  getWeakAndStrongTopics,
} from '../../utils/analytics';
import { formatShortDate } from '../../utils/formatters';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import './AnalyticsPage.css';

export function AnalyticsPage() {
  const { state } = useApp();

  const summary = useMemo(
    () => computeOverallSummary(allMcqQuestions, state),
    [state]
  );

  const subjectStats = useMemo(
    () => computeSubjectStats(allMcqQuestions, state.attemptedQuestions),
    [state.attemptedQuestions]
  );

  const difficultyStats = useMemo(
    () => computeDifficultyBreakdown(allMcqQuestions, state.attemptedQuestions),
    [state.attemptedQuestions]
  );

  const { weakTopics, allTopicStats } = useMemo(
    () => getWeakAndStrongTopics(state.attemptedQuestions),
    [state.attemptedQuestions]
  );

  const accuracyPieData = [
    { name: 'Correct', value: summary.totalCorrect, color: '#16a34a' },
    { name: 'Incorrect', value: summary.totalIncorrect, color: '#dc2626' },
  ];

  const progressOverTime = useMemo(() => {
    return [...state.testHistory]
      .reverse()
      .slice(-15)
      .map((t, idx) => ({
        name: formatShortDate(t.date) || `Test ${idx + 1}`,
        score: t.percentage,
      }));
  }, [state.testHistory]);

  return (
    <div className="analytics-page">
      <div className="analytics-head">
        <div>
          <h1 className="analytics-title">Performance Analytics</h1>
          <p className="analytics-sub">
            Track your accuracy, subject strengths, difficulty performance, and progress over time.
          </p>
        </div>
        <Badge variant="primary" size="md">
          Overall Accuracy: {summary.accuracy}%
        </Badge>
      </div>

      <div className="analytics-grid">
        {/* 1. Accuracy Chart */}
        <Card>
          <h3 className="chart-title">Overall Accuracy Breakdown</h3>
          {summary.totalAttempted === 0 ? (
            <p className="chart-empty">Answer some MCQs to see your accuracy chart.</p>
          ) : (
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={accuracyPieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                  >
                    {accuracyPieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        {/* 2. Subject-wise Performance Chart */}
        <Card>
          <h3 className="chart-title">Subject-wise Accuracy (%)</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={subjectStats} margin={{ top: 10, right: 16, left: -16, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="subject" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip />
                <Bar dataKey="accuracy" name="Accuracy %" fill="var(--accent-primary)" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* 3. Difficulty-wise Performance Chart */}
        <Card>
          <h3 className="chart-title">Difficulty-wise Accuracy (%)</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={difficultyStats} margin={{ top: 10, right: 16, left: -16, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="difficulty" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <Tooltip />
                <Bar dataKey="accuracy" name="Accuracy %" fill="var(--purple)" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* 4. Progress Over Time Chart */}
        <Card>
          <h3 className="chart-title">Progress Over Time (Recent Tests)</h3>
          {progressOverTime.length === 0 ? (
            <p className="chart-empty">Complete a practice test or mock exam to track progress over time.</p>
          ) : (
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <LineChart data={progressOverTime} margin={{ top: 10, right: 16, left: -16, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="score"
                    name="Score %"
                    stroke="var(--success)"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </div>

      {/* 5. Topic-wise Performance Chart */}
      <Card>
        <h3 className="chart-title">Topic-wise Performance</h3>
        {allTopicStats.length === 0 ? (
          <p className="chart-empty">No topic attempts recorded yet.</p>
        ) : (
          <div style={{ width: '100%', height: 280 }}>
            <ResponsiveContainer>
              <BarChart
                data={allTopicStats.slice(0, 15)}
                margin={{ top: 10, right: 16, left: -16, bottom: 35 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis
                  dataKey="topic"
                  tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                <Tooltip />
                <Bar dataKey="accuracy" name="Accuracy %" fill="var(--warning)" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </Card>

      {/* Recommended Next Topics */}
      <Card>
        <h3 className="chart-title">Recommended Topics to Practice Next</h3>
        {weakTopics.length === 0 ? (
          <p className="chart-empty">
            No weak topics right now. Keep practicing across all 5 subjects!
          </p>
        ) : (
          <div className="rec-grid">
            {weakTopics.slice(0, 10).map((t) => (
              <div key={`${t.subject}-${t.topic}`} className="rec-card">
                <div>
                  <div className="rec-topic">{t.topic}</div>
                  <div className="rec-sub">
                    {t.subject} • {t.correct}/{t.attempted} correct
                  </div>
                </div>
                <Badge variant="danger">{t.accuracy}%</Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
