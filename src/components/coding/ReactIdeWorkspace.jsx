import React, { useState, useEffect } from 'react';
import * as ReactDOMClient from 'react-dom/client';
import {
  Play,
  RotateCcw,
  Lightbulb,
  BookOpen,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { buildReactPreviewDocument } from '../../utils/reactSandbox';
import { formatTime } from '../../utils/formatters';
import { CodeEditor } from '../common/CodeEditor';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import './ReactIdeWorkspace.css';

// Expose React 18 & ReactDOMClient for the sandboxed preview iframe
if (typeof window !== 'undefined') {
  window.__PREVIEW_REACT__ = React;
  window.__PREVIEW_REACT_DOM__ = ReactDOMClient;
}

export function ReactIdeWorkspace({
  problem,
  examMode = false,
  onExamCriteriaChange,
}) {
  const { state, saveReactCode } = useApp();
  const saved = state.codingProgress.reactSavedCode[problem.id];

  const [jsx, setJsx] = useState(saved?.jsx ?? problem.starterJsx);
  const [css, setCss] = useState(saved?.css ?? problem.starterCss);
  const [activeTab, setActiveTab] = useState('jsx');
  const [previewDoc, setPreviewDoc] = useState(() =>
    buildReactPreviewDocument(saved?.jsx ?? problem.starterJsx, saved?.css ?? problem.starterCss)
  );
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [checkedCriteria, setCheckedCriteria] = useState({});

  useEffect(() => {
    const nextSaved = state.codingProgress.reactSavedCode[problem.id];
    const initJsx = nextSaved?.jsx ?? problem.starterJsx;
    const initCss = nextSaved?.css ?? problem.starterCss;
    setJsx(initJsx);
    setCss(initCss);
    setPreviewDoc(buildReactPreviewDocument(initJsx, initCss));
    setShowHint(false);
    setShowSolution(false);
    setSeconds(0);
    setCheckedCriteria({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [problem.id]);

  useEffect(() => {
    if (examMode) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [problem.id, examMode]);

  const handleRunPreview = () => {
    setPreviewDoc(buildReactPreviewDocument(jsx, css));
    saveReactCode(problem.id, jsx, css, false);
  };

  const handleMarkCompleted = () => {
    saveReactCode(problem.id, jsx, css, true);
  };

  const handleReset = () => {
    setJsx(problem.starterJsx);
    setCss(problem.starterCss);
    setPreviewDoc(buildReactPreviewDocument(problem.starterJsx, problem.starterCss));
    saveReactCode(problem.id, problem.starterJsx, problem.starterCss, false);
  };

  const toggleCriteria = (idx) => {
    setCheckedCriteria((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      if (examMode && onExamCriteriaChange) {
        const doneCount = Object.values(next).filter(Boolean).length;
        const total = problem.evaluationCriteria.length || 1;
        onExamCriteriaChange(Math.round((doneCount / total) * 40));
      }
      return next;
    });
  };

  const isSolved = state.codingProgress.reactSolvedIds.includes(problem.id);

  return (
    <div className="react-ide">
      {/* Left: Requirements & Criteria */}
      <Card className="react-ide-info">
        <div className="react-ide-head">
          <div className="react-ide-badges">
            <Badge
              variant={
                problem.difficulty === 'Beginner'
                  ? 'success'
                  : problem.difficulty === 'Intermediate'
                  ? 'warning'
                  : 'danger'
              }
            >
              {problem.difficulty}
            </Badge>
            {isSolved && !examMode && <Badge variant="primary">Completed</Badge>}
          </div>
          {!examMode && (
            <div className="react-ide-timer">
              <Clock size={14} />
              <span>{formatTime(seconds)}</span>
            </div>
          )}
        </div>

        <h2 className="react-ide-title">{problem.title}</h2>
        <p className="react-ide-desc">{problem.description}</p>

        <div className="react-ide-sec">
          <h4>Requirements</h4>
          <ul>
            {problem.requirements.map((req, i) => (
              <li key={i}>{req}</li>
            ))}
          </ul>
        </div>

        <div className="react-ide-sec">
          <h4>Expected UI</h4>
          <p className="react-ide-ui-note">{problem.expectedUi}</p>
        </div>

        <div className="react-ide-sec">
          <h4>Evaluation Checklist</h4>
          <div className="react-criteria-list">
            {problem.evaluationCriteria.map((item, idx) => (
              <label key={idx} className="react-criteria-item">
                <input
                  type="checkbox"
                  checked={!!checkedCriteria[idx]}
                  onChange={() => toggleCriteria(idx)}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        {!examMode && (
          <div className="react-ide-help">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowHint((v) => !v)}
            >
              <Lightbulb size={15} />
              {showHint ? 'Hide Hint' : 'Hint'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSolution((v) => !v)}
            >
              <BookOpen size={15} />
              {showSolution ? 'Hide Solution' : 'Solution'}
            </Button>
            <Button
              variant="success"
              size="sm"
              onClick={handleMarkCompleted}
            >
              <CheckCircle2 size={15} />
              {isSolved ? 'Saved as Done' : 'Mark Completed'}
            </Button>
          </div>
        )}

        {showHint && !examMode && (
          <div className="react-hint-box">
            <strong>Hint:</strong> {problem.hint}
          </div>
        )}

        {showSolution && !examMode && (
          <div className="react-sol-box">
            <div className="react-sol-actions">
              <strong>Reference Solution</strong>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setJsx(problem.solutionJsx);
                  setCss(problem.solutionCss);
                  setPreviewDoc(
                    buildReactPreviewDocument(problem.solutionJsx, problem.solutionCss)
                  );
                }}
              >
                Load into Editor
              </Button>
            </div>
            <pre className="code-block">{problem.solutionJsx}</pre>
          </div>
        )}
      </Card>

      {/* Right: Code Editor + Live Preview */}
      <div className="react-ide-work">
        <Card padding="sm">
          <div className="react-editor-bar">
            <div className="react-tabs">
              <button
                type="button"
                className={`react-tab ${activeTab === 'jsx' ? 'active' : ''}`}
                onClick={() => setActiveTab('jsx')}
              >
                App.jsx
              </button>
              <button
                type="button"
                className={`react-tab ${activeTab === 'css' ? 'active' : ''}`}
                onClick={() => setActiveTab('css')}
              >
                styles.css
              </button>
            </div>

            <div className="react-editor-actions">
              <Button variant="ghost" size="sm" onClick={handleReset}>
                <RotateCcw size={14} />
                Reset
              </Button>
              <Button variant="primary" size="sm" onClick={handleRunPreview}>
                <Play size={14} />
                Run Preview
              </Button>
            </div>
          </div>

          {activeTab === 'jsx' ? (
            <CodeEditor
              value={jsx}
              onChange={setJsx}
              language="javascript"
              height="300px"
            />
          ) : (
            <CodeEditor
              value={css}
              onChange={setCss}
              language="css"
              height="300px"
            />
          )}
        </Card>

        <Card padding="sm">
          <div className="react-preview-head">
            <span>Live Isolated Preview</span>
          </div>
          <iframe
            title="React Live Preview"
            className="react-preview-frame"
            sandbox="allow-scripts allow-same-origin"
            srcDoc={previewDoc}
          />
        </Card>
      </div>
    </div>
  );
}
