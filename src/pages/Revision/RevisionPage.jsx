import React, { useState, useMemo } from 'react';
import {
  Bookmark,
  AlertCircle,
  XCircle,
  StickyNote,
  Play,
  Trash2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { allMcqQuestions } from '../../data/index';
import { McqExamEngine } from '../../components/mcq/McqExamEngine';
import { TestResultView } from '../../components/mcq/TestResultView';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import './RevisionPage.css';

export function RevisionPage() {
  const {
    state,
    toggleBookmark,
    toggleDifficult,
    removeFromIncorrect,
    saveNote,
    recordBatchTestResult,
  } = useApp();

  const [tab, setTab] = useState('bookmarked'); // 'bookmarked' | 'difficult' | 'incorrect' | 'notes'
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [practicing, setPracticing] = useState(false);
  const [practiceResult, setPracticeResult] = useState(null);

  const list = useMemo(() => {
    let ids = [];
    if (tab === 'bookmarked') ids = state.bookmarkedIds;
    else if (tab === 'difficult') ids = state.difficultIds;
    else if (tab === 'incorrect') ids = state.incorrectQuestionIds;
    else if (tab === 'notes') ids = Object.keys(state.notes);

    const idSet = new Set(ids);
    return allMcqQuestions.filter((q) => {
      if (!idSet.has(q.id)) return false;
      if (subjectFilter !== 'All' && q.subject !== subjectFilter) return false;
      return true;
    });
  }, [tab, subjectFilter, state]);

  if (practicing && list.length > 0) {
    return (
      <McqExamEngine
        title={`Revision Practice (${tab})`}
        questions={list}
        mode="practice"
        onCancel={() => setPracticing(false)}
        onComplete={({ results, timeTakenSeconds }) => {
          const correct = results.filter(
            (r) =>
              r.selectedOption !== null &&
              r.selectedOption === r.question.correctAnswer
          ).length;
          recordBatchTestResult(
            {
              title: `Revision Practice (${tab})`,
              subject: subjectFilter,
              score: correct,
              totalMarks: results.length,
              percentage: Math.round((correct / results.length) * 100),
              timeTakenSeconds,
              isDailyChallenge: false,
            },
            results
          );
          setPracticing(false);
          setPracticeResult({ results, timeTakenSeconds });
        }}
      />
    );
  }

  if (practiceResult) {
    return (
      <TestResultView
        title="Revision Practice"
        results={practiceResult.results}
        timeTakenSeconds={practiceResult.timeTakenSeconds}
        onBack={() => setPracticeResult(null)}
        onRetry={() => {
          setPracticeResult(null);
          setPracticing(true);
        }}
      />
    );
  }

  return (
    <div className="revision-page">
      <div className="revision-head">
        <div>
          <h1 className="revision-title">Revision &amp; Saved Questions</h1>
          <p className="revision-sub">
            Revisit bookmarked, difficult, and incorrect questions along with your personal notes.
          </p>
        </div>
        {list.length > 0 && (
          <Button variant="primary" onClick={() => setPracticing(true)}>
            <Play size={16} />
            Practice Saved ({list.length})
          </Button>
        )}
      </div>

      <div className="revision-controls">
        <div className="revision-tabs">
          <button
            type="button"
            className={`rev-tab ${tab === 'bookmarked' ? 'active' : ''}`}
            onClick={() => setTab('bookmarked')}
          >
            <Bookmark size={15} /> Bookmarked ({state.bookmarkedIds.length})
          </button>
          <button
            type="button"
            className={`rev-tab ${tab === 'difficult' ? 'active' : ''}`}
            onClick={() => setTab('difficult')}
          >
            <AlertCircle size={15} /> Difficult ({state.difficultIds.length})
          </button>
          <button
            type="button"
            className={`rev-tab ${tab === 'incorrect' ? 'active' : ''}`}
            onClick={() => setTab('incorrect')}
          >
            <XCircle size={15} /> Incorrect ({state.incorrectQuestionIds.length})
          </button>
          <button
            type="button"
            className={`rev-tab ${tab === 'notes' ? 'active' : ''}`}
            onClick={() => setTab('notes')}
          >
            <StickyNote size={15} /> With Notes ({Object.keys(state.notes).length})
          </button>
        </div>

        <select
          className="rev-subject-select"
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
        >
          <option value="All">All Subjects</option>
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="JavaScript">JavaScript</option>
          <option value="React">React</option>
          <option value="Production">Production Ready</option>
        </select>
      </div>

      {list.length === 0 ? (
        <Card>
          <p className="rev-empty">
            No questions in this list yet. While practicing MCQs, use the bookmark, difficult, or note icons to save questions here.
          </p>
        </Card>
      ) : (
        <div className="rev-list">
          {list.map((q) => (
            <Card key={q.id} className="rev-card">
              <div className="rev-card-top">
                <div className="rev-badges">
                  <Badge variant="primary">{q.subject}</Badge>
                  <Badge variant="neutral">{q.topic}</Badge>
                  <Badge
                    variant={
                      q.difficulty === 'Easy'
                        ? 'success'
                        : q.difficulty === 'Medium'
                        ? 'warning'
                        : 'danger'
                    }
                  >
                    {q.difficulty}
                  </Badge>
                </div>
                <div className="rev-card-actions">
                  {tab === 'bookmarked' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleBookmark(q.id)}
                    >
                      <Trash2 size={14} /> Remove
                    </Button>
                  )}
                  {tab === 'difficult' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleDifficult(q.id)}
                    >
                      <Trash2 size={14} /> Remove
                    </Button>
                  )}
                  {tab === 'incorrect' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFromIncorrect(q.id)}
                    >
                      <Trash2 size={14} /> Mastered
                    </Button>
                  )}
                </div>
              </div>

              <p className="rev-q-text">{q.question}</p>
              {q.code && <pre className="code-block">{q.code}</pre>}

              <p className="rev-ans">
                <strong>Correct Answer:</strong>{' '}
                {String.fromCharCode(65 + q.correctAnswer)}.{' '}
                {q.options[q.correctAnswer]}
              </p>
              <p className="rev-exp">{q.explanation}</p>

              <div className="rev-note-wrap">
                <label>Personal Note:</label>
                <textarea
                  rows={2}
                  value={state.notes[q.id] || ''}
                  onChange={(e) => saveNote(q.id, e.target.value)}
                  placeholder="Add a quick revision note..."
                />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
