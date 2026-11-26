import React, { useState, useEffect, useRef } from 'react';
import {
  ClipboardCheck,
  Clock,
  Lock,
  CheckCircle2,
  Play,
  ArrowRight,
  Award,
  RotateCcw,
} from 'lucide-react';
import { REAL_ASSESSMENT_SECTIONS } from '../../data/subjects';
import { allMcqQuestions } from '../../data/index';
import { jsProblems } from '../../data/coding/jsProblems';
import { reactProblems } from '../../data/coding/reactProblems';
import { useApp } from '../../context/AppContext';
import { shuffleArray, formatTime } from '../../utils/formatters';
import { McqExamEngine } from '../../components/mcq/McqExamEngine';
import { JsCodingWorkspace } from '../../components/coding/JsCodingWorkspace';
import { ReactIdeWorkspace } from '../../components/coding/ReactIdeWorkspace';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import './MockExamPage.css';

function buildExamBlueprint() {
  const htmlPool = shuffleArray(allMcqQuestions.filter((q) => q.subject === 'HTML'));
  const cssPool = shuffleArray(allMcqQuestions.filter((q) => q.subject === 'CSS'));
  const htmlCssMix = shuffleArray([...htmlPool.slice(0, 8), ...cssPool.slice(0, 7)]);

  const jsMcqs = shuffleArray(allMcqQuestions.filter((q) => q.subject === 'JavaScript')).slice(0, 15);
  const reactMcqs = shuffleArray(allMcqQuestions.filter((q) => q.subject === 'React')).slice(0, 15);
  const prodMcqs = shuffleArray(allMcqQuestions.filter((q) => q.subject === 'Production')).slice(0, 10);

  const jsCoding = shuffleArray(jsProblems).slice(0, 2);
  const reactCoding = shuffleArray(reactProblems).slice(0, 1);

  return {
    'sec-1': htmlCssMix,
    'sec-2': jsMcqs,
    'sec-3': jsCoding,
    'sec-4': reactMcqs,
    'sec-5': reactCoding,
    'sec-6': prodMcqs,
  };
}

