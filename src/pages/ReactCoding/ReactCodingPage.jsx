import React, { useState, useMemo } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { reactProblems } from '../../data/coding/reactProblems';
import { useApp } from '../../context/AppContext';
import { ReactIdeWorkspace } from '../../components/coding/ReactIdeWorkspace';
import { Badge } from '../../components/common/Badge';
import './ReactCodingPage.css';

export function ReactCodingPage() {
  const { state } = useApp();
  const [filterDiff, setFilterDiff] = useState('All');
  const [selectedId, setSelectedId] = useState(reactProblems[0].id);

  const filtered = useMemo(() => {
    if (filterDiff === 'All') return reactProblems;
    return reactProblems.filter((p) => p.difficulty === filterDiff);
  }, [filterDiff]);

  const activeProblem =
    reactProblems.find((p) => p.id === selectedId) || filtered[0] || reactProblems[0];

  const solvedCount = state.codingProgress.reactSolvedIds.length;

  return (
    <div className="coding-page">
      <div className="coding-page-head">
        <div>
          <h1 className="coding-page-title">React IDE Coding Practice (15 Projects)</h1>
          <p className="coding-page-sub">
            Build real React components with live isolated preview, requirements checklist, and reference solutions.
          </p>
        </div>
        <Badge variant="primary" size="md">
          Completed: {solvedCount} / {reactProblems.length}
        </Badge>
      </div>

      <div className="coding-selector-bar">
        <div className="coding-diff-tabs">
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map((d) => (
            <button
              key={d}
              type="button"
              className={`coding-diff-btn ${filterDiff === d ? 'active' : ''}`}
              onClick={() => setFilterDiff(d)}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="coding-problem-pills">
          {filtered.map((p, idx) => {
            const isSolved = state.codingProgress.reactSolvedIds.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`coding-pill ${
                  activeProblem.id === p.id ? 'active' : ''
                } ${isSolved ? 'solved' : ''}`}
              >
                {isSolved && <CheckCircle2 size={13} />}
                <span>
                  {idx + 1}. {p.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <ReactIdeWorkspace problem={activeProblem} />
    </div>
  );
}
