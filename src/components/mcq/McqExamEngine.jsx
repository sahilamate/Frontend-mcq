import React, { useState, useEffect, useRef } from 'react';
import {
  Bookmark,
  Flag,
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  StickyNote,
  Eraser,
  Send,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatTime } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import './McqExamEngine.css';

export function McqExamEngine({
  title,
  questions,
  mode = 'practice', // 'practice' | 'exam'
  durationSeconds = null, // null for untimed
  initialAnswers = {},
  onComplete,
  onCancel,
  submitLabel = 'Submit Test',
}) {
  const {
    state,
    recordQuestionAttempt,
    toggleBookmark,
    toggleDifficult,
    saveNote,
  } = useApp();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(initialAnswers); // { [qId]: optionIndex }
  const [visited, setVisited] = useState(() =>
    questions[0] ? { [questions[0].id]: true } : {}
  );
  const [markedForReview, setMarkedForReview] = useState({});
  const [revealedIds, setRevealedIds] = useState({});
  const [showNoteBox, setShowNoteBox] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const submittedRef = useRef(false);
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (currentQuestion) {
      setVisited((prev) => ({ ...prev, [currentQuestion.id]: true }));
    }
  }, [currentIndex, currentQuestion]);

  // Timer effect
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (durationSeconds !== null) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            if (!submittedRef.current) {
              submittedRef.current = true;
              handleFinish(true);
            }
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durationSeconds]);

  const handleSelectOption = (optionIndex) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
    if (mode === 'practice') {
      recordQuestionAttempt(currentQuestion, optionIndex);
    }
  };

  const handleClearAnswer = () => {
    if (!currentQuestion) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  };

  const handleToggleReview = () => {
    if (!currentQuestion) return;
    setMarkedForReview((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const handleFinish = (autoSubmitted = false) => {
    submittedRef.current = true;
    const results = questions.map((q) => ({
      question: q,
      selectedOption: answers[q.id] !== undefined ? answers[q.id] : null,
    }));
    onComplete?.({
      results,
      timeTakenSeconds: elapsedSeconds,
      autoSubmitted,
    });
  };

  if (!currentQuestion) {
    return (
      <Card>
        <p>No questions found for this selection.</p>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} className="mt-2">
            Go Back
          </Button>
        )}
      </Card>
    );
  }

  const selectedOption = answers[currentQuestion.id];
  const isRevealed =
    mode === 'practice' &&
    (revealedIds[currentQuestion.id] || selectedOption !== undefined);

  const isBookmarked = state.bookmarkedIds.includes(currentQuestion.id);
  const isDifficult = state.difficultIds.includes(currentQuestion.id);
  const noteText = state.notes[currentQuestion.id] || '';

  const attemptedCount = Object.keys(answers).length;
  const remainingCount = questions.length - attemptedCount;

  const getStatusClass = (q) => {
    const isAnswered = answers[q.id] !== undefined;
    const isMarked = !!markedForReview[q.id];
    const isVisited = !!visited[q.id];

    if (isAnswered && isMarked) return 'status-answered-marked';
    if (isMarked) return 'status-marked';
    if (isAnswered) return 'status-answered';
    if (isVisited) return 'status-not-answered';
    return 'status-not-visited';
  };

  return (
    <div className="mcq-engine">
      {/* Header Bar */}
      <div className="mcq-header">
        <div>
          <h2 className="mcq-title">{title}</h2>
          <div className="mcq-meta">
            <span>
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span>•</span>
            <span>Attempted: {attemptedCount}</span>
            <span>•</span>
            <span>Remaining: {remainingCount}</span>
          </div>
        </div>

        <div className="mcq-header-right">
          {durationSeconds !== null ? (
            <div
              className={`mcq-timer ${secondsLeft <= 60 ? 'mcq-timer--urgent' : ''}`}
            >
              <Clock size={16} />
              <span>{formatTime(secondsLeft)}</span>
            </div>
          ) : (
            <div className="mcq-timer">
              <Clock size={16} />
              <span>{formatTime(elapsedSeconds)}</span>
            </div>
          )}

          {onCancel && (
            <Button variant="ghost" size="sm" onClick={onCancel}>
              Exit
            </Button>
          )}
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleFinish(false)}
          >
            <Send size={14} />
            {submitLabel}
          </Button>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="mcq-body">
        <Card className="mcq-question-card">
          <div className="mcq-q-top">
            <div className="mcq-q-badges">
              <Badge variant="primary">{currentQuestion.subject}</Badge>
              <Badge variant="neutral">{currentQuestion.topic}</Badge>
              <Badge
                variant={
                  currentQuestion.difficulty === 'Easy'
                    ? 'success'
                    : currentQuestion.difficulty === 'Medium'
                    ? 'warning'
                    : 'danger'
                }
              >
                {currentQuestion.difficulty}
              </Badge>
              <Badge variant="purple">{currentQuestion.type}</Badge>
            </div>

            {mode === 'practice' && (
              <div className="mcq-q-tools">
                <button
                  type="button"
                  className={`mcq-icon-btn ${isBookmarked ? 'mcq-icon-btn--active' : ''}`}
                  onClick={() => toggleBookmark(currentQuestion.id)}
                  title="Bookmark question"
                >
                  <Bookmark size={16} />
                </button>
                <button
                  type="button"
                  className={`mcq-icon-btn ${isDifficult ? 'mcq-icon-btn--warn' : ''}`}
                  onClick={() => toggleDifficult(currentQuestion.id)}
                  title="Mark as difficult"
                >
                  <AlertCircle size={16} />
                </button>
                <button
                  type="button"
                  className={`mcq-icon-btn ${noteText ? 'mcq-icon-btn--active' : ''}`}
                  onClick={() => setShowNoteBox((v) => !v)}
                  title="Add personal note"
                >
                  <StickyNote size={16} />
                </button>
              </div>
            )}
          </div>

          <div className="mcq-q-text">
            <span className="mcq-q-num">Q{currentIndex + 1}.</span>{' '}
            {currentQuestion.question}
          </div>

          {currentQuestion.code && (
            <pre className="code-block">{currentQuestion.code}</pre>
          )}

          {showNoteBox && mode === 'practice' && (
            <div className="mcq-note-box">
              <label className="mcq-note-label">Personal Revision Note:</label>
              <textarea
                rows={2}
                value={noteText}
                onChange={(e) => saveNote(currentQuestion.id, e.target.value)}
                placeholder="Write a quick reminder or trick for this question..."
              />
            </div>
          )}

          {/* Options */}
          <div className="mcq-options">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === currentQuestion.correctAnswer;

              let stateClass = '';
              if (isRevealed) {
                if (isCorrectOption) stateClass = 'mcq-option--correct';
                else if (isSelected && !isCorrectOption)
                  stateClass = 'mcq-option--wrong';
              } else if (isSelected) {
                stateClass = 'mcq-option--selected';
              }

              return (
                <label
                  key={idx}
                  className={`mcq-option ${stateClass}`}
                >
                  <input
                    type="radio"
                    name={`q-${currentQuestion.id}`}
                    checked={isSelected}
                    onChange={() => handleSelectOption(idx)}
                  />
                  <span className="mcq-option-letter">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="mcq-option-text">{opt}</span>
                  {isRevealed && isCorrectOption && (
                    <CheckCircle2 size={18} className="mcq-opt-icon-ok" />
                  )}
                  {isRevealed && isSelected && !isCorrectOption && (
                    <XCircle size={18} className="mcq-opt-icon-bad" />
                  )}
                </label>
              );
            })}
          </div>

          {/* Explanation Panel (Practice mode only) */}
          {isRevealed && (
            <div className="mcq-explanation">
              <div className="mcq-exp-header">
                {selectedOption === currentQuestion.correctAnswer ? (
                  <span className="mcq-exp-status ok">Correct Answer!</span>
                ) : selectedOption !== undefined ? (
                  <span className="mcq-exp-status bad">
                    Incorrect — Correct option is{' '}
                    {String.fromCharCode(65 + currentQuestion.correctAnswer)}
                  </span>
                ) : (
                  <span className="mcq-exp-status info">
                    Answer Explanation (Option{' '}
                    {String.fromCharCode(65 + currentQuestion.correctAnswer)})
                  </span>
                )}
              </div>
              <p className="mcq-exp-main">{currentQuestion.explanation}</p>
              <div className="mcq-exp-options">
                {currentQuestion.optionExplanations?.map((exp, idx) => (
                  <div
                    key={idx}
                    className={`mcq-exp-opt-item ${
                      idx === currentQuestion.correctAnswer ? 'is-right' : ''
                    }`}
                  >
                    <strong>{String.fromCharCode(65 + idx)}:</strong> {exp}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="mcq-footer-actions">
            <div className="mcq-footer-left">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleToggleReview}
              >
                <Flag size={14} />
                {markedForReview[currentQuestion.id]
                  ? 'Unmark Review'
                  : 'Mark for Review'}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearAnswer}
                disabled={selectedOption === undefined}
              >
                <Eraser size={14} />
                Clear
              </Button>
              {mode === 'practice' && !isRevealed && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setRevealedIds((prev) => ({
                      ...prev,
                      [currentQuestion.id]: true,
                    }))
                  }
                >
                  Show Answer
                </Button>
              )}
            </div>

            <div className="mcq-footer-right">
              <Button
                variant="secondary"
                size="sm"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={16} />
                Previous
              </Button>
              {currentIndex < questions.length - 1 ? (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
                  }
                >
                  Next
                  <ChevronRight size={16} />
                </Button>
              ) : (
                <Button
                  variant="success"
                  size="sm"
                  onClick={() => handleFinish(false)}
                >
                  {submitLabel}
                </Button>
              )}
            </div>
          </div>
        </Card>

        {/* Right Question Status Palette */}
        <Card className="mcq-palette-card" padding="sm">
          <h4 className="mcq-palette-title">Question Palette</h4>
          <div className="mcq-palette-legend">
            <span><i className="dot status-answered" /> Answered</span>
            <span><i className="dot status-not-answered" /> Not Answered</span>
            <span><i className="dot status-marked" /> Marked</span>
            <span><i className="dot status-answered-marked" /> Ans &amp; Marked</span>
            <span><i className="dot status-not-visited" /> Not Visited</span>
          </div>

          <div className="mcq-palette-grid">
            {questions.map((q, idx) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`mcq-palette-btn ${getStatusClass(q)} ${
                  idx === currentIndex ? 'is-current' : ''
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
