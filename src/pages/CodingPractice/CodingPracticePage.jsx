import React, { useState, useMemo } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { jsProblems } from '../../data/coding/jsProblems';
import { useApp } from '../../context/AppContext';
import { JsCodingWorkspace } from '../../components/coding/JsCodingWorkspace';
import { Badge } from '../../components/common/Badge';
import './CodingPracticePage.css';

export function CodingPracticePage() {
  const { state } = useApp();
  const [filterDiff, setFilterDiff] = useState('All');
  const [selectedId, setSelectedId] = useState(jsProblems[0].id);

  const filtered = useMemo(() => {
    if (filterDiff === 'All') return jsProblems;
    return jsProblems.filter((p) => p.difficulty === filterDiff);
  }, [filterDiff]);

  const activeProblem =
    jsProblems.find((p) => p.id === selectedId) || filtered[0] || jsProblems[0];

  const solvedCount = state.codingProgress.jsSolvedIds.length;

  return (
    <div className="coding-page">
      <div className="coding-page-head">
        <div>
          <h1 className="coding-page-title">JavaScript Coding Practice (30 Problems)</h1>
          <p className="coding-page-sub">
            Write real JavaScript functions, run automated test cases in an isolated sandbox, and master interview patterns.
          </p>
        </div>
        <Badge variant="primary" size="md">
          Solved: {solvedCount} / {jsProblems.length}
        </Badge>
      </div>

      {/* Filter + Problem Selector Bar */}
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
            const isSolved = state.codingProgress.jsSolvedIds.includes(p.id);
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

      <JsCodingWorkspace problem={activeProblem} />
    </div>
  );
}
