import React, { useState, useEffect } from 'react';
import {
  Play,
  Send,
  RotateCcw,
  Lightbulb,
  BookOpen,
  Clock,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { runJsInSandbox } from '../../utils/jsSandbox';
import { formatTime } from '../../utils/formatters';
import { CodeEditor } from '../common/CodeEditor';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import './JsCodingWorkspace.css';

export function JsCodingWorkspace({
  problem,
  examMode = false,
  onExamScoreUpdate,
}) {
  const { state, saveJsCode } = useApp();
  const saved = state.codingProgress.jsSavedCode[problem.id];

  const [code, setCode] = useState(saved ?? problem.starterCode);
  const [running, setRunning] = useState(false);
  const [runOutput, setRunOutput] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const nextSaved = state.codingProgress.jsSavedCode[problem.id];
    setCode(nextSaved ?? problem.starterCode);
    setRunOutput(null);
    setShowHint(false);
    setShowSolution(false);
    setSeconds(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [problem.id]);

  useEffect(() => {
    if (examMode) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [problem.id, examMode]);

  const handleRun = async (isSubmit = false) => {
    setRunning(true);
    const res = await runJsInSandbox(code, problem.functionName, problem.testCases);
    setRunOutput(res);
    setRunning(false);

    const passedCount = res.results.filter((r) => r.passed).length;
    const allPassed = res.ok && res.results.length > 0 && passedCount === res.results.length;

    if (isSubmit || allPassed) {
      saveJsCode(problem.id, code, allPassed);
    } else {
      saveJsCode(problem.id, code, false);
    }

    if (examMode && onExamScoreUpdate) {
      const ratio = res.results.length > 0 ? passedCount / res.results.length : 0;
      onExamScoreUpdate(problem.id, Math.round(ratio * 10), passedCount, res.results.length);
    }
  };

  const handleReset = () => {
    setCode(problem.starterCode);
    setRunOutput(null);
    saveJsCode(problem.id, problem.starterCode, false);
  };

  const isSolved = state.codingProgress.jsSolvedIds.includes(problem.id);

  return (
    <div className="js-workspace">
      {/* Left: Problem Details */}
      <Card className="js-problem-panel">
        <div className="js-prob-head">
          <div className="js-prob-badges">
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
            {isSolved && !examMode && <Badge variant="primary">Solved</Badge>}
          </div>
          {!examMode && (
            <div className="js-timer">
              <Clock size={14} />
              <span>{formatTime(seconds)}</span>
            </div>
          )}
        </div>

        <h2 className="js-prob-title">{problem.title}</h2>
        <p className="js-prob-desc">{problem.description}</p>

        <div className="js-section">
          <h4>Examples</h4>
          {problem.examples.map((ex, i) => (
            <div key={i} className="js-example-box">
              <div>
                <strong>Input:</strong> <code>{ex.input}</code>
              </div>
              <div>
                <strong>Output:</strong> <code>{ex.output}</code>
              </div>
              {ex.explanation && (
                <div className="js-ex-note">{ex.explanation}</div>
              )}
            </div>
          ))}
        </div>

        <div className="js-section">
          <h4>Constraints</h4>
          <ul className="js-constraints">
            {problem.constraints.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>

        {!examMode && (
          <div className="js-help-btns">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowHint((v) => !v)}
            >
              <Lightbulb size={15} />
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSolution((v) => !v)}
            >
              <BookOpen size={15} />
              {showSolution ? 'Hide Solution' : 'View Solution'}
            </Button>
          </div>
        )}

        {showHint && !examMode && (
          <div className="js-hint-box">
            <strong>Hint:</strong> {problem.hint}
          </div>
        )}

        {showSolution && !examMode && (
          <div className="js-solution-box">
            <p className="js-sol-exp">{problem.solutionExplanation}</p>
            <pre className="code-block">{problem.solution}</pre>
          </div>
        )}
      </Card>

      {/* Right: Editor & Test Results */}
      <div className="js-editor-panel">
        <Card padding="sm">
          <div className="js-editor-bar">
            <span className="js-editor-label">
              JavaScript — Function: <code>{problem.functionName}</code>
            </span>
            <div className="js-editor-actions">
              <Button variant="ghost" size="sm" onClick={handleReset}>
                <RotateCcw size={14} />
                Reset
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={running}
                onClick={() => handleRun(false)}
              >
                <Play size={14} />
                Run Code
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={running}
                onClick={() => handleRun(true)}
              >
                <Send size={14} />
                Submit
              </Button>
            </div>
          </div>

          <CodeEditor
            value={code}
            onChange={setCode}
            language="javascript"
            height="340px"
          />
        </Card>

        <Card padding="sm">
          <h4 className="js-results-title">Test Cases &amp; Output</h4>

          {!runOutput && (
            <p className="js-placeholder">
              Click <strong>Run Code</strong> or <strong>Submit</strong> to run your function against {problem.testCases.length} test cases inside an isolated sandbox.
            </p>
          )}

          {runOutput && !runOutput.ok && (
            <div className="js-error-box">
              <strong>Error:</strong> {runOutput.error}
            </div>
          )}

          {runOutput && runOutput.ok && (
            <div className="js-test-list">
              {runOutput.results.map((tc) => (
                <div
                  key={tc.index}
                  className={`js-test-item ${tc.passed ? 'pass' : 'fail'}`}
                >
                  <div className="js-test-head">
                    {tc.passed ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <XCircle size={16} />
                    )}
                    <span>
                      Test Case {tc.index}: {tc.passed ? 'Passed' : 'Failed'}
                    </span>
                  </div>
                  <div className="js-test-detail">
                    <div>
                      <strong>Input:</strong>{' '}
                      <code>{JSON.stringify(tc.input)}</code>
                    </div>
                    <div>
                      <strong>Expected:</strong>{' '}
                      <code>{JSON.stringify(tc.expected)}</code>
                    </div>
                    <div>
                      <strong>Your Output:</strong>{' '}
                      <code>
                        {tc.error ? `Error: ${tc.error}` : JSON.stringify(tc.actual)}
                      </code>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {runOutput?.logs?.length > 0 && (
            <div className="js-console-box">
              <div className="js-console-title">Console Output</div>
              <pre>{runOutput.logs.join('\n')}</pre>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