export function MockExamPage() {
  const { recordBatchTestResult } = useApp();

  const [examPhase, setExamPhase] = useState('intro'); // 'intro' | 'active' | 'report'
  const [blueprint, setBlueprint] = useState(null);
  const [sectionIdx, setSectionIdx] = useState(0);
  const [sectionSecondsLeft, setSectionSecondsLeft] = useState(0);
  const [sectionScores, setSectionScores] = useState({});
  const [totalElapsed, setTotalElapsed] = useState(0);

  // Coding section state
  const [activeJsIndex, setActiveJsIndex] = useState(0);
  const [jsSectionScores, setJsSectionScores] = useState({}); // { [probId]: { marks, passed, total } }
  const [reactSectionMarks, setReactSectionMarks] = useState(0);

  const advancingRef = useRef(false);

  const currentSection = REAL_ASSESSMENT_SECTIONS[sectionIdx];

  const startExam = () => {
    const bp = buildExamBlueprint();
    setBlueprint(bp);
    setSectionIdx(0);
    setSectionSecondsLeft(REAL_ASSESSMENT_SECTIONS[0].durationMinutes * 60);
    setSectionScores({});
    setJsSectionScores({});
    setReactSectionMarks(0);
    setTotalElapsed(0);
    setActiveJsIndex(0);
    advancingRef.current = false;
    setExamPhase('active');
  };

  // Timer for coding sections (McqExamEngine manages its own countdown for MCQ sections)
  useEffect(() => {
    if (examPhase !== 'active') return;
    const totalTimer = setInterval(() => setTotalElapsed((t) => t + 1), 1000);
    return () => clearInterval(totalTimer);
  }, [examPhase]);

  useEffect(() => {
    if (examPhase !== 'active' || !currentSection) return;
    if (currentSection.type === 'mcq') return; // McqExamEngine handles its own timer

    const t = setInterval(() => {
      setSectionSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          if (!advancingRef.current) {
            advancingRef.current = true;
            handleAdvanceCodingSection();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examPhase, sectionIdx]);

  const finishEntireExam = (finalScoresMap) => {
    const totalMarksEarned = Object.values(finalScoresMap).reduce(
      (sum, s) => sum + (s.earned || 0),
      0
    );
    const percentage = Math.round((totalMarksEarned / 115) * 100);

    // Record MCQ results into overall analytics
    const allMcqResults = [];
    Object.values(finalScoresMap).forEach((sec) => {
      if (sec.mcqResults) allMcqResults.push(...sec.mcqResults);
    });

    recordBatchTestResult(
      {
        title: 'Real Assessment Simulation (115 Marks)',
        subject: 'Full Mock Exam',
        score: totalMarksEarned,
        totalMarks: 115,
        percentage,
        timeTakenSeconds: totalElapsed,
        isDailyChallenge: false,
      },
      allMcqResults
    );

    setExamPhase('report');
  };

  const moveToNextSection = (updatedScores) => {
    if (sectionIdx + 1 < REAL_ASSESSMENT_SECTIONS.length) {
      const nextIdx = sectionIdx + 1;
      setSectionIdx(nextIdx);
      setSectionSecondsLeft(REAL_ASSESSMENT_SECTIONS[nextIdx].durationMinutes * 60);
      setActiveJsIndex(0);
      advancingRef.current = false;
    } else {
      finishEntireExam(updatedScores);
    }
  };

  const handleMcqSectionComplete = ({ results, timeTakenSeconds }) => {
    const earned = results.filter(
      (r) => r.selectedOption !== null && r.selectedOption === r.question.correctAnswer
    ).length;

    const updated = {
      ...sectionScores,
      [currentSection.id]: {
        title: currentSection.title,
        earned,
        max: currentSection.marks,
        timeTakenSeconds,
        mcqResults: results,
      },
    };
    setSectionScores(updated);
    moveToNextSection(updated);
  };

  const handleAdvanceCodingSection = () => {
    let earned = 0;
    if (currentSection.type === 'js-coding') {
      const problems = blueprint['sec-3'] || [];
      earned = problems.reduce(
        (sum, p) => sum + (jsSectionScores[p.id]?.marks || 0),
        0
      );
    } else if (currentSection.type === 'react-coding') {
      earned = reactSectionMarks;
    }

    const updated = {
      ...sectionScores,
      [currentSection.id]: {
        title: currentSection.title,
        earned,
        max: currentSection.marks,
        timeTakenSeconds: currentSection.durationMinutes * 60 - sectionSecondsLeft,
      },
    };
    setSectionScores(updated);
    moveToNextSection(updated);
  };

  if (examPhase === 'intro') {
    return (
      <div className="mock-page">
        <Card className="mock-intro-card">
          <div className="mock-intro-head">
            <ClipboardCheck size={28} className="icon-primary" />
            <div>
              <h1>Real Frontend Assessment Simulation</h1>
              <p>
                Replicates the exact 6-section offline assessment: 3 Hours 5 Minutes, 58 Questions, 115 Total Marks.
              </p>
            </div>
          </div>

          <div className="mock-table-wrap">
            <table className="mock-table">
              <thead>
                <tr>
                  <th>Section</th>
                  <th>Duration</th>
                  <th>Questions</th>
                  <th>Marks</th>
                </tr>
              </thead>
              <tbody>
                {REAL_ASSESSMENT_SECTIONS.map((sec) => (
                  <tr key={sec.id}>
                    <td>{sec.title}</td>
                    <td>{sec.durationMinutes} min</td>
                    <td>{sec.questionCount}</td>
                    <td>{sec.marks}</td>
                  </tr>
                ))}
                <tr className="mock-total-row">
                  <td>Total</td>
                  <td>185 min (3h 5m)</td>
                  <td>58</td>
                  <td>115</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mock-rules">
            <h4>Simulation Rules</h4>
            <ul>
              <li>Each section has its own countdown timer.</li>
              <li>When time runs out, the exam automatically moves to the next section.</li>
              <li>Completed sections are locked and cannot be reopened.</li>
              <li>Answers and explanations are hidden until the entire exam finishes.</li>
            </ul>
          </div>

          <Button variant="primary" size="lg" onClick={startExam}>
            <Play size={18} />
            Start 115-Mark Assessment
          </Button>
        </Card>
      </div>
    );
  }

  if (examPhase === 'report') {
    const totalEarned = Object.values(sectionScores).reduce(
      (sum, s) => sum + (s.earned || 0),
      0
    );
    const pct = Math.round((totalEarned / 115) * 100);

    return (
      <div className="mock-page">
        <Card className="mock-report-card">
          <div className="mock-report-head">
            <Award size={32} className="icon-primary" />
            <div>
              <h1>Final Examination Report</h1>
              <p>
                Score: <strong>{totalEarned} / 115</strong> ({pct}%) • Total Time:{' '}
                <strong>{formatTime(totalElapsed)}</strong>
              </p>
            </div>
            <Badge variant={pct >= 70 ? 'success' : pct >= 50 ? 'warning' : 'danger'} size="md">
              {pct >= 70 ? 'Excellent — Assessment Ready' : pct >= 50 ? 'Good — Keep Practicing' : 'Needs Improvement'}
            </Badge>
          </div>

          <div className="mock-table-wrap">
            <table className="mock-table">
              <thead>
                <tr>
                  <th>Section</th>
                  <th>Marks Earned</th>
                  <th>Max Marks</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {REAL_ASSESSMENT_SECTIONS.map((sec) => {
                  const res = sectionScores[sec.id] || { earned: 0, max: sec.marks };
                  const sPct = Math.round((res.earned / res.max) * 100);
                  return (
                    <tr key={sec.id}>
                      <td>{sec.title}</td>
                      <td>{res.earned}</td>
                      <td>{res.max}</td>
                      <td>{sPct}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mock-report-actions">
            <Button variant="primary" onClick={startExam}>
              <RotateCcw size={16} />
              Retake Full Simulation
            </Button>
            <Button variant="outline" onClick={() => setExamPhase('intro')}>
              Back to Exam Overview
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Active Exam View
  return (
    <div className="mock-page">
      {/* Section Stepper (Locked for completed sections) */}
      <div className="mock-stepper">
        {REAL_ASSESSMENT_SECTIONS.map((sec, idx) => {
          const isDone = idx < sectionIdx;
          const isCurrent = idx === sectionIdx;
          return (
            <div
              key={sec.id}
              className={`mock-step ${isCurrent ? 'current' : ''} ${
                isDone ? 'done' : ''
              }`}
            >
              {isDone ? <CheckCircle2 size={14} /> : !isCurrent ? <Lock size={13} /> : null}
              <span>{sec.shortTitle}</span>
            </div>
          );
        })}
      </div>

      {currentSection.type === 'mcq' && (
        <McqExamEngine
          key={currentSection.id}
          title={currentSection.title}
          questions={blueprint[currentSection.id]}
          mode="exam"
          durationSeconds={currentSection.durationMinutes * 60}
          submitLabel={
            sectionIdx + 1 < REAL_ASSESSMENT_SECTIONS.length
              ? 'Submit & Next Section'
              : 'Submit Final Exam'
          }
          onComplete={handleMcqSectionComplete}
        />
      )}

      {currentSection.type === 'js-coding' && (
        <div className="mock-coding-wrap">
          <div className="mock-coding-bar">
            <div>
              <h2>{currentSection.title}</h2>
              <p>Solve both JavaScript problems (10 marks each). Run your code to record test-case marks.</p>
            </div>
            <div className="mock-coding-right">
              <div className="mcq-timer">
                <Clock size={16} />
                <span>{formatTime(sectionSecondsLeft)}</span>
              </div>
              <Button variant="primary" onClick={handleAdvanceCodingSection}>
                Next Section
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>

          <div className="mock-js-tabs">
            {blueprint['sec-3'].map((prob, idx) => (
              <Button
                key={prob.id}
                variant={activeJsIndex === idx ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setActiveJsIndex(idx)}
              >
                Problem {idx + 1}: {prob.title} (
                {jsSectionScores[prob.id]?.marks ?? 0}/10)
              </Button>
            ))}
          </div>

          <JsCodingWorkspace
            problem={blueprint['sec-3'][activeJsIndex]}
            examMode
            onExamScoreUpdate={(probId, marks, passed, total) => {
              setJsSectionScores((prev) => ({
                ...prev,
                [probId]: { marks, passed, total },
              }));
            }}
          />
        </div>
      )}

      {currentSection.type === 'react-coding' && (
        <div className="mock-coding-wrap">
          <div className="mock-coding-bar">
            <div>
              <h2>{currentSection.title} (40 Marks)</h2>
              <p>Build the React application and check off the evaluation criteria as you complete them.</p>
            </div>
            <div className="mock-coding-right">
              <div className="mcq-timer">
                <Clock size={16} />
                <span>{formatTime(sectionSecondsLeft)}</span>
              </div>
              <Button variant="primary" onClick={handleAdvanceCodingSection}>
                Next Section
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>

          <ReactIdeWorkspace
            problem={blueprint['sec-5'][0]}
            examMode
            onExamCriteriaChange={(marks) => setReactSectionMarks(marks)}
          />
        </div>
      )}
    </div>
  );
}
